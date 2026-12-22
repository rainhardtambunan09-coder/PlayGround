#!/usr/bin/env bash
# HIRUKO browser capture: open CAPTURE_URL, wait for the rendered game,
# start it, and save desktop + mobile screenshots into CAPTURE_DIR.
# Exit 75 for transient browser/navigation failures, 1 for script/rendering defects.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT"

CAPTURE_URL="${CAPTURE_URL:?CAPTURE_URL is required}"
CAPTURE_DIR="${CAPTURE_DIR:?CAPTURE_DIR is required}"
export CAPTURE_URL CAPTURE_DIR

timed() {
  local label="$1"
  shift
  printf '[timing] capture.sh: %s: ' "$label"
  printf '%q ' "$@"
  printf '\n'
  /usr/bin/time -p "$@"
}

# Keep capture evidence outside the project source tree.
timed "check capture directory" node --input-type=module - "$CAPTURE_DIR" "$ROOT" <<'NODE'
import { resolve, relative, isAbsolute } from 'node:path'
import { mkdirSync } from 'node:fs'
const dir = resolve(process.argv[2])
const root = resolve(process.argv[3])
const rel = relative(root, dir)
if (rel === '' || (!rel.startsWith('..') && !isAbsolute(rel))) {
  console.error('CAPTURE_DIR must be outside the project source tree:', dir)
  process.exit(1)
}
mkdirSync(dir, { recursive: true })
console.log('[capture.sh] output directory:', dir)
NODE

timed "browser capture" node --input-type=module - "$CAPTURE_URL" "$CAPTURE_DIR" <<'NODE'
import { createRequire } from 'node:module'
import { readFileSync, mkdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const url = process.argv[2]
const output = process.argv[3]
const startedAt = Date.now()
const timed = async (label, fn) => {
  const t = Date.now()
  try {
    return await fn()
  } finally {
    console.log(`[timing] capture.sh: ${label}: ${Date.now() - t} ms`)
  }
}
const fail = (message, code = 1) => {
  const error = new Error(message)
  error.exitCode = code
  throw error
}
const transient = (error) => {
  if (error && typeof error === 'object' && !error.exitCode) error.exitCode = 75
  return error
}

let parsedUrl
try {
  parsedUrl = new URL(url)
  if (!/^https?:$/.test(parsedUrl.protocol)) throw new Error('not http(s)')
} catch {
  fail(`Invalid CAPTURE_URL: ${url}`, 1)
}
mkdirSync(output, { recursive: true })

const runtime = join(process.env.HOME, '.local/share/omgithub-playwright')
const require = createRequire(join(runtime, 'package.json'))
let chromium
try {
  ;({ chromium } = require('playwright'))
} catch (error) {
  fail(`Playwright is unavailable: ${error.message}`, 1)
}
const configPath = join(runtime, process.platform === 'darwin' ? 'metal.json' : 'linux.json')
let config = {}
try {
  config = JSON.parse(readFileSync(configPath, 'utf8'))
} catch (error) {
  fail(`Playwright config unavailable at ${configPath}: ${error.message}`, 1)
}
if (process.platform === 'linux') {
  try {
    process.env.DISPLAY ||= ':' + readFileSync(join(runtime, 'display'), 'utf8').trim()
  } catch { /* keep inherited DISPLAY */ }
}

let browser
let exitCode = 0
try {
  browser = await timed('launch browser', () =>
    chromium.launch({ ...config.browser.launchOptions, timeout: 30000 }).catch(transient)
  )

  for (const [name, width, height, mobile] of [
    ['desktop', 1440, 900, false],
    ['mobile', 390, 844, true],
  ]) {
    const failures = []
    const page = await timed(`new ${name} page`, () =>
      browser.newContext({
        viewport: { width, height },
        deviceScaleFactor: 1,
        isMobile: mobile,
        hasTouch: mobile,
      }).then((context) => context.newPage()).catch(transient)
    )
    page.setDefaultTimeout(30000)
    page.on('pageerror', (error) => {
      console.error(`[capture.sh] ${name} pageerror:`, error.message)
      failures.push(error.message)
    })
    page.on('response', (response) => {
      if (response.status() >= 400 && new URL(response.url()).origin === parsedUrl.origin) {
        failures.push(`HTTP ${response.status()}: ${response.url()}`)
      }
    })

    const response = await timed(`${name} navigate`, () =>
      page.goto(url, { waitUntil: 'load', timeout: 45000 }).catch((error) => {
        throw transient(error)
      })
    )
    if (!response || !response.ok()) {
      const status = response?.status() ?? 0
      const code = !response || [408, 429, 500, 502, 503, 504].includes(status) ? 75 : 1
      fail(`HTTP ${status} loading ${url}`, code)
    }

    await timed(`${name} wait for rendered content`, async () => {
      await page.locator('#scene').waitFor({ state: 'visible', timeout: 30000 }).catch((error) => {
        if (!browser.isConnected()) throw transient(error)
        fail(`Scene canvas did not become visible (${error.message})`, 1)
      })
      await page.waitForFunction(
        () => document.fonts.status === 'loaded',
        null,
        { timeout: 30000 },
      ).catch((error) => {
        if (!browser.isConnected()) throw transient(error)
        fail(`Fonts did not finish loading (${error.message})`, 1)
      })
      await page.waitForFunction(
        () => window.__HIRUKO_READY__ === true ||
          (() => { const fatal = document.getElementById('fatal'); return fatal && !fatal.classList.contains('hidden') })(),
        null,
        { timeout: 90000 },
      ).catch((error) => {
        if (!browser.isConnected()) throw transient(error)
        fail(`Game did not finish booting (${error.message})`, 1)
      })
      const fatalText = await page.evaluate(() => {
        const fatal = document.getElementById('fatal')
        return fatal && !fatal.classList.contains('hidden') ? fatal.textContent.trim() : ''
      })
      if (fatalText) fail(`${name} build failed to render: ${fatalText}`, 1)
      await page.locator('#title-screen').waitFor({ state: 'visible', timeout: 15000 })
      // Let the CSS title entrance animation and loading-veil transition finish,
      // even under slow software WebGL rendering.
      await page.waitForTimeout(1800)
    })

    await timed(`${name} start game`, async () => {
      const start = page.locator('#start-btn')
      await start.waitFor({ state: 'visible', timeout: 15000 })
      try {
        await start.click({ timeout: 20000 })
      } catch (error) {
        if (!browser.isConnected()) throw transient(error)
        fail(`${name} start button could not be clicked: ${error.message}`, 1)
      }
      await page.waitForFunction(
        () => window.__HIRUKO__?.game?.mode === 'playing',
        null,
        { timeout: 30000 },
      ).catch((error) => {
        if (!browser.isConnected()) throw transient(error)
        fail(`${name} game did not enter playing mode: ${error.message}`, 1)
      })
      await page.waitForTimeout(1800)
    })

    if (failures.length) {
      fail(`${name} rendering errors: ${failures.join('; ')}`, 1)
    }

    const file = join(output, `final-${name}.png`)
    await timed(`${name} screenshot`, () =>
      page.screenshot({ path: file, timeout: 30000 }).catch((error) => {
        if (error.name === 'TimeoutError' || !browser.isConnected()) throw transient(error)
        throw error
      })
    )
    const bytes = statSync(file).size
    if (bytes < 4096) fail(`${name} screenshot looks empty (${bytes} bytes)`, 1)
    console.log(`[capture.sh] wrote ${file} (${bytes} bytes)`)
    await page.context().close().catch(() => {})
  }
} catch (error) {
  console.error(error?.stack || error)
  exitCode = error?.exitCode || 1
} finally {
  if (browser) {
    await timed('close browser', () => browser.close().catch((error) => {
      console.error('[capture.sh] browser close failed:', error.message)
      exitCode ||= 75
    }))
  }
  console.log(`[timing] capture.sh: total: ${Date.now() - startedAt} ms`)
}
process.exit(exitCode)
NODE

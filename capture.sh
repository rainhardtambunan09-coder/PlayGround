#!/usr/bin/env bash
# Capture desktop and mobile screenshots of the running ReFarm preview.
#   CAPTURE_URL  exact URL to open
#   CAPTURE_DIR  directory outside the project for final-desktop.png / final-mobile.png
# Exit codes: 0 success, 75 temporary navigation/browser failure, 1 script/rendering defect.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

timed() {
  local label="$1"
  shift
  local start end status
  start="$(date +%s%3N)"
  if "$@"; then status=0; else status=$?; fi
  end="$(date +%s%3N)"
  printf '[timing] %-34s %d ms\n' "$label" "$((end - start))" >&2
  return "$status"
}

if [[ -z "${CAPTURE_URL:-}" ]]; then
  echo "capture.sh: CAPTURE_URL is required." >&2
  exit 1
fi
if [[ -z "${CAPTURE_DIR:-}" ]]; then
  echo "capture.sh: CAPTURE_DIR is required." >&2
  exit 1
fi

# Keep capture evidence outside the source tree.
resolved_capture="$(realpath -m "$CAPTURE_DIR")"
if [[ "$resolved_capture" == "$SCRIPT_DIR" || "$resolved_capture" == "$SCRIPT_DIR/"* ]]; then
  echo "capture.sh: CAPTURE_DIR must be outside the project directory ($SCRIPT_DIR)." >&2
  exit 1
fi

PLAYWRIGHT_ROOT="${OMGITHUB_PLAYWRIGHT_ROOT:-/home/runner/.local/share/omgithub-playwright}"
if [[ ! -d "$PLAYWRIGHT_ROOT/node_modules/playwright" ]]; then
  echo "capture.sh: Playwright runtime not found at $PLAYWRIGHT_ROOT." >&2
  exit 75
fi

timed "prepare capture dir" mkdir -p "$CAPTURE_DIR"
TMP_SCRIPT="$(timed "create capture driver" mktemp "${RUNNER_TEMP:-/tmp}/refarm-capture.XXXXXX.cjs")"
cleanup() { rm -f "$TMP_SCRIPT"; }
trap cleanup EXIT

cat > "$TMP_SCRIPT" <<'NODE'
'use strict';

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { performance } = require('node:perf_hooks');

const url = process.env.CAPTURE_URL;
const output = process.env.CAPTURE_DIR;
const runtime = process.env.OMGITHUB_PLAYWRIGHT_ROOT || path.join(os.homedir(), '.local/share/omgithub-playwright');
const { chromium } = require(path.join(runtime, 'node_modules/playwright'));

function stepStart() { return performance.now(); }
function stepEnd(label, started) {
  console.log(`[capture-timing] ${label.padEnd(28)} ${Math.round(performance.now() - started)} ms`);
}

function transient(error) {
  if (error && typeof error === 'object') error.exitCode = 75;
  return error;
}
function defect(message) {
  const error = new Error(message);
  error.exitCode = 1;
  return error;
}

function loadLaunchOptions() {
  const configFile = path.join(runtime, process.platform === 'darwin' ? 'metal.json' : 'linux.json');
  if (fs.existsSync(configFile)) {
    const config = JSON.parse(fs.readFileSync(configFile, 'utf8'));
    if (config.browser && config.browser.launchOptions) return config.browser.launchOptions;
  }
  return { headless: true };
}

(async () => {
  let parsed;
  try {
    parsed = new URL(url);
    if (!/^https?:$/.test(parsed.protocol)) throw new Error('unsupported protocol');
  } catch (error) {
    throw defect(`CAPTURE_URL is not a valid http(s) URL: ${url}`);
  }

  if (process.platform === 'linux' && !process.env.DISPLAY) {
    const displayFile = path.join(runtime, 'display');
    if (fs.existsSync(displayFile)) process.env.DISPLAY = ':' + fs.readFileSync(displayFile, 'utf8').trim();
  }

  let browser = null;
  let exitCode = 0;
  const failures = [];

  try {
    let t = stepStart();
    browser = await chromium.launch({ ...loadLaunchOptions(), timeout: 30000 }).catch((error) => {
      throw transient(new Error(`Browser launch failed: ${error.message}`));
    });
    stepEnd('launch browser', t);

    const views = [
      { name: 'desktop', width: 1440, height: 900, mobile: false },
      { name: 'mobile', width: 390, height: 844, mobile: true },
    ];

    for (const view of views) {
      t = stepStart();
      let context;
      try {
        context = await browser.newContext({
          viewport: { width: view.width, height: view.height },
          deviceScaleFactor: 1,
          isMobile: view.mobile,
          hasTouch: view.mobile,
        });
      } catch (error) {
        throw transient(new Error(`Could not create ${view.name} browser context: ${error.message}`));
      }
      const page = await context.newPage().catch((error) => {
        throw transient(new Error(`Could not open ${view.name} page: ${error.message}`));
      });
      page.setDefaultTimeout(30000);
      const viewFailures = [];
      page.on('pageerror', (error) => viewFailures.push(`pageerror: ${error.message}`));
      page.on('console', (message) => {
        if (message.type() === 'error') viewFailures.push(`console: ${message.text()}`);
      });
      page.on('requestfailed', (request) => {
        const failure = request.failure();
        if (failure && !/ERR_ABORTED/i.test(failure.errorText || '')) {
          viewFailures.push(`request failed: ${request.url()} (${failure.errorText})`);
        }
      });
      page.on('response', (response) => {
        if (response.status() >= 400 && new URL(response.url()).origin === parsed.origin) {
          viewFailures.push(`HTTP ${response.status()}: ${response.url()}`);
        }
      });
      stepEnd(`${view.name} create page`, t);

      t = stepStart();
      let response;
      try {
        response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
      } catch (error) {
        await context.close().catch(() => {});
        throw transient(new Error(`${view.name} navigation failed: ${error.message}`));
      }
      if (!response) {
        await context.close().catch(() => {});
        throw transient(new Error(`${view.name} navigation returned no response`));
      }
      const status = response.status();
      if (!response.ok()) {
        await context.close().catch(() => {});
        if ([408, 425, 429, 500, 502, 503, 504].includes(status)) {
          throw transient(new Error(`${view.name} navigation returned temporary HTTP ${status}`));
        }
        throw defect(`${view.name} navigation returned HTTP ${status}`);
      }
      stepEnd(`${view.name} navigate`, t);

      // Wait for the React-free DOM shell and the WebGL title screen to render.
      t = stepStart();
      try {
        await page.locator('#title-screen').waitFor({ state: 'visible', timeout: 30000 });
        await page.waitForFunction(() => document.fonts.status === 'loaded', null, { timeout: 10000 });
      } catch (error) {
        await context.close().catch(() => {});
        throw defect(`${view.name} rendered defect: title screen did not become visible (${error.message})`);
      }
      stepEnd(`${view.name} wait title`, t);

      // Enter gameplay so the screenshot proves the full 3D scene renders.
      t = stepStart();
      try {
        await page.waitForFunction(() => {
          const loader = document.getElementById('loader');
          return !loader || loader.classList.contains('done') || getComputedStyle(loader).opacity === '0';
        }, null, { timeout: 10000 });
        const start = page.locator('#btn-start');
        if (await start.count() === 0 || !(await start.isVisible())) {
          throw new Error('start button not visible');
        }
        await start.click({ timeout: 10000 });
        await page.locator('#hud').waitFor({ state: 'visible', timeout: 15000 });
        await page.waitForFunction(() => {
          const canvas = document.getElementById('game-canvas');
          return !!canvas && canvas.width > 0 && canvas.height > 0;
        }, null, { timeout: 10000 });
        await page.waitForTimeout(1500);
      } catch (error) {
        await context.close().catch(() => {});
        throw defect(`${view.name} rendered defect: gameplay HUD did not render (${error.message})`);
      }
      stepEnd(`${view.name} start game`, t);

      t = stepStart();
      const file = path.join(output, `final-${view.name}.png`);
      try {
        await page.screenshot({ path: file, type: 'png', timeout: 30000 });
      } catch (error) {
        await context.close().catch(() => {});
        if (error.name === 'TimeoutError' || !browser.isConnected()) {
          throw transient(new Error(`${view.name} screenshot failed: ${error.message}`));
        }
        throw defect(`${view.name} screenshot failed: ${error.message}`);
      }
      stepEnd(`${view.name} screenshot`, t);

      if (!fs.existsSync(file) || fs.statSync(file).size < 15000) {
        failures.push(`${view.name}: screenshot missing or suspiciously small (${fs.existsSync(file) ? fs.statSync(file).size : 0} bytes)`);
      }
      for (const failure of viewFailures) failures.push(`${view.name}: ${failure}`);
      console.log(`Captured ${view.name} -> ${file} (${fs.statSync(file).size} bytes)`);
      await context.close().catch(() => {});
    }
  } catch (error) {
    exitCode = error.exitCode || 1;
    console.error(error.message || error);
  } finally {
    if (browser) {
      const t = stepStart();
      await browser.close().catch((error) => {
        console.error(`capture.sh: browser close failed: ${error.message}`);
        if (!exitCode) exitCode = 75;
      });
      stepEnd('close browser', t);
    }
  }

  if (!exitCode && failures.length) {
    console.error('Rendering defects detected:\n - ' + failures.join('\n - '));
    exitCode = 1;
  }
  if (exitCode) process.exit(exitCode);
})().catch((error) => {
  console.error(error && error.message ? error.message : error);
  process.exit(error && error.exitCode ? error.exitCode : 1);
});
NODE

set +e
timed "run browser capture" env CAPTURE_URL="$CAPTURE_URL" CAPTURE_DIR="$CAPTURE_DIR" OMGITHUB_PLAYWRIGHT_ROOT="$PLAYWRIGHT_ROOT" node "$TMP_SCRIPT"
status=$?
set -e
exit "$status"

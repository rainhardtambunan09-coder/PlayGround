#!/usr/bin/env bash
# HIRUKO production startup: install deps when needed, build into ./dist,
# publish deployment metadata, and serve the static build in the foreground.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT"

PORT="${PORT:-3000}"
WEB_META_DIR="${OPENCODE_WEB_DIR:-/home/runner/work/_temp/omgithub-web}"
DIST_DIR="$ROOT/dist"
DEPLOY_FILE="$WEB_META_DIR/deployment-output.json"

timed() {
  local label="$1"
  shift
  printf '[timing] start.sh: %s: ' "$label"
  printf '%q ' "$@"
  printf '\n'
  /usr/bin/time -p "$@"
}

timed "prepare metadata directory" mkdir -p "$WEB_META_DIR"

# Install dependencies only when node_modules or the dependency manifests changed.
DEP_HASH="$(node -e "const fs=require('fs'),c=require('crypto');const h=c.createHash('sha256');for(const f of ['package.json','package-lock.json']){if(fs.existsSync(f))h.update(fs.readFileSync(f))}process.stdout.write(h.digest('hex'))")"
DEP_STAMP="$WEB_META_DIR/hiruko-dependencies.sha256"
INSTALLED_HASH=""
[ -f "$DEP_STAMP" ] && INSTALLED_HASH="$(cat "$DEP_STAMP")"
if [ ! -x "$ROOT/node_modules/.bin/vite" ] || [ "$INSTALLED_HASH" != "$DEP_HASH" ]; then
  if [ -f "$ROOT/package-lock.json" ]; then
    timed "install dependencies (npm ci)" npm ci --no-audit --no-fund
  else
    timed "install dependencies (npm install)" npm install --no-audit --no-fund
  fi
  printf '%s\n' "$DEP_HASH" > "$DEP_STAMP"
else
  echo "[timing] start.sh: dependencies already installed ($DEP_HASH)"
fi

# Build only when dist is missing or any source/build input is newer than the build.
NEED_BUILD=0
if [ ! -f "$DIST_DIR/index.html" ]; then
  NEED_BUILD=1
else
  SOURCE_PATHS=()
  for p in src index.html vite.config.js package.json package-lock.json; do
    [ -e "$ROOT/$p" ] && SOURCE_PATHS+=("$p")
  done
  if [ -n "$(find "${SOURCE_PATHS[@]}" -type f -newer "$DIST_DIR/index.html" -print -quit 2>/dev/null || true)" ]; then
    NEED_BUILD=1
  fi
fi
if [ "$NEED_BUILD" = 1 ]; then
  timed "build production bundle" npm run build
else
  echo "[timing] start.sh: build skipped (dist is up to date)"
fi
[ -f "$DIST_DIR/index.html" ] || { echo "Build did not produce $DIST_DIR/index.html" >&2; exit 1; }

timed "write deployment metadata" node -e '
const fs = require("fs"), path = require("path");
const project = path.resolve(process.argv[1]);
const directory = path.join(project, "dist");
const out = process.argv[2];
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify({ project, directory }) + "\n");
' "$ROOT" "$DEPLOY_FILE"

printf '[timing] start.sh: serve %s on port %s (foreground)\n' "$DIST_DIR" "$PORT"
exec /usr/bin/time -p node --input-type=module - "$DIST_DIR" "$PORT" <<'NODE'
import { createServer } from 'node:http'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { extname, resolve } from 'node:path'

const root = resolve(process.argv[2])
const port = Number(process.argv[3] || 3000)
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.wasm': 'application/wasm',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.wav': 'audio/wav',
  '.txt': 'text/plain; charset=utf-8',
}

const server = createServer((req, res) => {
  try {
    const url = new URL(req.url || '/', 'http://localhost')
    let pathname = decodeURIComponent(url.pathname)
    if (pathname.endsWith('/')) pathname += 'index.html'
    const file = resolve(root, '.' + pathname)
    if (file !== root && !file.startsWith(root + '/')) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' })
      res.end('Forbidden')
      return
    }
    if (!existsSync(file) || !statSync(file).isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
      res.end('Not found')
      return
    }
    const body = readFileSync(file)
    res.writeHead(200, {
      'Content-Type': mime[extname(file).toLowerCase()] || 'application/octet-stream',
      'Content-Length': body.length,
      'Cache-Control': 'no-cache',
    })
    res.end(req.method === 'HEAD' ? undefined : body)
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
    res.end('Not found')
  }
})
server.on('error', (error) => {
  console.error('[start.sh] server error:', error.message)
  process.exit(1)
})
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => server.close(() => process.exit(0)))
}
server.listen(port, '0.0.0.0', () => {
  console.log(`[start.sh] serving ${root} on http://0.0.0.0:${port}`)
})
NODE

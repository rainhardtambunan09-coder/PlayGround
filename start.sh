#!/usr/bin/env bash
# Build (when needed) and serve the ReFarm static build in the foreground.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

PROJECT_DIR="$SCRIPT_DIR"
DIST_DIR="$PROJECT_DIR/dist"
PORT="${PORT:-3000}"
OPENCODE_WEB_DIR="${OPENCODE_WEB_DIR:-/home/runner/work/_temp/omgithub-web}"
META_FILE="$OPENCODE_WEB_DIR/deployment-output.json"
BUILD_STAMP="$PROJECT_DIR/node_modules/.refarm-build.sha256"
DEPS_STAMP="$PROJECT_DIR/node_modules/.refarm-deps.sha256"

# Run a command and print its wall-clock duration to stderr.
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

if ! [[ "$PORT" =~ ^[0-9]+$ ]] || (( PORT < 1 || PORT > 65535 )); then
  echo "start.sh: PORT must be an integer between 1 and 65535 (got '$PORT')." >&2
  exit 1
fi

timed "prepare worker metadata dir" mkdir -p "$OPENCODE_WEB_DIR"
timed "check node" node --version
timed "check npm" npm --version

# --- Dependencies: install when missing or out of date ---
deps_hash="$(timed "hash package manifests" bash -c 'sha256sum package.json package-lock.json 2>/dev/null | sha256sum | awk "{print \$1}"')"
deps_stamp_hash="$(cat "$DEPS_STAMP" 2>/dev/null || true)"
needs_install=false
if [[ ! -x "$PROJECT_DIR/node_modules/.bin/vite" || ! -d "$PROJECT_DIR/node_modules/three" ]]; then
  needs_install=true
elif [[ -n "$deps_stamp_hash" && "$deps_stamp_hash" != "$deps_hash" ]]; then
  needs_install=true
elif [[ "$PROJECT_DIR/package.json" -nt "$PROJECT_DIR/node_modules/.package-lock.json" ]] \
  || [[ -f "$PROJECT_DIR/package-lock.json" && "$PROJECT_DIR/package-lock.json" -nt "$PROJECT_DIR/node_modules/.package-lock.json" ]]; then
  needs_install=true
fi

if [[ "$needs_install" == true ]]; then
  if [[ -f "$PROJECT_DIR/package-lock.json" ]]; then
    timed "install dependencies (npm ci)" npm ci --no-audit --no-fund
  else
    timed "install dependencies (npm install)" npm install --no-audit --no-fund
  fi
  printf '%s\n' "$deps_hash" > "$DEPS_STAMP"
else
  echo "[timing] dependencies up to date            0 ms"
  printf '%s\n' "$deps_hash" > "$DEPS_STAMP"
fi

# --- Build: rebuild when dist is missing or any source input changed ---
build_hash="$(
  timed "hash build inputs" bash -c '
    {
      sha256sum index.html package.json 2>/dev/null || true
      sha256sum package-lock.json 2>/dev/null || true
      find src -type f -print0 2>/dev/null | sort -z | xargs -0 -r sha256sum
    } | sha256sum | awk "{print \$1}"
  '
)"
built_hash="$(cat "$BUILD_STAMP" 2>/dev/null || true)"

if [[ ! -f "$DIST_DIR/index.html" || "$build_hash" != "$built_hash" ]]; then
  timed "build static site" npm run build
  if [[ ! -f "$DIST_DIR/index.html" ]]; then
    echo "start.sh: build finished without producing dist/index.html." >&2
    exit 1
  fi
  printf '%s\n' "$build_hash" > "$BUILD_STAMP"
else
  echo "[timing] static build up to date            0 ms"
fi

# --- Deployment metadata (worker metadata lives outside the project) ---
timed "write deployment-output.json" node -e '
  const fs = require("node:fs");
  const path = require("node:path");
  const project = fs.realpathSync(process.argv[1]);
  const dist = fs.realpathSync(process.argv[2]);
  if (dist !== project && !dist.startsWith(project + path.sep)) {
    console.error("start.sh: build directory must stay inside the project:", dist);
    process.exit(1);
  }
  if (!fs.existsSync(path.join(dist, "index.html"))) {
    console.error("start.sh: dist/index.html is missing");
    process.exit(1);
  }
  const out = path.join(process.argv[3], "deployment-output.json");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, JSON.stringify({ project, directory: dist }) + "\n");
' "$PROJECT_DIR" "$DIST_DIR" "$OPENCODE_WEB_DIR"
timed "print deployment metadata" cat "$META_FILE"

echo "ReFarm: serving $DIST_DIR on http://0.0.0.0:$PORT (foreground)"
# Static file server for the built site. Vite preview rejects unknown proxy
# hostnames by default, so serve dist/ directly with a tiny Node server.
timed "serve static build (foreground)" env DIST_DIR="$DIST_DIR" PORT="$PORT" node --input-type=module - <<'NODE'
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const root = fs.realpathSync(process.env.DIST_DIR);
const port = Number(process.env.PORT);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.wasm': 'application/wasm',
  '.glb': 'model/gltf-binary',
};

function sendError(res, status, text) {
  res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(text);
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return sendError(res, 405, 'Method not allowed');
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    return sendError(res, 400, 'Bad request');
  }
  let file = path.resolve(root, '.' + pathname);
  if (file !== root && !file.startsWith(root + path.sep)) return sendError(res, 403, 'Forbidden');
  try {
    if (fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  } catch {
    // SPA fallback for extension-less paths; missing assets stay 404.
    if (!path.extname(pathname)) file = path.join(root, 'index.html');
  }
  let data;
  try {
    data = fs.readFileSync(file);
  } catch {
    return sendError(res, 404, 'Not found');
  }
  const ext = path.extname(file).toLowerCase();
  res.writeHead(200, {
    'Content-Type': types[ext] || 'application/octet-stream',
    'Content-Length': data.length,
    'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600',
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(req.method === 'HEAD' ? undefined : data);
});

server.on('error', (error) => {
  console.error(`ReFarm static server error: ${error.message}`);
  process.exit(1);
});
server.listen(port, '0.0.0.0', () => {
  console.log(`ReFarm static server listening on http://0.0.0.0:${port} serving ${root}`);
});
NODE

#!/usr/bin/env bash
# Mobile Lighthouse against a production build.
# Usage: scripts/lighthouse.sh <label> [project-dir] [port]
# Builds <project-dir> (default: this repo), starts `next start`, runs Lighthouse
# (mobile emulation, the default) with Playwright's Chromium, prints scores and
# saves the JSON to lighthouse/<label>.json.
set -euo pipefail
LABEL="${1:-run}"
DIR="${2:-$(cd "$(dirname "$0")/.." && pwd)}"
PORT="${3:-3460}"
OUT="$(cd "$(dirname "$0")/.." && pwd)/lighthouse"
mkdir -p "$OUT"
CHROME_PATH="$(node -e "console.log(require('@playwright/test').chromium.executablePath())")"
export CHROME_PATH

cd "$DIR"
if [ "${SKIP_BUILD:-0}" != "1" ]; then npm run build >/dev/null; fi
lsof -ti tcp:"$PORT" | xargs kill 2>/dev/null || true
npx next start -p "$PORT" >/dev/null 2>&1 &
SERVER=$!
trap 'kill $SERVER 2>/dev/null || true' EXIT
for _ in $(seq 1 60); do curl -sf "http://localhost:$PORT${URL_PATH:-/}" >/dev/null && break; sleep 1; done

npx --yes lighthouse@13 "http://localhost:$PORT${URL_PATH:-/}" --quiet \
  --chrome-flags="--headless=new ${GL_FLAGS:---use-angle=metal --enable-gpu --ignore-gpu-blocklist}" \
  --only-categories=performance,accessibility,best-practices,seo \
  --output=json --output-path="$OUT/$LABEL.json"

node -e "
const r = require('$OUT/$LABEL.json');
const c = r.categories, a = r.audits;
console.log('$LABEL', JSON.stringify({
  performance: Math.round(c.performance.score * 100),
  accessibility: Math.round(c.accessibility.score * 100),
  bestPractices: Math.round(c['best-practices'].score * 100),
  seo: Math.round(c.seo.score * 100),
  LCP: a['largest-contentful-paint'].displayValue,
  TBT: a['total-blocking-time'].displayValue,
  CLS: a['cumulative-layout-shift'].displayValue,
  FCP: a['first-contentful-paint'].displayValue,
}));"

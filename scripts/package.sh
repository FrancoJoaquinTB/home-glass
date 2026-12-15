#!/usr/bin/env bash
# Builds the ZIP to upload to the Chrome Web Store / Microsoft Edge Add-ons with only the extension files.
set -euo pipefail
cd "$(dirname "$0")/.."
VERSION=$(python3 -c "import json; print(json.load(open('manifest.json'))['version'])")
mkdir -p dist
OUT="dist/home-glass-v${VERSION}.zip"
rm -f "$OUT"
zip -r -X "$OUT" manifest.json index.html app.js i18n.js theme.js icons _locales -x '*.DS_Store'
echo "Created $OUT"

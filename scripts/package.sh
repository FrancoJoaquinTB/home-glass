#!/usr/bin/env bash
# Crea el ZIP para subir a Chrome Web Store / Edge Add-ons con solo los archivos de la extensión.
set -euo pipefail
cd "$(dirname "$0")/.."
VERSION=$(python3 -c "import json; print(json.load(open('manifest.json'))['version'])")
mkdir -p dist
OUT="dist/inicio-v${VERSION}.zip"
rm -f "$OUT"
zip -r -X "$OUT" manifest.json index.html app.js theme.js icons -x '*.DS_Store'
echo "Creado $OUT"

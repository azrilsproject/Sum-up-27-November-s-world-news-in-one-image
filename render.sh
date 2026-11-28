#!/bin/sh
# Renders poster.svg to entry.png (1024x1024) with headless Google Chrome.
# Run once when the poster changes; main.ts only copies the result.
set -eu
cd "$(dirname "$0")"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
TMP="$(mktemp -d)"
cat > "$TMP/page.html" <<EOF
<!doctype html><html><head><style>html,body{margin:0;padding:0;background:#f3efe6}svg{display:block}</style></head>
<body>$(cat poster.svg)</body></html>
EOF
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1024,1024 --screenshot="$PWD/entry.png" "file://$TMP/page.html" >/dev/null 2>&1
rm -rf "$TMP"
ls -l entry.png

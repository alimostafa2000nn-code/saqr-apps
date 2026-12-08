#!/bin/sh
# بيبني الباندل ويكتب بصمة المصدر جنبه — عشان أي حد يعرف فورًا لو الباندل أقدم من src
set -e
node scripts/pack-audio.mjs
npx esbuild src/main.js --bundle --minify --define:__DEV__=false --outfile=www/game.bundle.js
SRC_SHA=$(find src -name '*.js' -type f | sort | xargs cat | sha256sum | cut -d' ' -f1)
HEAD_SHA=$(git rev-parse --short HEAD 2>/dev/null || echo nogit)
printf '%s %s %s\n' "$SRC_SHA" "$HEAD_SHA" "$(date -u +%Y-%m-%dT%H:%M:%SZ)" > www/bundle.info
echo "bundle built · src=$SRC_SHA · head=$HEAD_SHA"

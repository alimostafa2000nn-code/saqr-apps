#!/bin/sh
# usage: sh shoot.sh <commit> <mode> <out.jpg> [opts-json]
# refuses a dirty tree, builds from the named commit, burns the commit into the frame.
set -e
C="$1"; MODE="$2"; OUT="$3"; OPTS="${4:-{\}}"
if [ -n "$(git status --porcelain --untracked-files=no)" ]; then
  echo "REFUSED: working tree dirty"; git status --short --untracked-files=no; exit 2
fi
PREV=$(git rev-parse --abbrev-ref HEAD)
git checkout -q "$C"
FULL=$(git rev-parse HEAD)
sh build.sh
INFO=$(cat www/bundle.info)
BSRC=$(echo "$INFO" | cut -d' ' -f1); BHEAD=$(echo "$INFO" | cut -d' ' -f2)
FRESH=$(find src -name '*.js' -type f | sort | xargs cat | sha256sum | cut -d' ' -f1)
[ "$FRESH" = "$BSRC" ] || { echo "REFUSED: bundle stale (src=$FRESH info=$BSRC)"; exit 3; }
echo "SHOOT commit=$FULL bundle_head=$BHEAD bundle_src=$BSRC FRESH_OK"
STAMP="HEAD ${FULL} | bundle_head ${BHEAD}" STAMP_ENV=1 node probe-frames.mjs "$MODE" "$OUT" "$OPTS"
[ "$PREV" != "HEAD" ] && git checkout -q "$PREV"
echo "FRAME $OUT"

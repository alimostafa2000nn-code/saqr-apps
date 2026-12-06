#!/bin/sh
npx esbuild src/main.js --bundle --minify --outfile=www/game.bundle.js

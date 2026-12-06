# ميدان صقر - architecture

## Current state (2026-12-06, new engineer)
- `src/main.js` is the whole engine (single file, ~70 lines): Three.js scene, map loader from
  `www/assets/maps/*.json`, primitive viewmodel, 6 static capsule bots, hitscan raycast, HUD with
  Arabic-Indic digits, pointer-lock mouse look.
- `src/touch.js` touch controls (left stick move, right drag look, fire / ADS / reload buttons).
- Boot: main.js now calls `loadMap('map_arena_yard')` then `setWeapon('m416')` on start
  (`window.__BOOT()` returns {map,wpn,err} for tests).
- `www/game.bundle.js` = esbuild bundle of src (`bash build.sh`, needs `npm i`).
- Android wrapper: `android/` - plain WebView APK, no gradle, built with aapt2+d8+apksigner
  (see android/README.md). Assets are served over virtual origin `https://appassets.local/`.
- 100% offline: no network permission, no external requests.

## Rules
- Weapons: manifest-driven, 34 GLBs in www/assets/wpn. ADS = look-at rear->front sight along
  camera -Z, rear sight at (0,0,-0.28). Hip scale 0.55, ADS 0.75. Sight NDC must stay ~ (0,0).
- Bots: FIVE difficulty levels (corrected 2026-12-06).
- No sensitivity slider, fixed 15% aim assist, no parkour bonus, pause only vs bots, daytime,
  Arabic-Indic digits, Egyptian Arabic UI, no music.
- Never remove an existing feature while adding one.

## Test harness
`node run.mjs steps.json` - puppeteer + /usr/bin/google-chrome (swiftshader), serves www/ on :8766.
Step object: {sleep}, {eval}, {shot}. `window.__T` exposes loadMap/setWeapon/P/step/proj.

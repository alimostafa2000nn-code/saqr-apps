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

## Stage 2 (2026-12-06): ammo, weapons, loot
- `src/data.js`: gameplay stats for all 34 weapons (ar name, ammo type, damage, rpm, mag, reload,
  auto, pellets, loot tier) + 6 ammo types + loot tables by tier. Geometry/poses stay in the manifest.
- Ammo: per-type reserve, magazine per weapon, reload timer, fire rate gating, recoil kick.
- Weapon slots: two (primary/secondary), per-slot magazine state kept, switch = Q / 1 / 2 / touch
  button. Switching cancels a reload. Picking up when both slots are full drops the old one as loot.
- Loot: 38 items spawned from the map's `loot_points` (tier -> weapon or ammo box). Walk within
  1.9 m to pick up. Weapons auto-fill an empty slot; ammo stacks into the reserve.
- Aim assist: fixed 15% nudge toward the nearest bot inside 3 degrees.
- HUD: weapon name + ammo type, mag/reserve, toast for pickups and reloads.
- Viewmodel scale: hip 0.32, ADS 0.46 (sights still land on NDC ~0).
- Touch: hold-to-fire (rate-limited by rpm), ADS toggle, reload, switch, left stick, right drag.

## Stage 3 (2026-12-06): bots at five difficulty levels
- `DIFF[]` in main.js: 5 levels (سهل / عادي / صعب / محترف / أسطوري) with reaction time, aim error,
  damage, rpm, move speed, health, sight range, burst length, turn rate.
- Bots have teams: team 1 = enemy (red), team 0 = friendly (green). Enemies target the player and
  friendly bots; friendlies target enemies. Each bot has an Arabic name.
- Line of sight: 2D segment vs rotated-box test over the map collision set (`losClear`).
- Movement uses the same OBB collision as the player; they close to ~9 m then strafe.
- Player now has HP: damage, death, 3 s respawn at spawn point, HP in the HUD.
- Hooks: `__T.setBots(n, level)`, `__T.botsState()`.

## Stage 4 (2026-12-06): editable touch buttons
- `src/touch.js` rewritten: button table (fire right, fire left, ADS, reload, swap) positioned by
  fractions of the viewport, sized by vmin. Positions/sizes saved per device in localStorage
  (`maydan_btns_v1`), drag to move in editor mode (gear button top-right), saved on drag end.
- Left stick + right-half look drag unchanged. Hold-to-fire on both fire buttons.
- Verified under emulated touch: right fire 5 rounds in 400 ms, left fire 3 more, editor drag
  persisted across a page reload.

## Stage 5 (2026-12-06): loot window
- Standing near loot (within 4.5 m) shows the 4 nearest items as a tappable list (name + distance);
  tap takes it. Ammo adds to the reserve, a weapon goes to an empty slot or replaces the current one
  (the replaced weapon is dropped back on the floor as loot). No more auto-pickup on walk-over.
- Panel is DOM (#lootbox), above the touch layer, rows stop propagation so they don't trigger look/fire.

## Stage 6 (2026-12-06): procedural materials
- No image files: textures are drawn into canvases at load (sand noise, brick, paving tiles, stone).
  Cached by kind+repeat in TEXCACHE, applied to ground/buildings/walls/cover with world-scale repeats.
  Replaces the flat per-material colours that made the map look like a greybox.

## Stage 7 (2026-12-06): lighting pass
- Gradient sky dome (shader, no texture), follows the player; fog retuned to the horizon colour.
- Sky/hemisphere + warm key sun + cool fill light.
- Weapon viewmodel uses MeshPhongMaterial with specular so metal reads as metal instead of flat paint.

## Stage 8 (2026-12-06): shadow maps + full material set
- Sun casts PCF-soft shadows; the shadow camera and light follow the player. Buildings/walls/cover
  cast+receive, ground receives, bots cast.
- Textures added for concrete, dirt_road, wood (planks), metal (brushed), rock (blotches); every
  material name used by the 12 map files now has a colour and a texture (no more `default` fallback).

## Stage 9 (2026-12-06): sound
- `src/audio.js`: WebAudio, lazy fetch+decode of local OGG files (assets/audio), master gain, mute.
  No network: every sound is a file inside the APK.
- Wired: weapon fire (66 per-weapon sounds, primitives mapped), dry fire, reload per weapon class
  (rifle/smg/shotgun/sniper/pistol/lmg), weapon swap, ADS in/out, footsteps by ground material
  (sand/concrete/gravel/metal/wood/asphalt, walk+run), hit body/headshot, kill confirm, UI clicks.
- Audio context unlocks on the first tap/keypress (browser autoplay rule).

## Stage 10 (2026-12-06): camera pad, graphics settings, bullet impacts
- Touch: a small "نظر" camera pad in the middle (drag to look without moving your hands off the
  fire buttons); joystick + drag-to-look already existed.
- Settings panel (gear top-left): عالي / متوسط / خفيف. Saves to localStorage `maydan_gfx`, controls
  devicePixelRatio cap (1.5/1/0.75), shadow maps on/off, fog distance.
- Bullet impacts: every world mesh carries `userData.kind`; each shot raycasts the world and plays
  the matching surface sound (concrete/wood/metal/sand/dirt) unless a bot was hit closer.

## Stage 11 (2026-12-06): environment props from assets-env
- 16 models copied from branch `assets-env` (palms, cacti, bushes, rocks, barrels, crates, urn,
  lightpost, stone wall, column, sandbags, ammo crate) into `www/assets/env/`.
- `spawnEnv(j)`: deterministic scatter (seeded), up to 150 props on map A, skips building footprints
  and the spawn point, casts/receives shadows, joins `worldMeshes` so bullets hit them.

## Stage 12 (2026-12-06): central strings
- `www/assets/i18n/strings_ar.json` (266 keys from branch `mod-strings`, commit dfed6e2) + `src/strings.js`
  exporting `t(key, vars)` with `{n}`/`{name}` substitution and a missing-key list for review.
- Wired so far: reload and out-of-ammo toasts. Every other hardcoded Arabic string moves to `t()` as
  the modules are refactored; the ui module must read from this same file, not inline strings.

## Stage 13 (2026-12-06): module scaffolding
- `src/shared.js`: `register/get/initAll/updateAll` registry, shared `game` object, `EV` event names,
  tiny `on/emit` bus, math/`AD`/`rng`/`hash`/`surfaceAt` helpers. Edited by the lead engineer only.
- `src/modules/README.md`: the contract every module follows (one file, no touching other files,
  register with init/update, read `ctx`, never break when a piece is missing).
- `main.js` fills `game` and calls `initAll(game)` once, `updateAll(dt, now)` every frame.

## Stage 14 (2026-12-06): real weapon numbers
- `www/assets/data/wpn_specs.json` merged from branch `mod-wpnspecs` (commit 810794f, 34 weapons).
- `src/data.js` now overrides gameplay numbers from the specs (damage, rpm, mag, reload, auto,
  headshot multiplier, spread, ads time, range, falloff) and keeps the ammo type. `SPEC` exported.
- `main.js` uses the spec's `sound_fire` / `sound_reload` per weapon, and applies the headshot
  multiplier when the hit point is above chest height.

## Stage 15 (2026-12-06): scopes module (first team module merged)
- `src/modules/scopes.js` from branch `mod-scopes` (commit b08d2f9) + 7 reticles in `www/assets/reticles/`.
- Wired in main.js: registered as a module, `scopes.update(dt)` runs after the camera line, ADS on a
  sniper/DMR opens the 4x scope and the viewmodel hides while scoped, the camera FOV line is skipped
  while a scope is open (the module owns fov), and `shoot()` aims through `zeroing.dir()`.

## Stage 16 (2026-12-06): weapons.js extracted
- `src/modules/weapons.js` owns the weapon state machine: `W` (two slots, per-slot mags, reload
  timers, fire-rate gate), `takeWeapon`, `equip`, `switchSlot`, `reload`, `finishReload`, `tick`,
  `canFire`, `consume`, `giveAmmo`. It knows nothing about the scene: `main.js` injects `setModel`
  (GLB view model), `hud`, `toast`, `sfx`, `dropWeapon` through `setup()`.
- main.js no longer defines the weapon functions; it imports them. Reload timing now ticks inside
  the module's `update`, not in the movement step.

## Stage 17 (2026-12-06): player.js extracted
- `src/modules/player.js` owns `P` (position, yaw/pitch, hp, dead, respawn), movement with the same
  OBB collision, `tickRespawn`, and `damage()` which emits PLAYER_HIT / PLAYER_DEATH.
- main.js injects `hud`, `toast` and the death message; the movement block in `step()` is one call.
- Verified: damage 120 -> dead, respawn after 3 s at spawn with hp 100; other maps load by id.
- i18n: `slot_empty` added (277 keys) and used by weapons.switchSlot.

## Stage 18 (2026-12-06): loot tables merged
- `www/assets/data/loot_tables.json` + `docs/loot_tables_README.md` from branch `mod-loot` (60c7261).
- `src/data.js` now derives `LOOT_T` from the table's `rarity.weapons`: 11 common / 16 rare / 7 epic,
  no duplicates, and every weapon with ammo appears (AKM/DP-28/sawed-off/R1895 and the primitives
  used to be missing). m24 and deagle are rare (tier 2) as the specs say.
- `spawnEpic(mapId, j)` adds the table's `proposed_epic_points` (2 in classic_falcon, 1 in
  control_fort / domination_oasis / tdm_ridge, 0 in arena_yard / training_ground), avoiding
  buildings and the spawn point. Verified: arena 38 points 0 epic, classic 100 points 2 epic.

## Stage 19 (2026-12-06): modes module merged (2/22)
- `src/modules/modes.js` from branch `mod-modes` (c9b51f7): 8 modes, teams 1-4, 2-10 players,
  zone shrink stages, control points, defend waves, ticket respawns, win conditions, 3-line counter.
- Wired: `modes.init({register, t, player.damage, hud, entities})` after `initAll`; `setMap(j)` and
  `start({mode:'classic',minutes:5,teams:2})` after a map loads; `setEntities` every frame; the
  counter renders into `#modehud` (title/main/sub) in Arabic-Indic digits.
- i18n: 6 new mode keys (283 total).

### modes.js — what the unit does (detail for the merge review)
- One file, zero imports, no network, no new libraries; runs alone if every other unit is missing.
- 8 modes: classic (5-stage shrinking zone, damage outside), control (3 flags from `control_flags`,
  5 s capture, frozen while contested, score per owned flag), team deathmatch, arena (score target,
  instant respawn), defend (waves on one point, point HP, waves grow in count and level), solo vs time
  (5 min, most kills, device record), 3-minute challenge, training (no clock, no loss).
- FFA up to 4 teams; player presets 2-4 / 5-7 / 8-10; host time 3/5/10/15 per mode; respawn tickets
  up to 40 per team (a team at zero is out) or infinite respawn or none.
- Win: elimination / score target / tickets out / all waves cleared / time up (score then kills); draws kept.
- HUD counter: 3 rows top-centre, each segment its own span in an RTL flex row (exact Arabic order);
  also pushed to `ctx.hud.setTimer/setScore`. Records in localStorage `maydan_modes_v1`.
- Wiring: `modes.setMap(mapJson)` after loadMap; `modes.setEntities([{id,team,x,z,alive}])` each frame
  (ids `player` / `bot<n>` map to the roster; `minutes`/`players` accepted as aliases). Events: kill,
  end, respawn, zone_shrink, zone_damage, point_capture, wave_spawn, wave_cleared, record.


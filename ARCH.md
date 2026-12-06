# ميدان صقر - architecture (rebuilt after wipes)
- Three.js + esbuild bundle (src/ui.js -> www/game.bundle.js), Capacitor/Android wrapper later.
- src: util.js textures/noise/sky; world.js terrain+town+collision; data.js weapons/modes; game.js loop, shooting, bots, viewmodel; ui.js input+HUD; wpn5.js weapon GLB loader; env.js prop scatter.
- Weapons: manifest-driven. ADS = look-at rear->front sight along camera -Z, rear sight at (0,0,-0.28). Hip scale 0.55, ADS 0.75.
- Test: run.mjs (puppeteer + system chrome, software GL).
- Rules: no sensitivity slider, fixed 15% aim assist, no parkour bonus, pause only vs bots, daytime, Arabic-Indic digits, Egyptian Arabic UI, no music.

// probe-move-frames.mjs — فريمات مشي/جري/قعود/انبطاح مع سرعة الأرض في اللحظة (من pm.userData.spd)
// node probe-move-frames.mjs <tag>
import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const TAG = process.argv[2] || 'after';
const OUT = '/downloads';
const t0 = Date.now();
const log = (m) => console.log(((Date.now() - t0) / 1000).toFixed(1) + 's ' + m);
const PORT = 9750 + Math.floor(Math.random() * 60);
const root = path.resolve('www');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.glb': 'model/gltf-binary', '.gltf': 'model/gltf+json',
  '.woff2': 'font/woff2', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.wasm': 'application/wasm' };
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') u = '/index.html';
  const f = path.join(root, u);
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end('x'); return; }
    r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); });
await new Promise(res => srv.listen(PORT, res));
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 240000,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=915,412'] });
const R = { tag: TAG, errors: [], frames: [] };
try {
  const p = await b.newPage();
  await p.setViewport({ width: 915, height: 412, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
  p.on('pageerror', e => R.errors.push(String(e).slice(0, 160)));
  await p.evaluateOnNewDocument(() => { try {
    localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ done: true, step: 99 }));
    localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done: true, at: 99 }));
    localStorage.setItem('maydan_view', 'tps');
  } catch (e) {} });
  await p.goto(`http://127.0.0.1:${PORT}/index.html`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await p.waitForFunction('window.__START_MATCH', { timeout: 150000, polling: 400 });
  log('booted');
  await p.evaluate(async () => { try { await window.__START_MATCH('map_arena_yard', { bots: 0 }); } catch (e) {} });
  log('match started');
  // كل حاجة جوه الصفحة في نداء واحد: الحالة بتتبدل بمؤقت، وإحنا بنصوّر من بره
  await p.evaluate(() => {
    const P = window.__PLAYER.P, k = window.__DBG.keys;
    const d = document.createElement('div'); d.id = 'mm-ov';
    d.style.cssText = 'position:fixed;left:50%;top:1vh;transform:translateX(-50%);z-index:99999;background:#000d;color:#fff;' +
      'font:bold 18px/1.3 system-ui,sans-serif;padding:7px 16px;border-radius:10px;direction:ltr;white-space:pre;border:1px solid #ffffff66';
    document.body.appendChild(d);
    window.__SEQ = { step: 'idle', v: 0 };
    function tick() {
      const pm = window.__PMODEL && window.__PMODEL();
      const spd = pm && pm.userData && isFinite(pm.userData.spd) ? pm.userData.spd : 0;
      window.__SEQ.v = +spd.toFixed(2);
      d.textContent = window.__SEQ.step + '   ' + spd.toFixed(2) + ' m/s';
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    window.__SET = (s) => {
      window.__SEQ.step = s;
      if (s === 'run') { P.crouch = 0; P.prone = 0; P.ads = 0; k.KeyW = 1; }
      else if (s === 'walk') { P.crouch = 0; P.prone = 0; P.ads = 0; k.KeyW = 1; k.ShiftLeft = 1; }
      else if (s === 'crouch') { P.crouch = 1; P.prone = 0; P.ads = 0; k.KeyW = 1; k.ShiftLeft = 0; }
      else if (s === 'prone') { P.crouch = 1; P.prone = 1; P.ads = 0; k.KeyW = 1; k.ShiftLeft = 0; }
      else { k.KeyW = 0; k.ShiftLeft = 0; }
    };
  });
  const shot = async (name, step) => {
    await p.evaluate((s) => window.__SET(s), step);
    await new Promise(r => setTimeout(r, 2200));
    const v = await p.evaluate(() => window.__SEQ.v);
    const f = `${OUT}/move-${TAG}-${name}.png`;
    await p.screenshot({ path: f });
    R.frames.push({ name, step, speed: v, file: f });
    log(`frame ${name} ${v} m/s`);
  };
  await shot('run', 'run');
  await shot('walk', 'walk');
  await shot('crouch', 'crouch');
  await shot('prone', 'prone');
  await p.evaluate(() => window.__SET('idle'));
  R.final = await p.evaluate(() => ({ v: window.__SEQ.v, crouch: window.__PLAYER.P.crouch, prone: window.__PLAYER.P.prone }));
} catch (e) { R.fatal = String(e).slice(0, 300); log('FAIL ' + R.fatal); }
finally { fs.writeFileSync(`${OUT}/move-${TAG}-frames.json`, JSON.stringify(R, null, 1)); await b.close(); srv.close(); }
log('done');

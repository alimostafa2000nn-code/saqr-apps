// probe-touch-feel.mjs — قياس عصا التحكم وحساسية الكاميرا من touch.js في صفحة حقيقية (بدون ماتش)
// node probe-touch-feel.mjs <tag>
import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const TAG = process.argv[2] || 'base';
const OUT = '/downloads';
const t0 = Date.now();
const log = (m) => console.log(((Date.now() - t0) / 1000).toFixed(1) + 's ' + m);
const PORT = 9700 + Math.floor(Math.random() * 60);
const root = path.resolve('www');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.glb': 'model/gltf-binary', '.gltf': 'model/gltf+json',
  '.woff2': 'font/woff2', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.wasm': 'application/wasm' };
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') u = '/index.html';
  const f = path.join(root, u);
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end('x'); return; }
    r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); });
await new Promise(res => srv.listen(PORT, res));
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 200000,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=915,412'] });
const R = { tag: TAG, errors: [] };
try {
  const p = await b.newPage();
  await p.setViewport({ width: 915, height: 412, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
  p.on('pageerror', e => R.errors.push(String(e).slice(0, 140)));
  await p.evaluateOnNewDocument(() => { try {
    localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ done: true, step: 99 }));
    localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done: true, at: 99 }));
  } catch (e) {} });
  await p.goto(`http://127.0.0.1:${PORT}/index.html`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await p.waitForFunction('window.__START_MATCH', { timeout: 150000, polling: 300 });
  await p.waitForFunction('!!(window.__DBG && window.__DBG.keys)', { timeout: 60000, polling: 300 });
  log('booted');
  R.layout = await p.evaluate(() => (window.__BTN ? window.__BTN() : null));
  R.sens = await p.evaluate(() => window.__SENS || null);
  const rects = await p.evaluate(() => {
    const out = {};
    for (const id of ['stick']) {
      const el = document.querySelector('#tc > div');
    }
    const tc = document.querySelector('#tc');
    const kids = tc ? [...tc.children] : [];
    out.count = kids.length;
    out.stickRect = kids[0] ? (r => ({ x: r.x, y: r.y, w: r.width, h: r.height }))(kids[0].getBoundingClientRect()) : null;
    out.knobRect = kids[1] ? (r => ({ x: r.x, y: r.y, w: r.width, h: r.height }))(kids[1].getBoundingClientRect()) : null;
    return out;
  });
  R.dom = rects;
  log('dom ' + JSON.stringify(rects));
  const cdp = await p.createCDPSession();
  const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts });
  const keys = () => p.evaluate(() => { const k = window.__DBG.keys; return { W: !!k.KeyW, A: !!k.KeyA, S: !!k.KeyS, D: !!k.KeyD }; });
  const st = rects.stickRect || { x: 130, y: 280, w: 90, h: 90 };
  const cx = Math.round(st.x + st.w / 2), cy = Math.round(st.y + st.h / 2);
  R.stickCenter = { cx, cy };
  // ١) لمسة على العصا نفسها
  const probe = async (x, y, dx = 0, dy = 0, label = '') => {
    await touch('touchStart', [{ x, y, id: 1 }]);
    if (dx || dy) await touch('touchMove', [{ x: x + dx, y: y + dy, id: 1 }]);
    await new Promise(r => setTimeout(r, 120));
    const k = await keys();
    await touch('touchEnd', []);
    await new Promise(r => setTimeout(r, 80));
    return { label, x, y, dx, dy, keys: k };
  };
  R.onStickCenter = await probe(cx, cy, 0, -40, 'touch on stick centre then drag up 40');
  R.offStickUp30 = await probe(cx - 120, cy, 0, -30, 'touch 120px left of stick, drag up 30');
  log('onStick ' + JSON.stringify(R.onStickCenter) + ' offStick ' + JSON.stringify(R.offStickUp30));
  // ٢) عتبة الحركة: sweep راسي من نقطة بعيدة عن العصا
  R.threshold = [];
  for (const d of [5, 10, 12, 15, 18, 22, 30, 45, 60]) {
    const r = await probe(cx - 120, cy, 0, -d, 'dy=' + d);
    R.threshold.push({ dy: d, W: r.keys.W });
  }
  log('threshold ' + JSON.stringify(R.threshold));
  // ٣) هل المقدار بيفرق؟ بنقيس keys بس (مفيش ماتش) — وبنقرا كمان الـknob transform
  R.magnitude = [];
  for (const d of [20, 40, 60]) {
    await touch('touchStart', [{ x: cx - 120, y: cy, id: 1 }]);
    await touch('touchMove', [{ x: cx - 120, y: cy - d, id: 1 }]);
    await new Promise(r => setTimeout(r, 100));
    const knob = await p.evaluate(() => { const tc = document.querySelector('#tc'); const k = tc && tc.children[1]; return k ? k.style.transform : null; });
    R.magnitude.push({ dy: d, keys: await keys(), knob });
    await touch('touchEnd', []); await new Promise(r => setTimeout(r, 80));
  }
  log('magnitude ' + JSON.stringify(R.magnitude));
  // ٤) حساسية الكاميرا باللمس: دراج أفقي على النص اليمين
  const camDrag = async (dxPx, ads) => {
    const y0 = await p.evaluate(() => window.__PLAYER.P.yaw);
    await p.evaluate((a) => { window.__PLAYER.P.ads = a ? 1 : 0; }, ads);
    await touch('touchStart', [{ x: 700, y: 200, id: 3 }]);
    for (let i = 1; i <= 10; i++) await touch('touchMove', [{ x: 700 + (dxPx * i) / 10, y: 200, id: 3 }]);
    await touch('touchEnd', []);
    const y1 = await p.evaluate(() => window.__PLAYER.P.yaw);
    await p.evaluate(() => { window.__PLAYER.P.ads = 0; });
    return { dxPx, ads, dYaw: +(y1 - y0).toFixed(5), degPerPx: +(Math.abs(y1 - y0) * 180 / Math.PI / dxPx).toFixed(4),
      degPerScreen: +(Math.abs(y1 - y0) * 180 / Math.PI / dxPx * 915).toFixed(1) };
  };
  R.cam = [await camDrag(200, false), await camDrag(200, true)];
  log('cam ' + JSON.stringify(R.cam));
} catch (e) { R.fatal = String(e).slice(0, 300); log('FAIL ' + R.fatal); }
finally { fs.writeFileSync(`${OUT}/touch-${TAG}.json`, JSON.stringify(R, null, 1)); await b.close(); srv.close(); }
log('done');

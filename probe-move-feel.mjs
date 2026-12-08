// probe-move-feel.mjs — قياس إحساس الحركة في اللعبة نفسها (مشي/جري/قعود/انبطاح/تصويب/قفز/عصا/كاميرا)
// الاستخدام: node probe-move-feel.mjs <tag> [--video]
// الناتج: /downloads/move-<tag>.json + فريمات /downloads/move-<tag>-*.png (+ فيديو)
import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';

const TAG = process.argv[2] || 'base';
const WANT_VIDEO = process.argv.includes('--video');
const MAP = (process.argv.find(a=>a.startsWith('--map=')) || '--map=map_arena_yard').split('=')[1];
const FAST = process.argv.includes('--fast');
const MS_RUN = FAST ? 700 : 1400, MS_CROUCH = FAST ? 650 : 1200, MS_ADS = FAST ? 600 : 1000, MS_DECEL = FAST ? 250 : 400;
const OUT = '/downloads';
const t0 = Date.now();
const log = (m) => console.log(((Date.now() - t0) / 1000).toFixed(1) + 's ' + m);

const PORT = 9600 + Math.floor(Math.random() * 80);
const root = path.resolve('www');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.glb': 'model/gltf-binary', '.gltf': 'model/gltf+json',
  '.woff2': 'font/woff2', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.wasm': 'application/wasm' };
const srv = http.createServer((q, r) => {
  let u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') u = '/index.html';
  const f = path.join(root, u);
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end('x'); return; }
    r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); r.end(d); });
});
await new Promise(res => srv.listen(PORT, res));

const b = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 240000,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=915,412']
});
const result = { tag: TAG, errors: [], measures: {}, frames: [], notes: [] };
try {
  const p = await b.newPage();
  await p.setViewport({ width: 915, height: 412, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
  p.on('pageerror', e => result.errors.push('pageerror: ' + String(e).slice(0, 140)));
  p.on('console', m => { if (m.type() === 'error') result.errors.push('console: ' + m.text().slice(0, 140)); });
  await p.evaluateOnNewDocument(() => {
    try {
      localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ done: true, step: 99 }));
      localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done: true, at: 99 }));
      localStorage.setItem('maydan_view', 'tps');
    } catch (e) {}
  });
  await p.goto(`http://127.0.0.1:${PORT}/index.html`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await p.waitForFunction('window.__START_MATCH', { timeout: 150000, polling: 300 });
  await p.waitForFunction('!!(window.__DBG && window.__DBG.scene)', { timeout: 90000, polling: 300 });
  log('booted');
  await p.evaluate(async (m) => { try { await window.__START_MATCH(m, { bots: 0 }); } catch (e) {} }, MAP);
  await new Promise(r => setTimeout(r, FAST ? 2500 : 4000));
  await p.evaluate(() => { try { window.__VIEW.set('tps'); } catch (e) {} });
  log('match live');

  // ---- أدوات القياس جوه الصفحة ----
  await p.evaluate(() => {
    window.__MM = {
      P: () => window.__PLAYER.P,
      keys: () => window.__DBG.keys,
      reset() { const P = window.__PLAYER.P, k = window.__DBG.keys; k.KeyW = k.KeyA = k.KeyS = k.KeyD = 0; P.ads = 0; },
      async sample(ms) {
        const P = window.__PLAYER.P;
        const out = []; let px = P.x, pz = P.z, pt = performance.now(); const t0 = pt;
        return await new Promise(res => {
          function f() {
            const t = performance.now(); const dt = (t - pt) / 1000;
            const d = Math.hypot(P.x - px, P.z - pz);
            out.push({ t: +((t - t0) / 1000).toFixed(3), dt: +dt.toFixed(4), d: +d.toFixed(4), v: +(d / Math.max(dt, 1e-4)).toFixed(3) });
            px = P.x; pz = P.z; pt = t;
            if (t - t0 < ms) requestAnimationFrame(f); else res(out);
          }
          requestAnimationFrame(f);
        });
      },
      // متوسط السرعة من الإزاحة الكلية (أدق من متوسط الفريمات)
      async run(ms) {
        const P = window.__PLAYER.P;
        const x0 = P.x, z0 = P.z; const a = performance.now();
        const samples = await this.sample(ms);
        const dur = (performance.now() - a) / 1000;
        const dist = Math.hypot(P.x - x0, P.z - z0);
        return { vAvg: +(dist / dur).toFixed(3), dist: +dist.toFixed(2), dur: +dur.toFixed(3),
          vFirst: samples.length ? samples[0].v : null,
          vMax: +Math.max(...samples.map(s => s.v)).toFixed(3),
          vSamples: samples.map(s => s.v), dtSamples: samples.map(s => s.dt) };
      },
    };
  });

  const P = () => p.evaluate(() => { const P = window.__PLAYER.P; return { x: P.x, z: P.z, y: P.y, crouch: P.crouch, prone: P.prone, ads: P.ads, yaw: P.yaw, pitch: P.pitch, grounded: P.grounded }; });
  const keys = () => p.evaluate(() => JSON.parse(JSON.stringify(window.__DBG.keys)));
  const setKeys = (o) => p.evaluate((o) => { const k = window.__DBG.keys; for (const n of ['KeyW', 'KeyA', 'KeyS', 'KeyD']) k[n] = o[n] ? 1 : 0; return JSON.parse(JSON.stringify(k)); }, o);
  const reset = () => p.evaluate(() => window.__MM.reset());

  // ---- ١. جري: من السكون، سرعة كل فريم + مسافة ----
  await reset();
  await setKeys({ KeyW: 1 });
  result.measures.run = await p.evaluate((ms) => window.__MM.run(ms), MS_RUN);
  await setKeys({});
  result.measures.decel = await p.evaluate((ms) => window.__MM.sample(ms), MS_DECEL);
  log('run ' + result.measures.run.vAvg);

  // ---- ٢. قعود ----
  await reset();
  await p.evaluate(() => window.__PLAYER.toggleCrouch());
  await setKeys({ KeyW: 1 });
  result.measures.crouch = await p.evaluate((ms) => window.__MM.run(ms), MS_CROUCH);
  await setKeys({});
  await p.evaluate(() => window.__PLAYER.toggleCrouch());
  log('crouch ' + result.measures.crouch.vAvg);

  // ---- ٣. انبطاح ----
  await reset();
  await p.evaluate(() => window.__PLAYER.toggleProne());
  await setKeys({ KeyW: 1 });
  result.measures.prone = await p.evaluate((ms) => window.__MM.run(ms), MS_RUN);
  await setKeys({});
  await p.evaluate(() => window.__PLAYER.toggleProne());
  log('prone ' + result.measures.prone.vAvg);

  // ---- ٤. تصويب ----
  await reset();
  await p.evaluate(() => { window.__PLAYER.P.ads = 1; });
  await setKeys({ KeyW: 1 });
  result.measures.ads = await p.evaluate((ms) => window.__MM.run(ms), MS_ADS);
  await setKeys({});
  await p.evaluate(() => { window.__PLAYER.P.ads = 0; });
  log('ads ' + result.measures.ads.vAvg);

  // ---- ٥. قفز: ارتفاع وأيرتايم ----
  await reset();
  result.measures.jump = await p.evaluate(async () => {
    const P = window.__PLAYER.P; const y0 = P.y; const a = performance.now();
    window.__PLAYER.jump();
    let apex = y0, air = 0, landed = 0;
    await new Promise(res => {
      function f() {
        const t = performance.now(); const e = (t - a) / 1000;
        if (P.y > apex) apex = P.y;
        if (!P.grounded) { air = e; landed = 0; } else if (air > 0 && !landed) landed = e;
        if (e < 1.6) requestAnimationFrame(f); else res();
      }
      requestAnimationFrame(f);
    });
    return { y0: +y0.toFixed(3), apex: +apex.toFixed(3), rise: +(apex - y0).toFixed(3), airTime: +air.toFixed(3), landedAt: +landed.toFixed(3) };
  });
  log('jump ' + JSON.stringify(result.measures.jump));

  // ---- ٦. العصا: عتبة الموت + هل المقدار بيفرق ----
  const cdp = await p.target().createCDPSession();
  const touch = async (type, pts) => { await cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts }); };
  const stick = { x: Math.round(915 * 0.18), y: Math.round(412 * 0.78) };
  result.stickCenter = stick;
  const stickTest = async (dx, dy, holdMs = 700, startAtStick = true) => {
    await reset();
    const sx = startAtStick ? stick.x : stick.x - 120, sy = stick.y;
    await touch('touchStart', [{ x: sx, y: sy, id: 1 }]);
    if (dx || dy) await touch('touchMove', [{ x: sx + dx, y: sy + dy, id: 1 }]);
    const k = await keys();
    const m = await p.evaluate((ms) => window.__MM.run(ms), holdMs);
    await touch('touchEnd', []);
    await new Promise(r => setTimeout(r, 120));
    return { dx, dy, keys: { W: k.KeyW, A: k.KeyA, S: k.KeyS, D: k.KeyD }, vAvg: m.vAvg, vMax: m.vMax };
  };
  result.measures.stick = [];
  const STICK_CASES = FAST ? [[0,0,true],[0,-30,true],[0,-30,false],[0,-60,false],[0,-140,false]] : [[0,0,true],[0,-20,true],[0,-40,true],[0,-60,true],[0,-20,false],[0,-40,false],[0,-60,false],[0,-120,false]];
  for (const [dx, dy, atStick] of STICK_CASES) {
    const r = await stickTest(dx, dy, FAST ? 600 : 700, atStick);
    r.startOnStick = atStick;
    result.measures.stick.push(r);
    log('stick ' + JSON.stringify(r));
  }

  // ---- ٧. حساسية الكاميرا باللمس (راديان لكل بكسل) ----
  const camTest = async (dxPx, ads) => {
    await reset();
    await p.evaluate((a) => { window.__PLAYER.P.ads = a ? 1 : 0; }, ads);
    const y0 = (await P()).yaw;
    const sx = 700, sy = 200;
    await touch('touchStart', [{ x: sx, y: sy, id: 2 }]);
    // دراج على ١٠ خطوات
    for (let i = 1; i <= 10; i++) await touch('touchMove', [{ x: sx + (dxPx * i) / 10, y: sy, id: 2 }]);
    await touch('touchEnd', []);
    const y1 = (await P()).yaw;
    await p.evaluate(() => { window.__PLAYER.P.ads = 0; });
    return { dxPx, ads, dYaw: +(y1 - y0).toFixed(5), radPerPx: +(Math.abs(y1 - y0) / dxPx).toFixed(6), degPerPx: +(Math.abs(y1 - y0) * 180 / Math.PI / dxPx).toFixed(4) };
  };
  result.measures.camTouch = [];
  for (const [dx, ads] of [[100, false], [100, true]]) { const r = await camTest(dx, ads); result.measures.camTouch.push(r); log('cam ' + JSON.stringify(r)); }
  // الماوس (ديسكتوب) — مش مسار الموبايل بس بنسجله
  result.measures.sensSetting = await p.evaluate(() => (window.__SENS || null));

  // ---- ٨. فريمات: الحالات + السرعة على الشاشة ----
  await p.evaluate(() => {
    const d = document.createElement('div'); d.id = 'mm-ov';
    d.style.cssText = 'position:fixed;left:50%;top:1.2vh;transform:translateX(-50%);z-index:99999;background:#000c;color:#fff;' +
      'font:bold 17px/1.25 system-ui,sans-serif;padding:6px 14px;border-radius:9px;direction:ltr;white-space:pre;border:1px solid #ffffff55';
    document.body.appendChild(d);
    const P = window.__PLAYER.P; let px = P.x, pz = P.z, pt = performance.now(), v = 0;
    window.__MMOV = () => v;
    function f() {
      const t = performance.now(); const dt = (t - pt) / 1000; const dd = Math.hypot(P.x - px, P.z - pz);
      if (dt > 0.001) v = v * 0.6 + (dd / dt) * 0.4;
      px = P.x; pz = P.z; pt = t;
      const st = P.dead ? 'dead' : P.prone ? 'prone' : P.crouch ? 'crouch' : P.ads ? 'ads' : 'stand';
      const mode = (window.__MODE_TAG || '');
      d.textContent = mode + st + '   ' + v.toFixed(2) + ' m/s';
      requestAnimationFrame(f);
    }
    requestAnimationFrame(f);
  });
  const shot = async (name, state) => {
    await p.evaluate((s) => { window.__MODE_TAG = s; }, state.label + ': ');
    await new Promise(r => setTimeout(r, 900));
    const v = await p.evaluate(() => +window.__MMOV().toFixed(2));
    const f = `${OUT}/move-${TAG}-${name}.png`;
    await p.screenshot({ path: f });
    result.frames.push({ name, label: state.label, vNow: v, file: f });
    log('frame ' + name + ' v=' + v);
  };
  const st = () => p.evaluate(() => { const P = window.__PLAYER.P; return { crouch: P.crouch, prone: P.prone, ads: P.ads }; });
  const setSt = (s) => p.evaluate((s) => { const P = window.__PLAYER.P; if (P.prone !== s.prone) window.__PLAYER.toggleProne(); if (P.crouch !== s.crouch) window.__PLAYER.toggleCrouch(); P.ads = s.ads ? 1 : 0; }, s);

  // جري
  await reset(); await setSt({ crouch: 0, prone: 0, ads: 0 });
  await setKeys({ KeyW: 1 }); await shot('run', { label: 'run' }); await setKeys({});
  // قعود
  await setSt({ crouch: 1, prone: 0, ads: 0 });
  await setKeys({ KeyW: 1 }); await shot('crouch', { label: 'crouch' }); await setKeys({});
  // انبطاح
  await setSt({ crouch: 1, prone: 1, ads: 0 });
  await setKeys({ KeyW: 1 }); await shot('prone', { label: 'prone' }); await setKeys({});
  // تصويب واقف
  await setSt({ crouch: 0, prone: 0, ads: 1 });
  await shot('ads', { label: 'ads' }); await p.evaluate(() => { window.__PLAYER.P.ads = 0; });

  // ---- ٩. فيديو قصير (سكرين كاست) ----
  if (WANT_VIDEO) {
    const frames = [];
    cdp.on('Page.screencastFrame', async (ev) => { frames.push(ev.data); try { await cdp.send('Page.screencastFrameAck', { sessionId: ev.sessionId }); } catch (e) {} });
    await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 82, maxWidth: 915, maxHeight: 412, everyNthFrame: 1 });
    await reset(); await setSt({ crouch: 0, prone: 0, ads: 0 });
    await p.evaluate(() => { window.__MODE_TAG = 'run: '; });
    await setKeys({ KeyW: 1 });
    await new Promise(r => setTimeout(r, 1600));
    await p.evaluate(() => { window.__MODE_TAG = 'crouch: '; }); await setSt({ crouch: 1, prone: 0, ads: 0 });
    await new Promise(r => setTimeout(r, 1400));
    await p.evaluate(() => { window.__MODE_TAG = 'prone: '; }); await setSt({ crouch: 1, prone: 1, ads: 0 });
    await new Promise(r => setTimeout(r, 1400));
    await setKeys({});
    await cdp.send('Page.stopScreencast');
    const dir = `/tmp/mm-${TAG}`;
    fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
    frames.forEach((d, i) => fs.writeFileSync(`${dir}/f${String(i).padStart(4, '0')}.jpg`, Buffer.from(d, 'base64')));
    result.videoFrames = frames.length; result.videoDir = dir;
    log('video frames ' + frames.length);
  }

  result.final = await P();
} catch (e) {
  result.fatal = String(e).slice(0, 400);
  log('FAIL ' + result.fatal);
} finally {
  fs.writeFileSync(`${OUT}/move-${TAG}.json`, JSON.stringify(result, null, 1));
  await b.close(); srv.close();
}
log('done');

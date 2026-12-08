// probe-epoch.mjs — هل رقم الخريطة بيوصل لـperf على الصفحة الحقيقية؟
import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const LOG = '/tmp/stairs.log'; const t0 = Date.now();
const log = (m) => { const s = ((Date.now() - t0) / 1000).toFixed(1) + 's ' + m + '\n'; fs.appendFileSync(LOG, s); console.log(s.trim()); };
fs.writeFileSync(LOG, '');
const PORT = 9300 + Math.floor(Math.random() * 60), root = path.resolve('www');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.glb': 'model/gltf-binary', '.woff2': 'font/woff2', '.ogg': 'audio/ogg', '.wasm': 'application/wasm' };
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') u = '/index.html';
  fs.readFile(path.join(root, u), (e, d) => { if (e) { r.writeHead(404); r.end('x'); return; } r.writeHead(200, { 'content-type': types[path.extname(u)] || 'application/octet-stream' }); r.end(d); }); });
await new Promise(res => srv.listen(PORT, res));
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 150000,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=320,180'] });
try {
  const p = await b.newPage();
  await p.setViewport({ width: 320, height: 180, hasTouch: true, isMobile: true });
  await p.evaluateOnNewDocument(() => { try { localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ done: true, step: 99 })); localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done: true, at: 99 })); localStorage.setItem('maydan_view', 'fps'); } catch (e) {} });
  await p.goto(`http://127.0.0.1:${PORT}/index.html`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await p.waitForFunction('window.__START_MATCH', { timeout: 90000, polling: 300 });
  log('booted');
  const clicked = await p.evaluate(() => {
    const els = [...document.querySelectorAll('button,div,span,a')];
    const b = els.find(e => e.textContent && e.textContent.trim() === 'العب' && e.offsetParent !== null);
    if (b) { b.click(); return (b.id || b.className || 'anon').slice(0, 40); }
    return null;
  });
  log('click العب -> ' + clicked);
  if (!clicked) { await p.evaluate(async () => { try { await window.__T.loadMap('map_classic_falcon'); } catch (e) {} }); log('fallback loadMap'); }
  await new Promise(r => setTimeout(r, 12000));
  const out = await p.evaluate(() => {
    const v = window.__MAP_VARIANT || null;
    const boxes = (window.__DBG && window.__DBG.boxes) || [];
    // درجات السلم الداخلي: عرض 2.4 وسطح مشي
    const steps = boxes.filter(b => b && Math.abs((b.w || 0) - 2.4) < 0.06 && (b.walk || 0) > 0);
    const groups = {};
    for (const s of steps) { const k = Math.round(s.x * 2) / 2; (groups[k] = groups[k] || []).push(s); }
    const report = [];
    for (const k of Object.keys(groups)) {
      const g = groups[k].sort((a, b) => b.z - a.z);
      const tops = g.map(s => +(+s.walk).toFixed(4));
      const risers = [];
      for (let i = 1; i < tops.length; i++) risers.push(+(tops[i] - tops[i - 1]).toFixed(4));
      report.push({ x: +k, n: g.length, top: tops[tops.length - 1], lastZ: +(+g[g.length - 1].z).toFixed(2),
        riseMin: risers.length ? Math.min(...risers) : null, riseMax: risers.length ? Math.max(...risers) : null });
    }
    return { variant: v, totalSteps: steps.length, stairs: report, inter: (window.__INTER ? window.__INTER.info() : null) };
  });
  log('OUT ' + JSON.stringify(out));
} catch (e) { log('FAIL ' + String(e).slice(0, 240)); } finally { await b.close(); srv.close(); }

// probe-epoch.mjs — هل رقم الخريطة بيوصل لـperf على الصفحة الحقيقية؟
import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const LOG = '/tmp/perfreset.log'; const t0 = Date.now();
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
  await p.waitForFunction('!!(window.__PERF && window.__PERF.info && window.__PERF.info())', { timeout: 90000, polling: 300 });
  // دالة عدّ: كام mesh مخفي في المشهد، وكام منهم متتبَّع في S.hidden (عن طريق info)
  const snap = () => p.evaluate(() => {
    const sc = window.__DBG.scene, info = window.__PERF.info();
    let inv = 0, roots = 0;
    sc.traverse(o => { if (o.isMesh && o.visible === false) inv++; });
    roots = sc.children.filter(o => o.name === 'perf_root').length;
    return { info, invInvisibleMeshes: inv, roots };
  });
  // نستنى لحد ما الدفعات تخفي حاجة فعلاً (العدّاد بيزيد مع الفريمات)
  await p.waitForFunction('(window.__PERF.info().meshesHidden||0) > 0', { timeout: 90000, polling: 500 }).catch(() => {});
  const A = await snap(); log('A ' + JSON.stringify(A));
  await p.evaluate(async () => { try { await window.__T.loadMap('map_classic_falcon'); } catch (e) {} });
  log('loadMap returned');
  await new Promise(r => setTimeout(r, 3000));
  const B = await snap(); log('B ' + JSON.stringify(B));
  await new Promise(r => setTimeout(r, 4000));
  const C = await snap(); log('C ' + JSON.stringify(C));
} catch (e) { log('FAIL ' + String(e).slice(0, 240)); } finally { await b.close(); srv.close(); }

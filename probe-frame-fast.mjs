// probe-frame-fast.mjs <out.jpg> [variant]
// Reduced-load frame: no harness globals needed (__REN/__WS/__CAMOBJ are gone from src).
// Serves www/, boots the real page, starts the town, then screenshots the live canvas.
// Progress is appended to /tmp/frame-fast.log so a timeout still shows how far it got.
import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';

const OUT = process.argv[2] || '/downloads/frame-fast.jpg';
const VARIANT = +(process.argv[3] || 4);
const LOG = '/tmp/frame-fast.log';
const t0 = Date.now();
const log = (m) => { const s = ((Date.now() - t0) / 1000).toFixed(1) + 's ' + m + '\n'; fs.appendFileSync(LOG, s); console.log(s.trim()); };
fs.writeFileSync(LOG, '');

const PORT = 9300 + Math.floor(Math.random() * 60), root = path.resolve('www');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.glb': 'model/gltf-binary', '.woff2': 'font/woff2', '.ogg': 'audio/ogg', '.wasm': 'application/wasm' };
let miss = 0;
const srv = http.createServer((q, r) => {
  let u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') u = '/index.html';
  fs.readFile(path.join(root, u), (e, d) => { if (e) { miss++; r.writeHead(404); r.end('x'); return; } r.writeHead(200, { 'content-type': types[path.extname(u)] || 'application/octet-stream' }); r.end(d); });
});
await new Promise(res => srv.listen(PORT, res));
log('server up on ' + PORT);

const b = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 150000,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=800,450'],
});
try {
  const p = await b.newPage();
  await p.setViewport({ width: 800, height: 450, hasTouch: true, isMobile: true });
  await p.evaluateOnNewDocument(() => { try {
    localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ done: true, step: 99 }));
    localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done: true, at: 99 }));
    localStorage.setItem('maydan_view', 'fps');
  } catch (e) {} });
  await p.goto(`http://127.0.0.1:${PORT}/index.html`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  log('domcontentloaded');
  await p.waitForFunction('window.__START_MATCH', { timeout: 60000, polling: 300 });
  log('__START_MATCH present');
  await p.evaluate(async (V) => { try { window.__GFXSET && window.__GFXSET('high'); } catch (e) {}
    try { await window.__START_MATCH('map_classic_falcon', { players: 1, bots: 0, variant: V }); } catch (e) {} }, VARIANT);
  log('startMatch returned');
  await new Promise(r => setTimeout(r, 12000));
  const info = await p.evaluate(() => {
    const mi = window.__MAPINFO ? window.__MAPINFO() : null;
    const cv = document.querySelector('canvas');
    return { mi, canvas: cv ? [cv.width, cv.height] : null, bots: window.__BOTS ? window.__BOTS.length : null };
  });
  log('settled: ' + JSON.stringify(info));
  await p.screenshot({ path: OUT, type: 'jpeg', quality: 88 });
  log('wrote ' + OUT + ' 404s=' + miss);
} catch (e) {
  log('FAIL ' + String(e).slice(0, 300) + ' 404s=' + miss);
} finally { await b.close(); srv.close(); }

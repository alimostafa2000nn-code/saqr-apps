// probe-perfbuild.mjs — does perf.build run before or after the match rebuild?
// Boots the real page, lets the menu map build, dumps perf state, then starts the
// town and dumps again. No camera work, no harness globals.
import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';

const LOG = '/tmp/perfbuild.log';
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
log('server up ' + PORT);

const DUMP = () => {
  const out = { perf: null, roots: [], wm: null, scale: null, scenekids: null, spawn: null };
  try { out.perf = window.__PERF && window.__PERF.info ? window.__PERF.info() : null; } catch (e) { out.perf = 'ERR ' + e.message; }
  const sc = window.__DBG && window.__DBG.scene;
  if (sc) {
    out.scenekids = sc.children.length;
    for (const c of sc.children) {
      if (!c || c.name !== 'perf_root') continue;
      const rec = { kids: c.children.length, visible: c.visible, inst: [] };
      for (const im of c.children) {
        const e = { n: im.name, count: im.count, cap: im.instanceMatrix ? im.instanceMatrix.count : null, tris: im.geometry ? (im.geometry.index ? im.geometry.index.count / 3 : 0) : null, pos: null };
        try {
          const m = new (window.__THREE_M4 || Object)(); // unused fallback
        } catch (e) { }
        try {
          const a = im.instanceMatrix.array; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9, y0 = 1e9, y1 = -1e9;
          for (let i = 0; i < im.count; i++) {
            const b = i * 16; const x = a[b + 12], y = a[b + 13], z = a[b + 14];
            if (x < x0) x0 = x; if (x > x1) x1 = x; if (z < z0) z0 = z; if (z > z1) z1 = z; if (y < y0) y0 = y; if (y > y1) y1 = y;
          }
          e.pos = [x0, x1, y0, y1, z0, z1].map(v => +v.toFixed(1));
        } catch (err) { e.pos = 'ERR'; }
        rec.inst.push(e);
      }
      out.roots.push(rec);
    }
  }
  try { out.wm = window.__DBG && window.__DBG.worldMeshes ? window.__DBG.worldMeshes.length : null; } catch (e) { }
  try { out.scale = window.__T && window.__T.mapScale ? window.__T.mapScale() : null; } catch (e) { }
  try { out.spawn = window.__DBG ? [+window.__DBG.P.x.toFixed(1), +window.__DBG.P.z.toFixed(1)] : null; } catch (e) { }
  return out;
};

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
  await p.waitForFunction('window.__START_MATCH', { timeout: 90000, polling: 300 });
  log('__START_MATCH present');
  // wait until perf has built (menu map) — info is null until build() runs
  await p.waitForFunction('!!(window.__PERF && window.__PERF.info && window.__PERF.info())', { timeout: 90000, polling: 400 });
  const A = await p.evaluate(DUMP);
  log('PHASE A (menu map, before match) ' + JSON.stringify(A));
  await p.evaluate(async () => { try { window.__GFXSET && window.__GFXSET('high'); } catch (e) {}
    try { await window.__START_MATCH('map_classic_falcon', { players: 1, bots: 0 }); } catch (e) {} });
  log('startMatch returned');
  await new Promise(r => setTimeout(r, 2500));
  const B = await p.evaluate(DUMP);
  log('PHASE B (town, 2.5s after start) ' + JSON.stringify(B));
  await p.screenshot({ path: '/downloads/perfbuild-spawn.jpg', type: 'jpeg', quality: 88 });
  log('shot written 404s=' + miss);
} catch (e) {
  log('FAIL ' + String(e).slice(0, 300) + ' 404s=' + miss);
} finally { await b.close(); srv.close(); }

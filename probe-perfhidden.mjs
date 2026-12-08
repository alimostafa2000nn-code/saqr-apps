// probe-perfhidden.mjs — which worldMeshes did perf.build hide on the menu map?
import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';

const LOG = '/tmp/perfhidden.log';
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
  const wm = (window.__DBG && window.__DBG.worldMeshes) || [];
  const hid = [];
  for (let i = 0; i < wm.length; i++) {
    const m = wm[i]; if (!m || m.visible !== false) continue;
    const g = m.geometry, P = g && g.parameters;
    hid.push({
      i, type: m.type, name: m.name || '', kind: (m.userData && m.userData.kind) || '',
      geo: P ? [P.width, P.height, P.depth].map(v => v == null ? '-' : +(+v).toFixed(2)) : (g ? g.type : '?'),
      mat: m.material ? (m.material.type + '#' + (m.material.color ? m.material.color.getHexString() : '?')) : '-',
      p: m.position ? [+m.position.x.toFixed(1), +m.position.y.toFixed(1), +m.position.z.toFixed(1)] : null,
      parent: (m.parent && m.parent.name) || ''
    });
  }
  return { wm: wm.length, hidden: hid.length, perf: window.__PERF && window.__PERF.info ? window.__PERF.info() : null, hid };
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
  await p.waitForFunction('window.__START_MATCH', { timeout: 90000, polling: 300 });
  await p.waitForFunction('!!(window.__PERF && window.__PERF.info && window.__PERF.info())', { timeout: 90000, polling: 400 });
  const A = await p.evaluate(DUMP);
  log('perf ' + JSON.stringify(A.perf) + ' wm=' + A.wm + ' hidden=' + A.hidden);
  // group by geo+mat to keep the line short
  const g = new Map();
  for (const h of A.hid) { const k = JSON.stringify(h.geo) + ' ' + h.mat + ' ' + h.type + ' ' + h.kind + ' parent=' + h.parent; g.set(k, (g.get(k) || 0) + 1); }
  log('GROUPS ' + JSON.stringify([...g.entries()].map(([k, v]) => v + 'x ' + k)));
  log('SAMPLE ' + JSON.stringify(A.hid.slice(0, 12)));
} catch (e) {
  log('FAIL ' + String(e).slice(0, 300) + ' 404s=' + miss);
} finally { await b.close(); srv.close(); }

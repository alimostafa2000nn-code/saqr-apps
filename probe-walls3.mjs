// probe-roof5 — هل رقم الخريطة بيوصل لـperf على الصفحة الحقيقية؟
import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const LOG = '/tmp/matown.log'; const t0 = Date.now();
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
  const logs = [];
  p.on('console', m => { try { const t = m.text(); if (/PBR|dressed|dress/i.test(t)) logs.push(t.slice(0, 90)); } catch (e) {} });
  await p.setViewport({ width: 320, height: 180, hasTouch: true, isMobile: true });
  await p.evaluateOnNewDocument(() => { try { localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ done: true, step: 99 })); localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done: true, at: 99 })); localStorage.setItem('maydan_view', 'fps'); } catch (e) {} });
  await p.goto(`http://127.0.0.1:${PORT}/index.html`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await p.waitForFunction('window.__START_MATCH', { timeout: 90000, polling: 300 });
  await p.waitForFunction('!!(window.__DBG && window.__DBG.scene)', { timeout: 60000, polling: 300 });
  await new Promise(r => setTimeout(r, 4000));
  log('boot logs ' + JSON.stringify(logs.slice(-4)));
  const lmap = await p.evaluate(async () => {
    try {
      const r = await fetch('assets/maps/map_classic_falcon.json'); const j = await r.json();
      const res = await window.__T.loadMap(j);
      return { ok: true, id: j.id || j.map_id || null, buildings: (j.buildings || []).length, res: typeof res };
    } catch (e) { return { ok: false, err: String(e).slice(0, 120) }; }
  });
  log('loadMap ' + JSON.stringify(lmap));
  await new Promise(r => setTimeout(r, 14000));
  const snap = async () => {
    try { await p.waitForFunction("window.__WORLDART && window.__WORLDART.stats().built === true", { timeout: 20000, polling: 200 }); } catch (e) { log('built timeout'); }
    return p.evaluate(() => {
      const sc = window.__DBG && window.__DBG.scene; if (!sc) return { err: 'no scene' };
      let m = null, W = null;
      sc.traverse(o => { if (o.isMesh && o.name === 'in_roof') m = o; if (o.isMesh && o.name === 'in_wall') W = o; });
      if (!m) return { err: 'no in_roof' };
      const mm = Array.isArray(m.material) ? m.material[0] : m.material;
      const A = m.instanceMatrix.array, WA = W ? W.instanceMatrix.array : null;
      const wp = [];
      if (WA) for (let i = 0; i < W.count; i++) wp.push({ x: WA[i * 16 + 12], y: WA[i * 16 + 13], z: WA[i * 16 + 14], sy: WA[i * 16 + 5], sx: WA[i * 16] });
      const roofs = [];
      for (let i = 0; i < A.length / 16; i++) { const sy = A[i * 16 + 5], ty = A[i * 16 + 13];
        if (Math.abs(sy - 0.3) < 0.011 && ty > 2) roofs.push({ x: A[i * 16 + 12], y: ty, z: A[i * 16 + 14] }); }
      const tp = window.__INTER.townParts() || [];
      const rows = tp.map(h => {
        const ps = h.parts || []; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
        for (const p of ps) { if (p.x < x0) x0 = p.x; if (p.x > x1) x1 = p.x; if (p.z < z0) z0 = p.z; if (p.z > z1) z1 = p.z; }
        const inb = (p) => p.x >= x0 - 0.6 && p.x <= x1 + 0.6 && p.z >= z0 - 0.6 && p.z <= z1 + 0.6;
        const ws = wp.filter(inb), rs = roofs.filter(inb);
        const wTop = ws.length ? Math.max.apply(null, ws.map(p => p.y + p.sy / 2)) : null;
        const rBot = rs.length ? Math.min.apply(null, rs.map(p => p.y - 0.15)) : null;
        return { hh: h.spot.h, wTop: wTop === null ? null : +wTop.toFixed(2), rBot: rBot === null ? null : +rBot.toFixed(2),
          gap: (wTop !== null && rBot !== null) ? +(rBot - wTop).toFixed(2) : null, wallN: ws.length };
      });
      const gaps = rows.map(r => r.gap).filter(v => v !== null);
      return { map: window.__WORLDART.stats().map, built: window.__WORLDART.stats().built,
        mapinfo: window.__MAPINFO ? window.__MAPINFO() : null,
        houses: rows.length,
        wallTopNearH: rows.filter(r => r.wTop !== null && Math.abs(r.wTop - r.hh) < 0.1).length,
        gapMin: gaps.length ? +Math.min.apply(null, gaps).toFixed(2) : null,
        gapMax: gaps.length ? +Math.max.apply(null, gaps).toFixed(2) : null,
        sample: rows.slice(0, 6),
        worst: rows.slice().sort((a, b) => (b.gap || 0) - (a.gap || 0)).slice(0, 4) };
    });
  };
  const first = await snap();
  log('ROOF5 ' + JSON.stringify(first));
} catch (e) { log('FAIL ' + String(e).slice(0, 200)); } finally { await b.close(); srv.close(); }

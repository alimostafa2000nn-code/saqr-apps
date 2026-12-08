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
  await p.evaluate(async () => { try { await window.__T.loadMap('map_classic_falcon'); } catch (e) {} });
  log('loadMap done');
  await new Promise(r => setTimeout(r, 7000));
  const snap = async () => {
    try { await p.waitForFunction("window.__WORLDART && window.__WORLDART.stats().built === true", { timeout: 20000, polling: 200 }); } catch (e) { log('built timeout'); }
    return p.evaluate(() => {
      const sc = window.__DBG && window.__DBG.scene; if (!sc) return { err: 'no scene' };
      let m = null, W = null;
      sc.traverse(o => { if (o.isMesh && o.name === 'in_roof') m = o; if (o.isMesh && o.name === 'in_wall') W = o; });
      if (!m) return { err: 'no in_roof' };
      const mm = Array.isArray(m.material) ? m.material[0] : m.material;
      const enc = (v) => { const x = v <= 0 ? 0 : (v >= 1 ? 1 : v); return Math.round(255 * Math.pow(x, 1 / 2.2)); };
      let lo = 1e9, hi = -1e9, sum = 0, n = 0;
      if (m.instanceColor) { const a = m.instanceColor.array;
        for (let i = 0; i < m.count; i++) { const r = a[i * 3], g = a[i * 3 + 1], b = a[i * 3 + 2];
          const L = 0.2126 * enc(r) + 0.7152 * enc(g) + 0.0722 * enc(b);
          if (L < lo) lo = L; if (L > hi) hi = L; sum += L; n++; } }
      const tp = window.__INTER.townParts() || [];
      const pts = (mesh) => { const a = mesh.instanceMatrix.array, out = []; for (let i = 0; i < mesh.count; i++) out.push([a[i * 16 + 12], a[i * 16 + 13], a[i * 16 + 14]]); return out; };
      const rp = pts(m), wp = W ? pts(W) : [];
      const rows = tp.map(h => {
        const ps = h.parts || []; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
        for (const p of ps) { if (p.x < x0) x0 = p.x; if (p.x > x1) x1 = p.x; if (p.z < z0) z0 = p.z; if (p.z > z1) z1 = p.z; }
        const inside = (p) => p[0] >= x0 - 0.6 && p[0] <= x1 + 0.6 && p[2] >= z0 - 0.6 && p[2] <= z1 + 0.6;
        const r = rp.filter(inside), w = wp.filter(inside);
        const roofTop = r.length ? Math.max.apply(null, r.map(p => p[1])) : null;
        const wallTop = w.length ? Math.max.apply(null, w.map(p => p[1])) : null;
        return { hh: h.spot.h, roofTop: roofTop === null ? null : +roofTop.toFixed(2), wallTop: wallTop === null ? null : +wallTop.toFixed(2),
          gap: (roofTop !== null && wallTop !== null) ? +(roofTop - wallTop).toFixed(2) : null, roofN: r.length, wallN: w.length };
      });
      return { map: window.__WORLDART.stats().map, built: window.__WORLDART.stats().built,
        mapinfo: window.__MAPINFO ? window.__MAPINFO() : null,
        count: m.count, matType: mm.type, hasMap: !!mm.map, vertexColors: !!mm.vertexColors,
        kind: m.userData.kind === undefined ? 'undefined' : m.userData.kind, kindOwned: !!m.userData.kindOwned,
        lum: n ? { lo: +lo.toFixed(1), hi: +hi.toFixed(1), mean: +(sum / n).toFixed(1), n: n } : null,
        houses: rows.length, noRoof: rows.filter(r => r.roofN === 0).length,
        badTop: rows.filter(r => r.roofTop === null || Math.abs(r.roofTop - (r.hh - 0.15)) > 0.05).length,
        gaps: rows.slice(0, 8).map(r => r.gap) };
    });
  };
  const first = await snap();
  log('ROOF5 ' + JSON.stringify(first));
} catch (e) { log('FAIL ' + String(e).slice(0, 200)); } finally { await b.close(); srv.close(); }

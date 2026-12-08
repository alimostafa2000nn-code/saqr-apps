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
      const a = m.instanceMatrix.array, ca = m.instanceColor ? m.instanceColor.array : null;
      const roofs = [];
      for (let i = 0; i < m.count; i++) {
        const sy = a[i * 16 + 5], ty = a[i * 16 + 13];
        if (Math.abs(sy - 0.3) < 0.011 && ty > 2) roofs.push({ i: i, x: a[i * 16 + 12], y: ty, z: a[i * 16 + 14] });
      }
      let lo = 1e9, hi = -1e9, sum = 0;
      for (const r of roofs) { if (!ca) break; const L = 0.2126 * enc(ca[r.i * 3]) + 0.7152 * enc(ca[r.i * 3 + 1]) + 0.0722 * enc(ca[r.i * 3 + 2]);
        if (L < lo) lo = L; if (L > hi) hi = L; sum += L; }
      const tp = window.__INTER.townParts() || [];
      const rows = tp.map(h => {
        const ps = h.parts || []; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
        for (const p of ps) { if (p.x < x0) x0 = p.x; if (p.x > x1) x1 = p.x; if (p.z < z0) z0 = p.z; if (p.z > z1) z1 = p.z; }
        const inb = roofs.filter(r => r.x >= x0 - 0.6 && r.x <= x1 + 0.6 && r.z >= z0 - 0.6 && r.z <= z1 + 0.6);
        const top = inb.length ? Math.max.apply(null, inb.map(r => r.y)) : null;
        return { hh: h.spot.h, top: top === null ? null : +top.toFixed(2), n: inb.length };
      });
      return { map: window.__WORLDART.stats().map, built: window.__WORLDART.stats().built,
        mapinfo: window.__MAPINFO ? window.__MAPINFO() : null,
        matType: mm.type, hasMap: !!mm.map, vertexColors: !!mm.vertexColors, kind: m.userData.kind,
        roofPieces: roofs.length,
        lum: roofs.length && ca ? { lo: +lo.toFixed(1), hi: +hi.toFixed(1), mean: +(sum / roofs.length).toFixed(1) } : null,
        houses: rows.length, noRoof: rows.filter(r => r.n === 0).length,
        badTop: rows.filter(r => r.top === null || Math.abs(r.top - (r.hh - 0.15)) > 0.05).length,
        tops: rows.slice(0, 5).map(r => [r.hh, r.top, r.n]) };
    });
  };
  const first = await snap();
  log('ROOF5 ' + JSON.stringify(first));
} catch (e) { log('FAIL ' + String(e).slice(0, 200)); } finally { await b.close(); srv.close(); }

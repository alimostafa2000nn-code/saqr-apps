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
      let W = null, R = null;
      sc.traverse(o => { if (o.isMesh && o.name === 'in_wall') W = o; if (o.isMesh && o.name === 'in_roof') R = o; });
      if (!W || !R) return { err: 'missing mesh', W: !!W, R: !!R };
      const pts = (m) => { const a = m.instanceMatrix.array, n = m.count, out = []; for (let i = 0; i < n; i++) out.push([a[i * 16 + 12], a[i * 16 + 13], a[i * 16 + 14], a[i * 16 + 5]]); return out; };
      const wp = pts(W), rp = pts(R);
      const houses = (window.__INTER.townParts() || []).map(h => {
        const ps = h.parts || []; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
        for (const p of ps) { if (p.x < x0) x0 = p.x; if (p.x > x1) x1 = p.x; if (p.z < z0) z0 = p.z; if (p.z > z1) z1 = p.z; }
        return { x: +h.spot.x.toFixed(1), z: +h.spot.z.toFixed(1), hh: h.spot.h, bb: [x0, x1, z0, z1] };
      });
      const inBox = (p, bb) => p[0] >= bb[0] - 0.6 && p[0] <= bb[1] + 0.6 && p[2] >= bb[2] - 0.6 && p[2] <= bb[3] + 0.6;
      const rng = (a) => a.length ? [+Math.min.apply(null, a.map(p => p[1])).toFixed(2), +Math.max.apply(null, a.map(p => p[1])).toFixed(2)] : null;
      const mean = (a, k) => a.length ? +(a.reduce((s, p) => s + p[k], 0) / a.length).toFixed(2) : null;
      const rows = houses.map(h => {
        const w = wp.filter(p => inBox(p, h.bb)), r = rp.filter(p => inBox(p, h.bb));
        return { x: h.x, z: h.z, hh: h.hh, wallN: w.length, roofN: r.length, wallY: rng(w), roofY: rng(r),
          dC: [mean(w, 0) !== null && mean(r, 0) !== null ? +(mean(r, 0) - mean(w, 0)).toFixed(2) : null,
               mean(w, 2) !== null && mean(r, 2) !== null ? +(mean(r, 2) - mean(w, 2)).toFixed(2) : null] };
      });
      const bad = rows.filter(r => r.wallN === 0 || r.roofN === 0 || Math.abs(r.dC[0] || 0) > 0.6 || Math.abs(r.dC[1] || 0) > 0.6);
      const orphans = rp.filter(p => !houses.some(h => inBox(p, h.bb)));
      const box = (a) => a.length ? { x: [+Math.min.apply(null, a.map(p => p[0])).toFixed(1), +Math.max.apply(null, a.map(p => p[0])).toFixed(1)],
        y: [+Math.min.apply(null, a.map(p => p[1])).toFixed(1), +Math.max.apply(null, a.map(p => p[1])).toFixed(1)],
        z: [+Math.min.apply(null, a.map(p => p[2])).toFixed(1), +Math.max.apply(null, p => p[2])].slice(0, 1).concat([+Math.max.apply(null, a.map(p => p[2])).toFixed(1)]) } : null;
      return { map: window.__WORLDART.stats().map, built: window.__WORLDART.stats().built,
        wallN: wp.length, roofN: rp.length, houses: rows.length, badN: bad.length,
        bad: bad.slice(0, 8), good: rows.slice(0, 3),
        orphanN: orphans.length, orphanBox: box(orphans), orphanSample: orphans.slice(0, 6).map(p => p.slice(0, 3).map(v => +v.toFixed(1))) };
    });
  };
  const first = await snap();
  log('ROOF5 ' + JSON.stringify(first));
} catch (e) { log('FAIL ' + String(e).slice(0, 200)); } finally { await b.close(); srv.close(); }

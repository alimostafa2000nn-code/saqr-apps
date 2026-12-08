// probe-epoch.mjs — هل رقم الخريطة بيوصل لـperf على الصفحة الحقيقية؟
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
    try { await p.waitForFunction("window.__WORLDART && window.__WORLDART.stats().built === true", { timeout: 15000, polling: 200 }); } catch (e) { log('built wait timeout'); }
    return p.evaluate(() => {
      const P = window.__PLAYER && window.__PLAYER.P;
      const boxes = window.__BOXES || [];
      const RAY = 12;
      const hit = (x, z, y, dx, dz) => {
        let best = RAY;
        for (const b of boxes) {
          if ((b.h || 0) < y) continue;
          const r = -(b.r || 0), c = Math.cos(r), sn = Math.sin(r);
          const ox = x - b.x, oz = z - b.z;
          const lx = ox * c - oz * sn, lz = ox * sn + oz * c;
          const ldx = dx * c - dz * sn, ldz = dx * sn + dz * c;
          const hw = (b.w || 0) / 2, hd = (b.d || 0) / 2;
          let t0 = 0, t1 = best, ok = true;
          for (const sl of [[lx, ldx, hw], [lz, ldz, hd]]) {
            const o = sl[0], dd = sl[1], hh = sl[2];
            if (Math.abs(dd) < 1e-6) { if (o < -hh || o > hh) { ok = false; break; } continue; }
            let a = (-hh - o) / dd, bb = (hh - o) / dd;
            if (a > bb) { const t = a; a = bb; bb = t; }
            if (a > t0) t0 = a;
            if (bb < t1) t1 = bb;
            if (t0 > t1) { ok = false; break; }
          }
          if (ok && t0 < best) best = t0;
        }
        return best < RAY ? best : null;
      };
      const rays = (x, z, y) => { const out = []; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; const h = hit(x, z, y, Math.cos(a), Math.sin(a)); out.push(h === null ? null : +h.toFixed(2)); } return out; };
      const px = P ? P.x : null, pz = P ? P.z : null;
      const firstHit = (x, z, y, dx, dz) => {
        let best = RAY, bk = null, bd = null;
        for (const b of boxes) {
          if ((b.h || 0) < y) continue;
          const r = -(b.r || 0), c = Math.cos(r), sn = Math.sin(r);
          const ox = x - b.x, oz = z - b.z;
          const lx = ox * c - oz * sn, lz = ox * sn + oz * c;
          const ldx = dx * c - dz * sn, ldz = dx * sn + dz * c;
          const hw = (b.w || 0) / 2, hd = (b.d || 0) / 2;
          let t0 = 0, t1 = best, ok = true;
          for (const sl of [[lx, ldx, hw], [lz, ldz, hd]]) {
            const o = sl[0], dd = sl[1], hh = sl[2];
            if (Math.abs(dd) < 1e-6) { if (o < -hh || o > hh) { ok = false; break; } continue; }
            let a = (-hh - o) / dd, bb = (hh - o) / dd;
            if (a > bb) { const t = a; a = bb; bb = t; }
            if (a > t0) t0 = a;
            if (bb < t1) t1 = bb;
            if (t0 > t1) { ok = false; break; }
          }
          if (ok && t0 < best) { best = t0; bk = b.k || null; bd = b; }
        }
        return best < RAY ? { d: +best.toFixed(2), k: bk, w: bd ? +(bd.w || 0).toFixed(1) : null, h: bd ? +(bd.h || 0).toFixed(1) : null } : null;
      };
      const dirs = [];
      if (P) for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; dirs.push(firstHit(px, pz, 0.6, Math.cos(a), Math.sin(a))); }
      const grab = (nm) => {
        let mesh = null;
        sc.traverse(o => { if (o.isMesh && o.name === nm) mesh = o; });
        if (!mesh) return null;
        const a = mesh.instanceMatrix.array, n = mesh.count;
        let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, z0 = 1e9, z1 = -1e9;
        for (let i = 0; i < n; i++) {
          const px = a[i * 16 + 12], py = a[i * 16 + 13], pz = a[i * 16 + 14];
          if (px < x0) x0 = px; if (px > x1) x1 = px;
          if (py < y0) y0 = py; if (py > y1) y1 = py;
          if (pz < z0) z0 = pz; if (pz > z1) z1 = pz;
        }
        const m0 = Array.prototype.slice.call(a, 0, 16).map(v => +v.toFixed(2));
        const m1 = n > 1 ? Array.prototype.slice.call(a, 16, 32).map(v => +v.toFixed(2)) : null;
        const mm = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
        return { name: mesh.name, count: n, visible: mesh.visible, parent: mesh.parent ? mesh.parent.name : null,
          box: { x: [+x0.toFixed(1), +x1.toFixed(1)], y: [+y0.toFixed(1), +y1.toFixed(1)], z: [+z0.toFixed(1), +z1.toFixed(1)] },
          m0: m0, m1: m1, side: mm ? mm.side : null, transparent: mm ? !!mm.transparent : null,
          depthWrite: mm ? mm.depthWrite : null };
      };
      return { mapinfo: window.__MAPINFO ? window.__MAPINFO() : null,
        player: P ? { x: +px.toFixed(2), z: +pz.toFixed(2) } : null,
        roof: grab('in_roof'), wall: grab('in_wall'), slab: grab('in_slab'),
        spawnSnap: window.__SPAWN_SNAP || null };
    });
  };
  const first = await snap();
  log('LIGHT ' + JSON.stringify(first));
  const out = { first };
  log('OUT ' + JSON.stringify(out));
  log('LOGS ' + JSON.stringify(logs.slice(-8)));
} catch (e) { log('FAIL ' + String(e).slice(0, 240)); } finally { await b.close(); srv.close(); }

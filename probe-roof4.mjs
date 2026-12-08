import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT = 9412, root = path.resolve('www');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.glb': 'model/gltf-binary', '.woff2': 'font/woff2', '.ogg': 'audio/ogg', '.wasm': 'application/wasm' };
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') u = '/index.html'; const f = path.join(root, u);
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end('x'); return; } r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); });
await new Promise(res => srv.listen(PORT, res));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const log = m => process.stdout.write('[roof] ' + m + '\n');
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 200000,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=480,270'] });
try {
  const p = await b.newPage(); await p.setViewport({ width: 480, height: 270, hasTouch: true, isMobile: true });
  p.on('pageerror', e => log('PAGEERR ' + String(e).slice(0, 160)));
  b.on('targetdestroyed', () => log('TARGET DESTROYED'));
  p.on('console', m => { const t = m.text(); if (/\[world\]|pbr|dress/i.test(t)) log('C ' + t.slice(0, 120)); });
  await p.evaluateOnNewDocument(() => { try { localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ done: true, step: 99 })); localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done: true, at: 99 })); localStorage.setItem('maydan_view', 'tps'); } catch (e) { } });
  await p.goto(`http://127.0.0.1:${PORT}/index.html`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await p.waitForFunction('window.__START_MATCH', { timeout: 60000, polling: 300 });
  log('ready');
  await p.evaluate(async () => { try { window.__GFXSET && window.__GFXSET('low'); } catch (e) { } try { await window.__START_MATCH('map_classic_falcon', { bots: 0 }); } catch (e) { try { await window.__START_MATCH(); } catch (e2) { } } });
  log('match');
  try { await p.waitForFunction("window.__WORLDART && window.__WORLDART.stats().built === true", { timeout: 40000, polling: 300 }); } catch (e) { log('built timeout'); }
  await sleep(4000);
  const rep = await p.evaluate(() => {
    const T = window.__INTER, tp = T && T.townParts ? T.townParts() : [];
    const houses = tp.map(h => {
      const ps = h.parts || [];
      const roof = ps.filter(x => x.mat === 'concrete' && Math.abs((x.h || 0) - 0.3) < 0.011);
      const ys = roof.map(x => +(x.y || 0).toFixed(2));
      return { x: +h.spot.x.toFixed(1), z: +h.spot.z.toFixed(1), hh: h.spot.h, parts: ps.length, conc: ps.filter(x => x.mat === 'concrete').length, roof: roof.length, maxY: ys.length ? Math.max.apply(null, ys) : null, y0: ys.length ? Math.min.apply(null, ys) : null };
    });
    const noRoof = houses.filter(h => h.roof === 0).length;
    const off = houses.filter(h => h.roof > 0 && h.maxY !== null && h.hh && Math.abs(h.maxY - (h.hh - 0.15)) > 0.05).length;
    const sc = window.__DBG && window.__DBG.scene;
    let g = null; const out = { preset: null, variant: null, map: null, houses: houses.length, noRoof, offHeight: off, sample: houses.slice(0, 6) };
    try { out.preset = window.__GFX && window.__GFX.preset ? window.__GFX.preset : (window.__PRESET || null); } catch (e) { }
    out.map = window.__MAPINFO ? window.__MAPINFO() : null;
    out.worldart = window.__WORLDART && window.__WORLDART.stats ? window.__WORLDART.stats().map : null;
    if (sc) {
      sc.traverse(o => { if (o.isMesh && o.name === 'in_roof') g = o; });
      if (g) {
        const a = g.instanceMatrix.array, n = g.count, hs = {};
        let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, z0 = 1e9, z1 = -1e9;
        for (let i = 0; i < n; i++) {
          const px = a[i * 16 + 12], py = a[i * 16 + 13], pz = a[i * 16 + 14], sy = a[i * 16 + 5];
          if (px < x0) x0 = px; if (px > x1) x1 = px; if (py < y0) y0 = py; if (py > y1) y1 = py; if (pz < z0) z0 = pz; if (pz > z1) z1 = pz;
          const k = sy.toFixed(2) + '@' + (py < 1 ? 'low' : py < 2 ? '1-2' : py < 4 ? '2-4' : py < 6 ? '4-6' : '6+');
          hs[k] = (hs[k] || 0) + 1;
        }
        out.roofMesh = { count: n, box: { x: [+x0.toFixed(1), +x1.toFixed(1)], y: [+y0.toFixed(1), +y1.toFixed(1)], z: [+z0.toFixed(1), +z1.toFixed(1)] }, hist: hs };
        out.centre = { x: +((x0 + x1) / 2).toFixed(1), z: +((z0 + z1) / 2).toFixed(1) };
      }
    }
    return out;
  });
  log('REP ' + JSON.stringify(rep));
  const c = rep.centre || { x: 0, z: 0 };
  const camr = await p.evaluate((cx, cz) => {
    const sc = window.__DBG && window.__DBG.scene; if (!sc) return 'no-scene';
    let cam = null; sc.traverse(o => { if (o.isCamera) cam = o; });
    if (!cam) return 'no-camera';
    cam.position.set(cx, 46, cz + 0.01); cam.lookAt(cx, 0, cz); cam.updateMatrixWorld(true);
    const Q = cam.quaternion.clone();
    const orig = cam.updateMatrixWorld.bind(cam);
    cam.updateMatrixWorld = (f) => { cam.position.set(cx, 46, cz + 0.01); cam.quaternion.copy(Q); return orig(f); };
    window.__LOCKCAM = cam; return 'moved';
  }, c.x, c.z);
  log('cam ' + camr);
  await sleep(2500);
  fs.writeFileSync('/downloads/roof-frame.png', Buffer.from(await p.screenshot({ type: 'png', encoding: 'base64' }), 'base64'));
  log('shot ok');
} catch (e) { log('FATAL ' + String(e).slice(0, 200)); }
finally { try { await b.close(); } catch (e) { } try { srv.close(); } catch (e) { } }

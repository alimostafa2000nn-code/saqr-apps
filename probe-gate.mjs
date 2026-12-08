// probe-gate — variant 4 من مسار اللعبة بعد ٩٣١: المقياس + ٣٩ هيكل + شيك البلاطة لكل بيت
import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT = 9610 + Math.floor(Math.random() * 30), root = path.resolve('www');
const types = { '.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm' };
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') u = '/index.html';
  fs.readFile(path.join(root, u), (e, d) => { if (e) { r.writeHead(404); r.end('x'); return; } r.writeHead(200, { 'content-type': types[path.extname(u)] || 'application/octet-stream' }); r.end(d); }); });
await new Promise(res => srv.listen(PORT, res));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const log = m => process.stdout.write('[' + new Date().toISOString().slice(11,19) + '] ' + m + '\n');
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 240000,
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=320,180'] });
try {
  const p = await b.newPage();
  await p.setViewport({ width: 320, height: 180, hasTouch: true, isMobile: true });
  await p.evaluateOnNewDocument(() => { try { localStorage.clear();
    localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ done:true, step:99 }));
    localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done:true, at:99 })); } catch(e){} });
  await p.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await p.waitForFunction('window.__START_MATCH', { timeout: 90000, polling: 300 });
  await p.waitForFunction('!!(window.__DBG && window.__DBG.scene)', { timeout: 60000, polling: 300 });
  await sleep(2500);
  await p.evaluate(async () => { await window.__START_MATCH('map_classic_falcon'); });
  await p.waitForFunction('!!window.__MAPLOADED', { timeout: 60000, polling: 100 });
  for (let i = 0; i < 50; i++) { const n = await p.evaluate(() => window.__INTER.townParts().length); if (n > 20) break; await sleep(400); }
  await sleep(8000);
  const r = await p.evaluate(() => {
    const parts = window.__INTER.townParts(), inf = window.__INTER.info();
    const sc = window.__DBG.scene; let R = null, mem = 0, draws = 0, inst = 0;
    sc.traverse(o => { if (o.isInstancedMesh) { inst += o.count; } if (o.isMesh) mem++; if (o.isMesh && o.name === 'in_roof') R = o; });
    const im = R ? R.instanceMatrix.array : []; const roofs = [];
    for (let i = 0; i < (R ? R.count : 0); i++) { const sy = im[i*16+5], wy = im[i*16+13];
      if (Math.abs(sy - 0.3) < 0.011 && wy > 2) roofs.push({ x: im[i*16+12], y: wy, z: im[i*16+14] }); }
    const rows = parts.map(h => { const ps = h.parts || []; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
      for (const q of ps) { if (q.x < x0) x0 = q.x; if (q.x > x1) x1 = q.x; if (q.z < z0) z0 = q.z; if (q.z > z1) z1 = q.z; }
      const inb = roofs.filter(o => o.x >= x0 - 0.6 && o.x <= x1 + 0.6 && o.z >= z0 - 0.6 && o.z <= z1 + 0.6);
      const top = inb.length ? Math.max.apply(null, inb.map(o => o.y)) : null;
      return { h: h.spot.h, top, n: inb.length, x: h.spot.x, z: h.spot.z }; });
    const P = window.__PLAYER.P;
    // السبان جوّه بيت؟ نقطة اللاعب جوه مستطيل أي بيت؟
    const inHouse = parts.some(h => { const b = h.spot; const c = Math.cos(-b.r), s = Math.sin(-b.r);
      const dx = P.x - b.x, dz = P.z - b.z; const lx = dx * c - dz * s, lz = dx * s + dz * c;
      return Math.abs(lx) < b.w / 2 && Math.abs(lz) < b.d / 2; });
    return { scale: window.__MAPINFO().scale, half: window.__MAPINFO().half, variant: window.__MAPINFO().variant,
      parts: parts.length, want: window.__TOWN_SHELLS.now ? window.__TOWN_SHELLS.now() : window.__TOWN_SHELLS, built: window.__WORLDART.stats().built, draws: window.__WORLDART.stats().draws,
      roofPieces: roofs.length, houses: rows.length, noRoof: rows.filter(r => r.n === 0).length,
      badTop: rows.filter(r => r.top === null || Math.abs(r.top - (r.h - 0.15)) > 0.05).length,
      sample: rows.slice(0, 4).map(r => [r.h, r.top, r.n]),
      meshes: mem, instances: inst, spawn: [ +P.x.toFixed(1), +P.z.toFixed(1) ], spawnInHouse: inHouse,
      heapMB: performance.memory ? +(performance.memory.usedJSHeapSize / 1048576).toFixed(1) : null,
      bg: window.__BGLOG, log: window.__INTER.dressLog().map(e => e.build + ':' + e.list) };
  });
  log('FIX ' + JSON.stringify(r));
  await p.evaluate(async () => { await window.__START_MATCH('map_classic_falcon', { bots: 12 }); });
  await p.waitForFunction('!!window.__MAPLOADED', { timeout: 60000, polling: 200 });
  for (let i = 0; i < 40; i++) { const n = await p.evaluate(() => window.__INTER.townParts().length); if (n > 20) break; await sleep(400); }
  const r2 = await p.evaluate(() => { const P = window.__PLAYER.P, parts = window.__INTER.townParts();
    const inHouse = parts.some(h => { const b = h.spot; const c = Math.cos(-b.r), s2 = Math.sin(-b.r);
      const dx = P.x - b.x, dz = P.z - b.z; const lx = dx * c - dz * s2, lz = dx * s2 + dz * c;
      return Math.abs(lx) < b.w / 2 && Math.abs(lz) < b.d / 2; });
    let roof = 0; window.__DBG.scene.traverse(o => { if (o.isInstancedMesh && o.name === 'in_roof') roof += o.count; });
    return { bots: 12, scale: window.__MAPINFO().scale, parts: parts.length, want: window.__TOWN_SHELLS.now ? window.__TOWN_SHELLS.now() : window.__TOWN_SHELLS,
      roof: roof, spawn: [ +P.x.toFixed(1), +P.z.toFixed(1) ], spawnInHouse: inHouse,
      draws: window.__WORLDART.stats().draws, heapMB: performance.memory ? +(performance.memory.usedJSHeapSize / 1048576).toFixed(1) : null }; });
  log('MANY ' + JSON.stringify(r2));
} catch (e) { log('FAIL ' + String(e).slice(0, 200)); } finally { await b.close(); srv.close(); }

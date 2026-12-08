// probe-roofstat — كادر من فوق البلدة بكاميرا الريندر نفسها، والبيكسل بيتقاس بفارق (سقف ظاهر/مخفي)
import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT = 9660 + Math.floor(Math.random() * 30), root = path.resolve('www');
const types = { '.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm' };
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') u = '/index.html';
  fs.readFile(path.join(root, u), (e, d) => { if (e) { r.writeHead(404); r.end('x'); return; } r.writeHead(200, { 'content-type': types[path.extname(u)] || 'application/octet-stream' }); r.end(d); }); });
await new Promise(res => srv.listen(PORT, res));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const log = m => process.stdout.write('[' + new Date().toISOString().slice(11,19) + '] ' + m + '\n');
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 240000,
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=480,270'] });
try {
  const p = await b.newPage();
  await p.setViewport({ width: 480, height: 270, hasTouch: true, isMobile: true });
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
  await sleep(6000);
  const r = await p.evaluate(() => {
    const sc = window.__WS || (window.__DBG && window.__DBG.scene);
    let R = null; sc.traverse(o => { if (o.isMesh && o.name === 'in_roof') R = o; });
    const parts = window.__INTER.townParts();
    const a = R.instanceMatrix.array, ca = R.instanceColor ? R.instanceColor.array : null;
    const inst = [];
    for (let i = 0; i < R.count; i++) {
      const sx = Math.hypot(a[i*16+0], a[i*16+1], a[i*16+2]);
      const sy = Math.hypot(a[i*16+4], a[i*16+5], a[i*16+6]);
      const sz = Math.hypot(a[i*16+8], a[i*16+9], a[i*16+10]);
      inst.push({ i, x: a[i*16+12], y: a[i*16+13], z: a[i*16+14], sx, sy, sz,
        c: ca ? [ca[i*3], ca[i*3+1], ca[i*3+2]] : null });
    }
    const isRoof = o => Math.abs(o.sy - 0.3) < 0.011 && o.y > 2;
    const roof = inst.filter(isRoof), others = inst.filter(o => !isRoof(o));
    const mean = (arr) => arr.length ? [0,1,2].map(k => +(arr.reduce((s2, o) => s2 + o.c[k], 0) / arr.length).toFixed(3)) : null;
    const rows = parts.map(h => {
      const b = h.spot, ps = h.parts || []; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
      for (const q of ps) { if (q.x < x0) x0 = q.x; if (q.x > x1) x1 = q.x; if (q.z < z0) z0 = q.z; if (q.z > z1) z1 = q.z; }
      const inb = roof.filter(o => o.x >= x0 - 0.6 && o.x <= x1 + 0.6 && o.z >= z0 - 0.6 && o.z <= z1 + 0.6);
      const area = inb.reduce((s2, o) => s2 + o.sx * o.sz, 0);
      const biggest = inb.length ? Math.max.apply(null, inb.map(o => o.sx * o.sz)) : 0;
      const footprint = Math.max(0.01, (x1 - x0) * (z1 - z0));
      return { pieces: inb.length, cover: +(area / footprint).toFixed(2), mainShare: +(biggest / footprint).toFixed(2),
        top: inb.length ? +Math.max.apply(null, inb.map(o => o.y)).toFixed(2) : null, h: h.spot.h };
    });
    return { scale: window.__MAPINFO().scale, parts: parts.length, inRoofInstances: R.count,
      roofPieces: roof.length, otherConcrete: others.length, roofColMean: mean(roof), otherColMean: mean(others),
      houses: rows.length, housesWithPiece: rows.filter(r => r.pieces > 0).length,
      onePiece: rows.filter(r => r.pieces === 1).length, fourPieces: rows.filter(r => r.pieces === 4).length,
      otherPieceCounts: rows.filter(r => r.pieces !== 1 && r.pieces !== 4).map(r => r.pieces),
      housesWithMainSlab: rows.filter(r => r.mainShare >= 0.6).length,
      coverOk: rows.filter(r => r.cover >= 0.9).length, sample: rows.slice(0, 5),
      roofColMin: roof.length ? +Math.min.apply(null, roof.map(o => o.c[0])).toFixed(3) : null,
      roofColMax: roof.length ? +Math.max.apply(null, roof.map(o => o.c[0])).toFixed(3) : null };
  });
  log('ROOFSTAT ' + JSON.stringify(r));
} catch (e) { log('FAIL ' + String(e).slice(0, 200)); } finally { await b.close(); srv.close(); }


import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT = 9820 + Math.floor(Math.random() * 20), root = path.resolve('www');
const types = { '.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm' };
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') u = '/index.html';
  fs.readFile(path.join(root, u), (e, d) => { if (e) { r.writeHead(404); r.end('x'); return; } r.writeHead(200, { 'content-type': types[path.extname(u)] || 'application/octet-stream' }); r.end(d); }); });
await new Promise(res => srv.listen(PORT, res));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 60000,
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=480,270'] });
const p = await b.newPage();
let navs = 0;
p.on('framenavigated', f => { if (/index\.html/.test(f.url())) navs++; });
await p.setViewport({ width: 480, height: 270, hasTouch: true, isMobile: true });
await p.evaluateOnNewDocument(() => { try { localStorage.clear();
  localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ done:true, step:99 }));
  localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done:true, at:99 })); } catch(e){} });
await p.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded', timeout: 60000 });
await sleep(3000);
await p.evaluate(async () => { try { await Promise.race([ window.__START_MATCH('map_classic_falcon'), new Promise(r => setTimeout(r, 15000)) ]); } catch (e) {} });
for (let i = 0; i < 20 && navs < 2; i++) await sleep(500);
await sleep(9000);
const r = await p.evaluate(() => {
  const sc = window.__DBG.scene; let R = null;
  sc.traverse(o => { if (o.isMesh && o.name === 'in_roof') R = o; });
  const parts = window.__INTER.townParts();
  const a = R.instanceMatrix.array;
  const inst = [];
  for (let i = 0; i < R.count; i++) inst.push({ x: a[i*16+12], y: a[i*16+13], z: a[i*16+14],
    sy: Math.hypot(a[i*16+4], a[i*16+5], a[i*16+6]), sx: Math.hypot(a[i*16+0], a[i*16+1], a[i*16+2]), sz: Math.hypot(a[i*16+8], a[i*16+9], a[i*16+10]) });
  const hist = {}; let noPiece = 0; const mains = [];
  for (const h of parts) {
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
    for (const q of (h.parts || [])) { if (q.x < x0) x0 = q.x; if (q.x > x1) x1 = q.x; if (q.z < z0) z0 = q.z; if (q.z > z1) z1 = q.z; }
    const inb = inst.filter(o => o.x >= x0 - 0.6 && o.x <= x1 + 0.6 && o.z >= z0 - 0.6 && o.z <= z1 + 0.6);
    hist[inb.length] = (hist[inb.length] || 0) + 1;
    if (!inb.length) noPiece++;
    const fp = Math.max(0.01, (x1 - x0) * (z1 - z0));
    const big = inb.length ? Math.max(...inb.map(o => o.sx * o.sz)) : 0;
    mains.push(+(big / fp).toFixed(2));
    // كل قطعة سقف لازم تكون على spot.h - 0.15
    for (const o of inb) if (Math.abs(o.y - (h.spot.h - 0.15)) > 0.02) return { err: 'piece off level', house: h.spot.x + ',' + h.spot.z, y: o.y, want: h.spot.h - 0.15 };
  }
  return { houses: parts.length, inRoof: R.count, hist, noPiece,
    mainShareMin: Math.min(...mains), mainShareMax: Math.max(...mains),
    mainShareMean: +(mains.reduce((s, v) => s + v, 0) / mains.length).toFixed(2),
    housesWithMainSlab: mains.filter(v => v >= 0.5).length,
    map: window.__MAPLOADED ? { id: window.__MAPLOADED.id, variant: window.__MAPLOADED.variant, scale: window.__MAPLOADED.scale } : null };
});
console.log(JSON.stringify(r));
await b.close(); srv.close();

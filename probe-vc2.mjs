import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT = 9420 + Math.floor(Math.random() * 40), root = path.resolve('www');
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
  await p.evaluateOnNewDocument(() => { try { localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ done:true, step:99 })); localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done:true, at:99 })); localStorage.setItem('maydan_view','fps'); } catch(e){} });
  await p.goto(`http://127.0.0.1:${PORT}/index.html`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await p.waitForFunction('window.__START_MATCH', { timeout: 90000, polling: 300 });
  await p.waitForFunction('!!(window.__DBG && window.__DBG.scene)', { timeout: 60000, polling: 300 });
  await sleep(3500);
  await p.evaluate(async () => { try { await window.__T.loadMap('map_classic_falcon'); } catch(e){} });
  await sleep(6000);
  try { await p.waitForFunction("window.__WORLDART && window.__WORLDART.stats().built === true", { timeout: 25000, polling: 200 }); } catch(e){ log('built timeout'); }
  await sleep(1500);

  const geo = await p.evaluate(() => {
    const sc = window.__DBG.scene; let R = null;
    sc.traverse(o => { if (o.isMesh && o.name === 'in_roof') R = o; });
    if (!R) return { err: 'no in_roof' };
    const g = R.geometry, ca = g.attributes.color, pa = g.attributes.position;
    let mn = 1e9, mx = -1e9, bad = 0;
    if (ca) for (let i = 0; i < ca.count; i++) { const x = ca.getX(i), y = ca.getY(i), z = ca.getZ(i);
      mn = Math.min(mn,x,y,z); mx = Math.max(mx,x,y,z); if (x !== 1 || y !== 1 || z !== 1) bad++; }
    const mm = Array.isArray(R.material) ? R.material[0] : R.material;
    return { maploaded: window.__MAPLOADED || null, mapinfo: window.__MAPINFO ? window.__MAPINFO() : null,
      hasColorAttr: !!ca, colorCount: ca ? ca.count : 0, posCount: pa ? pa.count : 0, colorMin: ca ? +mn.toFixed(4) : null,
      colorMax: ca ? +mx.toFixed(4) : null, colorBad: bad, itemSize: ca ? ca.itemSize : null,
      vertexColors: !!mm.vertexColors, matType: mm.type, hasMap: !!mm.map, kind: R.userData.kind,
      hasInstanceColor: !!R.instanceColor, count: R.count, geoUUIDmatchWall: false };
  });
  log('GEO ' + JSON.stringify(geo));

  // stand in the street in front of a house and look at it
  const placed = await p.evaluate(() => {
    const tp = window.__INTER.townParts() || [];
    const h = tp.find(x => x.spot && x.spot.h > 3.5) || tp[0];
    if (!h) return { err: 'no townParts' };
    const P = window.__PLAYER.P;
    const px = h.spot.x + 11, pz = h.spot.z + 11;
    P.x = px; P.z = pz; P.y = (h.spot.y || 0) + 1.7;
    const dx = h.spot.x - px, dz = h.spot.z - pz, L = Math.hypot(dx, dz) || 1;
    P.yaw = Math.atan2(-dx / L, -dz / L); P.pitch = -0.12;
    return { house: [ +h.spot.x.toFixed(1), +(h.spot.y||0).toFixed(1), +h.spot.z.toFixed(1) ], h: h.spot.h, player: [ +px.toFixed(1), +pz.toFixed(1) ] };
  });
  log('PLACED ' + JSON.stringify(placed));
  await sleep(1200);

  // read the presented frame: project roof centres with the live camera, sample pixels there
  const px = await p.evaluate(() => new Promise(res => {
    const sc = window.__DBG.scene; let R = null, cam = null;
    sc.traverse(o => { if (o.isMesh && o.name === 'in_roof') R = o; if (o.isCamera && o.fov > 50) cam = o; });
    if (!R || !cam) return res({ err: 'missing', R: !!R, cam: !!cam });
    requestAnimationFrame(() => {
      const gl = (window.__DBG.renderer ? window.__DBG.renderer.domElement : document.querySelector('canvas'));
      const ctx = gl.getContext('webgl2') || gl.getContext('webgl');
      const W = gl.width, H = gl.height;
      cam.updateMatrixWorld();
      const V3 = R.position.constructor;
      const mvp = []; const m1 = cam.matrixWorldInverse.elements, m2 = cam.projectionMatrix.elements;
      const a = cam.instanceMatrix ? null : null;
      const mul = (A, B) => { const C = new Array(16).fill(0);
        for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let s = 0; for (let k = 0; k < 4; k++) s += A[k*4+j] * B[i*4+k]; C[i*4+j] = s; } return C; };
      const M = mul(m2, m1);
      const proj = (x,y,z) => { const w = M[3]*x + M[7]*y + M[11]*z + M[15];
        const nx = (M[0]*x + M[4]*y + M[8]*z + M[12]) / w, ny = (M[1]*x + M[5]*y + M[9]*z + M[13]) / w;
        return { x: (nx * 0.5 + 0.5) * W, y: (ny * 0.5 + 0.5) * H, w: w }; };
      const im = R.instanceMatrix.array; const cands = [];
      for (let i = 0; i < R.count; i++) {
        const sy = im[i*16+5]; const wy = im[i*16+13];
        if (Math.abs(sy - 0.3) > 0.011 || wy < 2) continue;
        const wx = im[i*16+12], wz = im[i*16+14];
        const q = proj(wx, wy, wz);
        if (q.w <= 0 || q.x < 20 || q.x > W - 20 || q.y < 20 || q.y > H - 20) continue;
        const d = Math.hypot(wx - cam.position.x, wz - cam.position.z);
        cands.push({ i, wx: +wx.toFixed(1), wy: +wy.toFixed(1), wz: +wz.toFixed(1), sx: Math.round(q.x), sy: Math.round(q.y), d: +d.toFixed(1) });
      }
      cands.sort((a, b) => a.d - b.d);
      const pick = cands.slice(0, 6);
      const samples = pick.map(c => {
        const buf = new Uint8Array(4 * 9);
        const X = Math.max(0, Math.min(W - 3, c.sx - 1)), Y = Math.max(0, Math.min(H - 3, H - 1 - c.sy - 1));
        ctx.readPixels(X, Y, 3, 3, ctx.RGBA, ctx.UNSIGNED_BYTE, buf);
        const rgb = []; for (let k = 0; k < 9; k++) rgb.push([buf[k*4], buf[k*4+1], buf[k*4+2]]);
        const mean = [0,1,2].map(ch => Math.round(rgb.reduce((s, v) => s + v[ch], 0) / 9));
        return { at: [c.sx, c.sy], roof: [c.wx, c.wy, c.wz], d: c.d, mean, corner: rgb[4] };
      });
      res({ camPos: [ +cam.position.x.toFixed(1), +cam.position.y.toFixed(1), +cam.position.z.toFixed(1) ], fov: cam.fov,
        W, H, roofs: R.count, onScreen: cands.length, samples });
    });
  }));
  log('PIX ' + JSON.stringify(px));
  const shot = '/downloads/probe-vc2-' + Date.now() + '.png';
  await p.screenshot({ path: shot });
  log('SHOT ' + shot);
} catch (e) { log('FAIL ' + String(e).slice(0, 300)); } finally { await b.close(); srv.close(); }

// probe-rooftop — كادر من فوق البلدة بكاميرا الريندر نفسها، والبيكسل بيتقاس بفارق (سقف ظاهر/مخفي)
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
    const cam = window.__CAMOBJ, ren = window.__REN, sc = window.__WS;
    if (!cam || !ren || !sc) return { err: 'no cam/ren/scene', cam: !!cam, ren: !!ren, sc: !!sc };
    const parts = window.__INTER.townParts();
    let cx = 0, cz = 0; for (const h of parts) { cx += h.spot.x; cz += h.spot.z; } cx /= parts.length; cz /= parts.length;
    let R = null; sc.traverse(o => { if (o.isMesh && o.name === 'in_roof') R = o; });
    const canvas = ren.domElement;
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    const W = canvas.width, H = canvas.height;
    const sp = cam.position.clone(), sq = cam.quaternion.clone();
    cam.position.set(cx, 70, cz + 0.001); cam.lookAt(cx, 0, cz); cam.updateMatrixWorld(true);
    const grab = () => { const buf = new Uint8Array(4 * W * H); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, buf); return buf; };
    ren.render(sc, cam); const on = grab();
    R.visible = false; ren.render(sc, cam); const off = grab(); R.visible = true;
    cam.position.copy(sp); cam.quaternion.copy(sq); cam.updateMatrixWorld(true); ren.render(sc, cam);
    const px = [];
    for (let i = 0; i < W * H; i++) {
      const d = Math.abs(on[i*4]-off[i*4]) + Math.abs(on[i*4+1]-off[i*4+1]) + Math.abs(on[i*4+2]-off[i*4+2]);
      if (d >= 10) px.push([on[i*4], on[i*4+1], on[i*4+2]]);
    }
    const med = (arr, ch) => { const v = arr.map(a => a[ch]).sort((x, y) => x - y); return v.length ? v[Math.floor(v.length * 0.5)] : null; };
    const p90 = (arr, ch) => { const v = arr.map(a => a[ch]).sort((x, y) => x - y); return v.length ? v[Math.floor(v.length * 0.9)] : null; };
    const lit = px.filter(a => (0.2126*a[0] + 0.7152*a[1] + 0.0722*a[2]) > 120);
    const inst = R.instanceColor ? R.instanceColor.array : null;
    let ir = 0, ig = 0, ib = 0;
    if (inst) { const n = R.count; for (let i = 0; i < n; i++) { ir += inst[i*3]; ig += inst[i*3+1]; ib += inst[i*3+2]; }
      ir /= n; ig /= n; ib /= n; }
    return { scale: window.__MAPINFO().scale, parts: parts.length, roofInstances: R.count,
      roofPixels: px.length, median: [med(px,0), med(px,1), med(px,2)], p90: [p90(px,0), p90(px,1), p90(px,2)],
      litCount: lit.length, litMedian: lit.length ? [med(lit,0), med(lit,1), med(lit,2)] : null,
      instMean: inst ? [+ir.toFixed(3), +ig.toFixed(3), +ib.toFixed(3)] : null,
      instFirst: inst ? [+inst[0].toFixed(3), +inst[1].toFixed(3), +inst[2].toFixed(3)] : null };
  });
  log('ROOFTOP ' + JSON.stringify(r));
} catch (e) { log('FAIL ' + String(e).slice(0, 200)); } finally { await b.close(); srv.close(); }

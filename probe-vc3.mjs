import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const ROOT = process.env.ROOT || 'www';
const PORT = 9460 + Math.floor(Math.random() * 40), root = path.resolve(ROOT);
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
  await sleep(3000);
  await p.evaluate(async () => { try { await window.__T.loadMap('map_classic_falcon'); } catch(e){} });
  await sleep(6000);
  try { await p.waitForFunction("window.__WORLDART && window.__WORLDART.stats().built === true", { timeout: 25000, polling: 200 }); } catch(e){ log('built timeout'); }
  const info = await p.evaluate(() => { const sc = window.__DBG.scene; let R = null;
    sc.traverse(o => { if (o.isMesh && o.name === 'in_roof') R = o; });
    const mm = R ? (Array.isArray(R.material) ? R.material[0] : R.material) : null;
    return { maploaded: window.__MAPLOADED || null, build: window.__BUILD || window.BUILD || null,
      vertexColors: mm ? !!mm.vertexColors : null, hasColorAttr: !!(R && R.geometry.attributes.color),
      hasInstanceColor: !!(R && R.instanceColor), roofs: R ? R.count : 0,
      preset: window.__GFX ? window.__GFX() : null }; });
  log('INFO ' + JSON.stringify(info));

  const placed = await p.evaluate(() => { const tp = window.__INTER.townParts() || [];
    const h = tp.find(x => x.spot && x.spot.h > 3.5) || tp[0]; if (!h) return { err: 'no townParts' };
    const P = window.__PLAYER.P; const px = h.spot.x + 11, pz = h.spot.z + 11;
    P.x = px; P.z = pz; P.y = (h.spot.y || 0) + 1.7;
    const dx = h.spot.x - px, dz = h.spot.z - pz, L = Math.hypot(dx, dz) || 1;
    P.yaw = Math.atan2(-dx / L, -dz / L); P.pitch = 0.18;
    return { house: [+h.spot.x.toFixed(1), +(h.spot.y||0).toFixed(1), +h.spot.z.toFixed(1)], h: h.spot.h }; });
  log('PLACED ' + JSON.stringify(placed));
  await sleep(1200);

  const solo = await p.evaluate((names) => {
    const sc = window.__DBG.scene;
    const out = {};
    const find = (n) => { let m = null; sc.traverse(o => { if (o.isMesh && o.name === n) m = o; }); return m; };
    const ancestorsOf = (o) => { const s = new Set(); let c = o; while (c) { s.add(c); c = c.parent; } return s; };
    const canvas = document.querySelector('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    const W = canvas.width, H = canvas.height;
    const readSolo = (target) => new Promise(res => {
      const keep = ancestorsOf(target); const saved = [];
      sc.traverse(o => { if ((o.isMesh || o.isSprite || o.isPoints) && !keep.has(o) && o.visible) { saved.push(o); o.visible = false; } });
      const done = () => { saved.forEach(o => { o.visible = true; }); res(null); };
      requestAnimationFrame(() => requestAnimationFrame(() => {
        const buf = new Uint8Array(4 * W * H);
        gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, buf);
        const bg = [buf[0], buf[1], buf[2]];
        const hist = new Map(); let n = 0, sr = 0, sg = 0, sb = 0;
        for (let i = 0; i < W * H; i++) {
          const r = buf[i*4], g = buf[i*4+1], b = buf[i*4+2];
          if (Math.abs(r - bg[0]) < 6 && Math.abs(g - bg[1]) < 6 && Math.abs(b - bg[2]) < 6) continue;
          n++; sr += r; sg += g; sb += b;
          const k = (r >> 3) + ',' + (g >> 3) + ',' + (b >> 3); hist.set(k, (hist.get(k) || 0) + 1);
        }
        const top = [...hist.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4)
          .map(([k, v]) => { const q = k.split(',').map(x => (+x) * 8 + 4); return { rgb: q, n: v }; });
        done();
        res({ px: n, mean: n ? [Math.round(sr/n), Math.round(sg/n), Math.round(sb/n)] : null, top, bg });
      }));
    });
    return (async () => {
      for (const nm of names) { const m = find(nm); out[nm] = m ? await readSolo(m) : { err: 'missing' }; }
      return out;
    })();
  }, ['in_roof', 'in_wall']);
  log('SOLO ' + JSON.stringify(solo));
  const shot = '/downloads/probe-vc3-' + (process.env.TAG || 'new') + '-' + Date.now() + '.png';
  await p.screenshot({ path: shot }); log('SHOT ' + shot);
} catch (e) { log('FAIL ' + String(e).slice(0, 300)); } finally { await b.close(); srv.close(); }

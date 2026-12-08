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
      const D = window.__DBG, sc = D && D.scene, r = D && (D.renderer || D.r);
      if (!sc) return { err: 'no scene' };
      let cam = null; sc.traverse(o => { if (o.isCamera && !cam) cam = o; });
      if (!cam) return { err: 'no cam' };
      const tp = window.__INTER.townParts() || [];
      const c = tp.length ? tp[0].spot : { x: 0, z: 0 };
      cam.position.set(c.x - 14, 1.7, c.z - 14);
      cam.lookAt(c.x, 3.2, c.z);
      cam.updateMatrixWorld(true);
      const rr = D.renderer || D.r || (window.__GAME && window.__GAME.renderer);
      let ok = false;
      try { rr.render(sc, cam); ok = true; } catch (e) { return { err: 'render ' + String(e).slice(0, 80) }; }
      const cv = rr && rr.domElement ? rr.domElement : document.querySelector('canvas');
      let url = null;
      try { url = cv.toDataURL('image/png'); } catch (e) { return { err: 'toDataURL ' + String(e).slice(0, 60), rendered: ok }; }
      return { map: window.__WORLDART.stats().map, built: window.__WORLDART.stats().built,
        cam: [+cam.position.x.toFixed(1), +cam.position.y.toFixed(1), +cam.position.z.toFixed(1)],
        target: [+c.x.toFixed(1), +c.z.toFixed(1)], size: [cv.width, cv.height], png: url };
    });
  };
  const first = await snap();
  if (first && first.png) { fs.writeFileSync('/downloads/street-roof.png', Buffer.from(String(first.png).split(',')[1], 'base64')); delete first.png; first.shot = 'street-roof.png'; }
  log('ROOF5 ' + JSON.stringify(first));
} catch (e) { log('FAIL ' + String(e).slice(0, 200)); } finally { await b.close(); srv.close(); }

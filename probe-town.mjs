// probe-town.mjs <outPrefix> — لقطتين في تشغيل واحد: كاميرا D (مرجع) + كاميرا عين في الشارع ١٫٧م
// variant 4 مفروض، بلا بوتات، ستامب على كل لقطة، عدّ 404.
import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const OUT = process.argv[2] || '/downloads/town';
const STAMP = process.env.STAMP || 'no-stamp';
const PORT = 9200 + Math.floor(Math.random() * 60), root = path.resolve('www');
const types = { '.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm' };
let miss = 0, missList = [];
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') u = '/index.html'; const f = path.join(root, u);
  fs.readFile(f, (e, d) => { if (e) { miss++; if (missList.length < 6) missList.push(u); r.writeHead(404); r.end('x'); return; } r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); });
await new Promise(res => srv.listen(PORT, res));
const T0 = Date.now(); const T = (l) => console.log('T+' + ((Date.now() - T0) / 1000).toFixed(1) + ' ' + l);
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 200000,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=915,412'] });
try {
  const p = await b.newPage(); await p.setViewport({ width: 915, height: 412, hasTouch: true, isMobile: true });
  await p.evaluateOnNewDocument(() => { try { localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ done: true, step: 99 })); localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done: true, at: 99 })); localStorage.setItem('maydan_view', 'fps'); } catch (e) {} });
  await p.goto(`http://127.0.0.1:${PORT}/index.html`, { waitUntil: 'domcontentloaded', timeout: 50000 }); T('goto');
  await p.waitForFunction('window.__START_MATCH', { timeout: 150000, polling: 250 }); T('api ready');
  await p.evaluate(async () => { try { window.__GFXSET && window.__GFXSET('high'); } catch (e) {} try { await window.__START_MATCH('map_classic_falcon', { variant: 4, players: 1, bots: 0 }); } catch (e) {} });
  T('startMatch');
  await p.waitForFunction('window.__CHARS!==null', { timeout: 150000, polling: 300 }); T('chars');
  await new Promise(r => setTimeout(r, 700));
  const shoot = (label, cam) => p.evaluate((S, C) => new Promise(res => { requestAnimationFrame(() => { try {
    const ws = window.__WS, ren = window.__REN, camObj = window.__CAMOBJ;
    try { ren.setPixelRatio(1); } catch (e) {} ren.setSize(1280, 720, false);
    camObj.aspect = 1280 / 720; camObj.fov = C.fov;
    camObj.position.set(C.pos[0], C.pos[1], C.pos[2]);
    camObj.lookAt(C.tgt[0], C.tgt[1], C.tgt[2]);
    camObj.updateProjectionMatrix(); camObj.updateMatrixWorld(true);
    let sun = null; ws.traverse(o => { if (o.isDirectionalLight && !sun) sun = o; });
    if (sun) { const n = [0.748, 0.4224, 0.512];
      try { sun.target.position.set(C.tgt[0], 0, C.tgt[2]); sun.target.updateMatrixWorld(true); } catch (e) {}
      sun.position.set(C.tgt[0] + n[0] * 100, n[1] * 100, C.tgt[2] + n[2] * 100); sun.updateMatrixWorld(true); }
    ren.render(ws, camObj);
    const c2 = document.createElement('canvas'); c2.width = 1280; c2.height = 720;
    const g = c2.getContext('2d'); g.drawImage(ren.domElement, 0, 0, 1280, 720);
    const mi = window.__MAPINFO ? window.__MAPINFO() : null;
    const line = S + ' | var' + (mi ? mi.variant : '?') + ' | half' + (mi ? mi.half : '?') + ' | scale' + (mi ? mi.scale : '?') + ' | eye ' + C.pos[1].toFixed(2);
    g.font = 'bold 20px monospace'; g.textBaseline = 'bottom';
    g.fillStyle = 'rgba(0,0,0,0.75)'; g.fillRect(10, 660, g.measureText(line).width + 18, 34);
    g.fillStyle = '#00ff88'; g.fillText(line, 18, 690);
    res({ d: c2.toDataURL('image/jpeg', 0.92), mapinfo: mi });
  } catch (e) { res({ err: String(e).slice(0, 200) }); } }); }), STAMP, cam);
  // ١) كاميرا D المرجعية
  const D = { pos: [7.5, 1.7, -46.0], tgt: [7.5, 1.9, -80.6], fov: 64 };
  const a = await shoot('cam D', D); T('shotD');
  if (a.err) console.log('ERR D', a.err); else { fs.writeFileSync(OUT + '-camD.jpg', Buffer.from(a.d.split(',')[1], 'base64')); console.log('OK', OUT + '-camD.jpg', JSON.stringify(a.mapinfo)); }
  // ٢) كاميرا عين في الشارع اللي وكيل الخرايط لقاه: (-33، 1.65، -5) بزاوية ٩٠
  const E = { pos: [-33.0, 1.65, -5.0], tgt: [-13.0, 1.75, -5.0], fov: 64 };
  const c = await shoot('eye level street', E); T('shotE');
  if (c.err) console.log('ERR E', c.err); else { fs.writeFileSync(OUT + '-street.jpg', Buffer.from(c.d.split(',')[1], 'base64')); console.log('OK', OUT + '-street.jpg'); }
  console.log('HTTP_404', miss, missList.join(','));
} finally { await b.close(); srv.close(); }

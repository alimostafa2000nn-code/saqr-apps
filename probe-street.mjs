// probe-street.mjs — لقطة عين في الشارع: variant 4 مفروض، كاميرا ١٫٧م، وكتابة الملف فور ما المشهد يجهز.
// بيكتشف أسماء الـglobals بنفسه (__REN/__GREN/__R/__WS/__SCENE/__CAMOBJ/__CAM) ويقول استخدم أنهي واحد.
import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const OUT = process.argv[2] || '/downloads/street.jpg';
const STAMP = process.env.STAMP || 'no-stamp';
const POS = (process.env.POS || '-33,1.65,-5').split(',').map(Number);
const TGT = (process.env.TGT || '-13,1.75,-5').split(',').map(Number);
const PORT = 9200 + Math.floor(Math.random() * 60), root = path.resolve('www');
const types = { '.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm' };
let miss = 0, missList = [];
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') u = '/index.html'; const f = path.join(root, u);
  fs.readFile(f, (e, d) => { if (e) { miss++; if (missList.length < 8) missList.push(u); r.writeHead(404); r.end('x'); return; } r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); });
await new Promise(res => srv.listen(PORT, res));
const T0 = Date.now(); const T = (l) => console.log('T+' + ((Date.now() - T0) / 1000).toFixed(1) + ' ' + l);
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 200000,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=915,412'] });
try {
  const p = await b.newPage(); await p.setViewport({ width: 915, height: 412, hasTouch: true, isMobile: true });
  await p.evaluateOnNewDocument(() => { try { localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ done: true, step: 99 })); localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done: true, at: 99 })); localStorage.setItem('maydan_view', 'fps'); } catch (e) {} });
  await p.goto(`http://127.0.0.1:${PORT}/index.html`, { waitUntil: 'domcontentloaded', timeout: 50000 }); T('goto');
  await p.waitForFunction('window.__START_MATCH', { timeout: 150000, polling: 250 }); T('api');
  await p.evaluate(async () => { try { window.__GFXSET && window.__GFXSET('high'); } catch (e) {} try { await window.__START_MATCH('map_classic_falcon', { variant: 4, players: 1, bots: 0 }); } catch (e) {} }); T('start');
  await new Promise(r => setTimeout(r, 2500)); T('settled');
  const keys = await p.evaluate(() => Object.keys(window).filter(k => /^__/.test(k)).sort());
  console.log('GLOBALS', JSON.stringify(keys));
  const res = await p.evaluate((S, P, G) => new Promise(done => { requestAnimationFrame(() => { try {
    const pick = (c) => { for (const n of c) { const v = window[n]; if (v && typeof v === 'object') return [n, v]; } return [null, null]; };
    const [rn, ren] = pick(['__REN', '__GREN', '__R', '__RENDERER', '__THREEREN']);
    const [sn, scene] = pick(['__WS', '__SCENE', '__S', '__WORLD']);
    const [cn, cam] = pick(['__CAMOBJ', '__CAMERA', '__CAM', '__THREECAM']);
    if (!ren || !scene || !cam) return done({ err: 'missing', rn, sn, cn, keys: Object.keys(window).filter(k => /^__/.test(k)) });
    try { ren.setPixelRatio(1); } catch (e) {}
    ren.setSize(1280, 720, false);
    cam.aspect = 1280 / 720; cam.fov = 62;
    cam.position.set(P[0], P[1], P[2]); cam.lookAt(G[0], G[1], G[2]);
    cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
    let sun = null; scene.traverse(o => { if (o.isDirectionalLight && !sun) sun = o; });
    if (sun) { const n = [0.748, 0.4224, 0.512];
      try { sun.target.position.set(G[0], 0, G[2]); sun.target.updateMatrixWorld(true); } catch (e) {}
      sun.position.set(G[0] + n[0] * 100, n[1] * 100, G[2] + n[2] * 100); sun.updateMatrixWorld(true); }
    ren.render(scene, cam);
    const c2 = document.createElement('canvas'); c2.width = 1280; c2.height = 720;
    const g = c2.getContext('2d'); g.drawImage(ren.domElement, 0, 0, 1280, 720);
    const mi = window.__MAPINFO ? window.__MAPINFO() : null;
    const line = S + ' | var' + (mi ? mi.variant : '?') + ' | half' + (mi ? mi.half : '?') + ' | eye ' + P[1];
    g.font = 'bold 20px monospace'; g.textBaseline = 'bottom';
    g.fillStyle = 'rgba(0,0,0,0.75)'; g.fillRect(10, 660, g.measureText(line).width + 18, 34);
    g.fillStyle = '#00ff88'; g.fillText(line, 18, 690);
    done({ d: c2.toDataURL('image/jpeg', 0.92), used: rn + '/' + sn + '/' + cn, mapinfo: mi });
  } catch (e) { done({ err: String(e).slice(0, 200) }); } }); }), STAMP, POS, TGT);
  T('shot');
  if (res.err) console.log('ERR', JSON.stringify(res).slice(0, 600));
  else { fs.writeFileSync(OUT, Buffer.from(res.d.split(',')[1], 'base64')); console.log('OK', OUT, 'used=' + res.used, JSON.stringify(res.mapinfo)); }
  console.log('HTTP_404', miss, missList.join(','));
} finally { await b.close(); srv.close(); }


import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT = 9790 + Math.floor(Math.random() * 20), root = path.resolve('www');
const types = { '.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm' };
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') u = '/index.html';
  fs.readFile(path.join(root, u), (e, d) => { if (e) { r.writeHead(404); r.end('x'); return; } r.writeHead(200, { 'content-type': types[path.extname(u)] || 'application/octet-stream' }); r.end(d); }); });
await new Promise(res => srv.listen(PORT, res));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 60000,
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=480,270'] });
const p = await b.newPage();
p.on('framenavigated', f => console.log('NAV', f.url().slice(0, 80)));
p.on('error', e => console.log('CRASH', String(e).slice(0, 160)));
p.on('pageerror', e => console.log('PAGEERROR', String(e).slice(0, 160)));
await p.setViewport({ width: 480, height: 270, hasTouch: true, isMobile: true });
await p.evaluateOnNewDocument(() => { try { localStorage.clear();
  localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ done:true, step:99 }));
  localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done:true, at:99 })); } catch(e){} });
await p.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded', timeout: 60000 });
await sleep(3000);
await p.evaluate(async () => { try { await Promise.race([ window.__START_MATCH('map_classic_falcon'), new Promise(r => setTimeout(r, 15000)) ]); } catch (e) {} });
for (let i = 1; i <= 8; i++) {
  await sleep(1500);
  try {
    const st = await p.evaluate(() => {
      const sc = window.__DBG && window.__DBG.scene; const out = [];
      if (sc) sc.traverse(o => { if (o.isMesh && /^in_(roof|floor|stair|balcony|parapet|misc)$/.test(o.name)) out.push(o.name + ':' + o.count + ':' + (o.userData.kind || 'owned') + ':' + (o.material ? o.material.id : '-')); });
      return { parts: window.__INTER ? window.__INTER.townParts().length : -1, meshes: out.join(' ') };
    });
    console.log((i * 1.5).toFixed(1) + 's', JSON.stringify(st));
  } catch (e) { console.log((i * 1.5).toFixed(1) + 's ERR', String(e).slice(0, 110)); break; }
}
await b.close(); srv.close();

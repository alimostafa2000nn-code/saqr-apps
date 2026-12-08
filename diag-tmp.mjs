import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT = 9740 + Math.floor(Math.random() * 30), root = path.resolve('www');
const types = { '.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm' };
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') u = '/index.html';
  fs.readFile(path.join(root, u), (e, d) => { if (e) { r.writeHead(404); r.end('x'); return; } r.writeHead(200, { 'content-type': types[path.extname(u)] || 'application/octet-stream' }); r.end(d); }); });
await new Promise(res => srv.listen(PORT, res));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 120000,
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=480,270'] });
const p = await b.newPage();
p.on('console', m => { const t = m.text(); if (/interiors|world|TypeError|PAGEERROR|Cannot|not a function/.test(t) && !/opacity/.test(t)) console.log('CONSOLE', t.slice(0,240)); });
p.on('pageerror', e => console.log('PAGEERROR', String(e).slice(0,300)));
await p.setViewport({ width: 480, height: 270, hasTouch: true, isMobile: true });
await p.evaluateOnNewDocument(() => { try { localStorage.clear();
  localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ done:true, step:99 }));
  localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done:true, at:99 })); } catch(e){} });
await p.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded', timeout: 60000 });
await sleep(3000);
const st0 = await p.evaluate(() => ({ sm: !!window.__START_MATCH, dbg: !!(window.__DBG && window.__DBG.scene), inter: !!window.__INTER }));
console.log('pre', JSON.stringify(st0));
const res = await p.evaluate(async () => {
  try { await Promise.race([ window.__START_MATCH('map_classic_falcon').then(() => 'ok'), new Promise(r => setTimeout(() => r('timeout-20s'), 20000)) ]); } catch (e) { return 'threw: ' + String(e).slice(0, 300); }
  return 'started';
});
console.log('start:', res);
for (let i = 0; i < 6; i++) {
  await sleep(3000);
  const st = await p.evaluate(() => ({ map: !!window.__MAPLOADED, parts: window.__INTER ? window.__INTER.townParts().length : -1,
    err: window.__LASTERR || null }));
  console.log((i + 1) * 3 + 's', JSON.stringify(st));
}
await b.close(); srv.close();

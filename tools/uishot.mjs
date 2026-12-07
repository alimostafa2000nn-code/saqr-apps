import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const ROOT = 'www';
const MIME = { '.js': 'application/javascript', '.json': 'application/json', '.glb': 'model/gltf-binary', '.png': 'image/png', '.jpg': 'image/jpeg', '.ogg': 'audio/ogg', '.css': 'text/css', '.html': 'text/html' };
const srv = http.createServer((q, r) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  const p = path.join(ROOT, u === '/' ? 'index.html' : u);
  fs.readFile(p, (e, d) => {
    if (e) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }); r.end(d);
  });
}).listen(0);
const port = srv.address().port;
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const pg = await b.newPage();
await pg.setViewport({ width: 430, height: 860, deviceScaleFactor: 2 });
const errs = [];
pg.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
pg.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 200)); });
await pg.goto('http://localhost:' + port + '/?touch', { waitUntil: 'domcontentloaded', timeout: 120000 });
await new Promise(r => setTimeout(r, 6000));
await pg.evaluate(() => {
  try { localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done: true, at: 0 })); localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ done: true, step: 99 })); } catch (e) {}
});
await pg.reload({ waitUntil: 'domcontentloaded' });
await new Promise(r => setTimeout(r, 7000));
const info = await pg.evaluate(() => {
  try {
    if (window.__TUT && __TUT.skip) __TUT.skip();
    if (window.__FR && __FR.skip) __FR.skip();
    __CHAR.open();
    return 'opened';
  } catch (e) { return 'ERR ' + e.message; }
});
await new Promise(r => setTimeout(r, 2500));
const cards = await pg.evaluate(() => {
  const g = document.querySelectorAll('#mcs .grid .cd');
  const avs = Array.from(document.querySelectorAll('#mcs .av svg')).map(s => s.innerHTML.length);
  return { cards: g.length, avLens: avs.slice(0, 6), skins: document.querySelectorAll('#mcs .skins .sk').length };
});
await pg.screenshot({ path: '/downloads/charselect.png' });
// جرّب تغيير السكن
const sk = await pg.evaluate(() => { const b = document.querySelector('#mcs .skins .sk:nth-child(2)'); if (b) { b.click(); return 'clicked'; } return 'none'; });
await new Promise(r => setTimeout(r, 900));
await pg.screenshot({ path: '/downloads/charselect-night.png' });
console.log('INFO', info, JSON.stringify(cards), sk);
console.log('ERRS', JSON.stringify(errs.slice(0, 8)));
await b.close(); srv.close();

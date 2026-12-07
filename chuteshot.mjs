import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const ROOT = '/tmp/saqr';
const MIME = { '.js': 'application/javascript', '.mjs': 'application/javascript', '.json': 'application/json', '.html': 'text/html; charset=utf-8', '.glb': 'model/gltf-binary', '.png': 'image/png', '.ogg': 'audio/ogg', '.css': 'text/css' };
const srv = http.createServer((q, r) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  let p = u.includes('/assets/') ? path.join(ROOT, 'www', u.slice(u.indexOf('/assets/'))) : path.join(ROOT, u);
  fs.readFile(p, (e, d) => {
    if (e) { r.writeHead(404); r.end(); return; }
    r.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'text/plain' }); r.end(d);
  });
}).listen(8821);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader'] });
const pg = await b.newPage();
await pg.setViewport({ width: 900, height: 640, deviceScaleFactor: 1 });
pg.on('pageerror', e => console.log('PAGEERR', e.message.slice(0, 200)));
pg.on('console', m => { if (m.type() === 'error') console.log('CONSOLE', m.text().slice(0, 200)); });
await pg.goto('http://localhost:8821/harness/chute.html', { waitUntil: 'load' });
for (let i = 0; i < 40; i++) { if (await pg.evaluate(() => !!window.__READY)) break; await sleep(200); }
const names = ['dome', 'wing', 'delta', 'twin'];
const out = [];
for (let i = 0; i < 4; i++) {
  const info = await pg.evaluate(i => window.__show(i), i);
  await sleep(250);
  const p = '/downloads/chute-' + names[i] + '.png';
  await pg.screenshot({ path: p });
  out.push(Object.assign({ file: p }, info));
  console.log('SHOT', JSON.stringify(info));
}
console.log('ALL', JSON.stringify(out));
await b.close(); srv.close();

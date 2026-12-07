import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const ROOT = process.argv[2] || 'www';
const SCRIPT = process.argv[3];
const OUT = process.argv[4] || '/downloads/probe';
const WAIT = +(process.argv[5] || 9000);
const QS = process.argv[6] || '';
const MIME = { '.js': 'application/javascript', '.json': 'application/json', '.glb': 'model/gltf-binary', '.png': 'image/png', '.jpg': 'image/jpeg', '.ogg': 'audio/ogg', '.css': 'text/css', '.html': 'text/html' };
const srv = http.createServer((q, r) => {
  let u = decodeURIComponent(q.url.split('?')[0]);
  if (SCRIPT && u === '/__probe.js') { r.writeHead(200, { 'content-type': 'application/javascript' }); return r.end(fs.readFileSync(SCRIPT)); }
  const p = path.join(ROOT, u === '/' ? '__blank.html' : u);
  fs.readFile(p, (e, d) => {
    if (e) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }); r.end(d);
  });
}).listen(0);
const port = srv.address().port;
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const pg = await b.newPage();
await pg.setViewport({ width: 1000, height: 760 });
const errs = [];
pg.on('pageerror', e => errs.push(String(e.message).slice(0, 300)));
pg.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 300)); });
await pg.goto('http://localhost:' + port + '/' + QS, { waitUntil: 'domcontentloaded', timeout: 120000 });
await pg.addScriptTag({ url: '/__probe.js' });
let data = null;
for (let i = 0; i < WAIT / 250; i++) {
  data = await pg.evaluate(() => window.__PROBE || null);
  if (data) break;
  await new Promise(r => setTimeout(r, 250));
}
if (data && data.shots) {
  data.shots.forEach((s, i) => fs.writeFileSync(OUT + '-' + i + '.png', Buffer.from(s.split(',')[1], 'base64')));
  const n = data.shots.length;
  delete data.shots;
  data.shotCount = n;
}
console.log('PROBE', JSON.stringify(data));
console.log('ERRS', JSON.stringify(errs.slice(0, 6)));
await b.close(); srv.close();

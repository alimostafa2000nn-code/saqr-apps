import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const ROOT = 'www';
const MIME = { '.js': 'application/javascript', '.json': 'application/json', '.glb': 'model/gltf-binary', '.png': 'image/png', '.jpg': 'image/jpeg', '.ogg': 'audio/ogg', '.css': 'text/css', '.html': 'text/html' };
const srv = http.createServer((q, r) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  const p = path.join(ROOT, u === '/' ? 'index.html' : u);
  fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }); r.end(d); });
}).listen(0);
const port = srv.address().port;
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const pg = await b.newPage();
await pg.setViewport({ width: 540, height: 540, deviceScaleFactor: 1 });
const errs = []; pg.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
await pg.goto('http://localhost:' + port + '/__blank.html', { waitUntil: 'domcontentloaded', timeout: 120000 });
await pg.addScriptTag({ path: '/tmp/heads.bundle.js' });
await pg.waitForFunction('window.__HEADS && window.__HEADS.ready', { timeout: 120000 });
const el = await pg.$('canvas');
const skins = process.argv[2] ? [process.argv[2]] : ['desert'];
const out = '/downloads/heads';
fs.mkdirSync(out, { recursive: true });
const info = [];
for (const sk of skins) {
  for (let i = 0; i < 20; i++) {
    const r = await pg.evaluate((i, sk) => window.__HEADS.render(i, sk), i, sk);
    await new Promise(x => setTimeout(x, 50));
    await el.screenshot({ path: `${out}/${String(i + 1).padStart(2, '0')}-${sk}.png` });
    if (sk === skins[0]) info.push({ n: i + 1, vis: (r && r.vis) || r });
  }
}
console.log(JSON.stringify(info));
console.log('ERRS', JSON.stringify(errs.slice(0, 3)));
await b.close(); srv.close();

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
await pg.setViewport({ width: 340, height: 340, deviceScaleFactor: 1 });
const errs = []; pg.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
await pg.goto('http://localhost:' + port + '/__blank.html', { waitUntil: 'domcontentloaded', timeout: 120000 });
await pg.addScriptTag({ path: '/tmp/cards.bundle.js' });
await pg.waitForFunction('window.__CARDS && (window.__CARDS.ok || window.__CARDS.err)', { timeout: 120000 });
const out = 'www/assets/chars/cards';
fs.mkdirSync(out, { recursive: true });
const el = await pg.$('canvas');
const ids = await pg.evaluate(() => (window.__CHARS, undefined));
const list = await pg.evaluate(() => (window.__CARDS ? null : null));
const variants = JSON.parse(fs.readFileSync('www/assets/chars/variants.json', 'utf8')).variants;
const skins = ['desert', 'night', 'city'];
for (const sk of skins) {
  for (let i = 0; i < variants.length; i++) {
    const r = await pg.evaluate((i, sk) => window.__CARDS.render(i, sk), i, sk);
    if (r !== 'ok') { console.log('fail', i, sk, r); continue; }
    await new Promise(r2 => setTimeout(r2, 60));
    await el.screenshot({ path: `${out}/${variants[i].id}-${sk}.png` });
  }
  console.log('done', sk);
}
console.log('ERRS', JSON.stringify(errs.slice(0, 5)));
await b.close(); srv.close();

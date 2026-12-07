// الهارنيس الرسمي — شغّله من جذر الريبو:  node saqr-harness.mjs <port>
// بيعمل سيرفر على www/ ويفتح صفحة واحدة بس، ويستنى window.__START_MATCH، وبعدها بينادي ماتش.
import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';

const PORT = Number(process.argv[2] || 8831);
const MAP  = process.argv[3] || 'map_classic_falcon';
const BOTS = Number(process.argv[4] || 4);
const root = path.resolve('www');
const types = {'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css',
  '.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json',
  '.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};

const srv = http.createServer((q, r) => {
  let u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') u = '/index.html';
  const f = path.join(root, u);
  fs.readFile(f, (e, d) => {
    if (e) { r.writeHead(404); r.end('x'); return; }
    r.writeHead(200, {'content-type': types[path.extname(f)] || 'application/octet-stream'}); r.end(d);
  });
});
await new Promise(res => srv.listen(PORT, res));

const b = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  protocolTimeout: 180000,
  args: ['--no-sandbox', '--disable-dev-shm-usage',
         '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
         '--window-size=900,500']
});
const p = await b.newPage();
const errs = [];
p.on('pageerror', e => errs.push('pageerror: ' + String(e).slice(0, 120)));
p.on('error', e => errs.push('CRASH: ' + String(e).slice(0, 120)));   // ← ده اللي بيمسك موت الـrenderer
p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 120)); });
p.on('requestfailed', r => errs.push('404?: ' + r.url().slice(-50)));

const t0 = Date.now();
await p.goto(`http://127.0.0.1:${PORT}/index.html`, { waitUntil: 'load', timeout: 60000 });
// مفتاح القياس: الهوك مش موجود قبل ما البوت يخلص (~36s على جهاز بطيء)
await p.waitForFunction('window.__START_MATCH', { timeout: 120000, polling: 500 });
const bootMs = Date.now() - t0;
const t1 = Date.now();
const start = await p.evaluate(async (m, n) =>
  await Promise.race([window.__START_MATCH(m, { bots: n, botSide: 'both' }), new Promise(r => setTimeout(() => r('TIMEOUT'), 90000))]), MAP, BOTS);
const startMs = Date.now() - t1;
await new Promise(r => setTimeout(r, 10000));   // ١٠ ثواني بعد live — الوصفة الرسمية
const at10 = await p.evaluate(() => { const B = window.__BOTS ? window.__BOTS() : []; const me = B.filter(b=>b.team===0).length, vs = B.filter(b=>b.team!==0).length; return { calls: window.__CALLS(), bots: B.length, team0: me, team1: vs, vis: B.filter(b=>b.vis).length }; });
console.log(JSON.stringify({ bootMs, start, startMs, at10, errs: errs.slice(0, 6) }, null, 1));
await b.close(); srv.close();

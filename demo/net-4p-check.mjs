/* ٤ صفحات في متصفح حقيقي على نفس الغرفة: الحركة + الصوت + كل واحد شايف التلاتة */
import puppeteer from 'puppeteer-core';
import http from 'http';
import fs from 'fs';
import path from 'path';

const WWW = '/downloads/maydan/www';
const srv = http.createServer((q, r) => {
  const u = q.url.split('?')[0];
  const p = path.join(WWW, u === '/' ? 'index.html' : decodeURIComponent(u));
  fs.readFile(p, (e, d) => {
    if (e) { r.writeHead(404); r.end(); return; }
    const ext = path.extname(p);
    const t = { '.js': 'application/javascript', '.json': 'application/json', '.html': 'text/html', '.css': 'text/css' }[ext] || 'application/octet-stream';
    r.writeHead(200, { 'Content-Type': t }); r.end(d);
  });
}).listen(8779);
const t0 = Date.now();
const log = (...a) => console.log('[' + ((Date.now() - t0) / 1000).toFixed(1) + 's]', ...a);
const b = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome', headless: 'new',
  args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
    '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream',
    '--autoplay-policy=no-user-gesture-required', '--mute-audio'],
});
const errs = {};
const pages = {};
for (const [tag, q] of [['A', 'host'], ['B', 'client'], ['C', 'client'], ['D', 'client']]) {
  const pg = await b.newPage();
  errs[tag] = [];
  await pg.setViewport({ width: 640, height: 360 });
  pg.on('pageerror', e => errs[tag].push('ERR ' + e.message));
  pg.on('console', m => { if (m.type() === 'error') errs[tag].push(m.text().slice(0, 140)); });
  await pg.evaluateOnNewDocument(() => { try { localStorage.setItem('maydan_gfx', 'low'); } catch (e) {} });
  await pg.goto('http://localhost:8779/?net=loop&role=' + q + '&room=demo4', { waitUntil: 'domcontentloaded', timeout: 90000 });
  pages[tag] = pg;
}
const ev = async (pg, expr) => { try { return await pg.evaluate(expr); } catch (e) { return 'EVALERR ' + e.message; } };
let all4 = false;
for (let i = 0; i < 50; i++) {
  await new Promise(r => setTimeout(r, 2000));
  const counts = [];
  for (const t of ['A', 'B', 'C', 'D']) counts.push(await ev(pages[t], 'window.__NET ? window.__NET.state().count : -1'));
  if (i % 5 === 0) log('counts', JSON.stringify(counts));
  if (counts.every(c => c === 4)) { all4 = true; log('كلهم في الغرفة: 4'); break; }
}
log('all4', all4);
log('A players', JSON.stringify(await ev(pages.A, 'window.__NET.state().players.map(p=>({id:p.id,n:p.name,tm:p.team}))')));
log('A remotes', await ev(pages.A, 'window.__NET.remotes().length'));
log('D remotes', await ev(pages.D, 'window.__NET.remotes().length'));
for (const t of ['A', 'B', 'C', 'D']) await ev(pages[t], "window.__NET.voiceMode('all')");
await new Promise(r => setTimeout(r, 500));
await ev(pages.A, 'window.__NET.talk(true)');
await new Promise(r => setTimeout(r, 2000));
await ev(pages.A, 'window.__NET.talk(false)');
log('voiceIn B/C/D', await ev(pages.B, 'window.__NET.state().voiceIn'), await ev(pages.C, 'window.__NET.state().voiceIn'), await ev(pages.D, 'window.__NET.state().voiceIn'));
log('A voiceOut', await ev(pages.A, 'window.__NET.state().voiceOut'));
log('errors', JSON.stringify(errs));
await b.close(); srv.close();
process.exit(0);

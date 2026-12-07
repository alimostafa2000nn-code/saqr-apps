/* الاسم الحقيقي ولون الفريق بيوصلوا للباقي؟ صفحتين في متصفح حقيقي */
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
}).listen(8781);
const t0 = Date.now();
const log = (...a) => console.log('[' + ((Date.now() - t0) / 1000).toFixed(1) + 's]', ...a);
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new',
  args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
    '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--autoplay-policy=no-user-gesture-required', '--mute-audio'] });
async function mk(tag, q, name) {
  const pg = await b.newPage();
  await pg.setViewport({ width: 640, height: 360 });
  await pg.evaluateOnNewDocument(n => {
    try {
      localStorage.setItem('maydan_player_v1', JSON.stringify({ name: n, glyph: 0, color: '#0a84ff' }));
      localStorage.setItem('maydan_gfx', 'low');
    } catch (e) {}
  }, name);
  await pg.goto('http://localhost:8781/' + q, { waitUntil: 'domcontentloaded', timeout: 90000 });
  return pg;
}
const A = await mk('A', '?net=loop&role=host&room=nm', 'علي');
const B = await mk('B', '?net=loop&role=client&room=nm', 'محمد');
const ev = async (pg, e) => { try { return await pg.evaluate(e); } catch (x) { return 'ERR ' + x.message; } };
for (let i = 0; i < 45; i++) {
  await new Promise(r => setTimeout(r, 2000));
  const c = await ev(A, 'window.__NET ? window.__NET.state().count : -1');
  if (c >= 2) { log('in room', c); break; }
}
log('myName A', await ev(A, '__NET.myName()'), 'B', await ev(B, '__NET.myName()'));
log('A players', JSON.stringify(await ev(A, '__NET.state().players.map(p=>({id:p.id,n:p.name,tm:p.team}))')));
log('B players', JSON.stringify(await ev(B, '__NET.state().players.map(p=>({id:p.id,n:p.name,tm:p.team}))')));
log('A remotes', JSON.stringify(await ev(A, '__NET.remotes().map(r=>({id:r.id,name:r.name,team:r.team}))')));
log('B remotes', JSON.stringify(await ev(B, '__NET.remotes().map(r=>({id:r.id,name:r.name,team:r.team}))')));
log('tagPx A->1', await ev(A, '__NET.tagPx(1)'), 'tagPx B->0', await ev(B, '__NET.tagPx(0)'));

/* اختيار الفريق الحر: B بيغيّر فريقه لأحمر بعد ما دخل */
log('B teamPick(1)', await ev(B, '__NET.teamPick(1)'));
await new Promise(r => setTimeout(r, 800));
log('A players after', JSON.stringify(await ev(A, '__NET.state().players.map(p=>({id:p.id,n:p.name,tm:p.team}))')));
log('A remotes after', JSON.stringify(await ev(A, '__NET.remotes().map(r=>({id:r.id,name:r.name,team:r.team}))')));
log('tagPx A->1 after', await ev(A, '__NET.tagPx(1)'));
log('B myTeam', await ev(B, '__NET.team()'), 'badge', await ev(B, "window.__NET.ui().badge.textContent"));
await b.close(); srv.close(); process.exit(0);

import puppeteer from 'puppeteer-core';
import http from 'http';
import fs from 'fs';
import path from 'path';
const WWW = '/downloads/maydan/www', OUT = '/downloads/netdemo';
fs.mkdirSync(OUT, { recursive: true });
const srv = http.createServer((q, r) => {
  const u = q.url.split('?')[0];
  const p = path.join(WWW, u === '/' ? 'index.html' : decodeURIComponent(u));
  fs.readFile(p, (e, d) => {
    if (e) { r.writeHead(404); r.end(); return; }
    const ext = path.extname(p);
    const t = { '.js': 'application/javascript', '.json': 'application/json', '.html': 'text/html', '.css': 'text/css' }[ext] || 'application/octet-stream';
    r.writeHead(200, { 'Content-Type': t }); r.end(d);
  });
}).listen(8785);
const t0 = Date.now();
const log = (...a) => console.log('[' + ((Date.now() - t0) / 1000).toFixed(1) + 's]', ...a);
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new',
  args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
    '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--autoplay-policy=no-user-gesture-required', '--mute-audio'] });
async function mk(q, name) {
  const pg = await b.newPage();
  await pg.setViewport({ width: 720, height: 420 });
  await pg.evaluateOnNewDocument(n => {
    try { localStorage.setItem('maydan_player_v1', JSON.stringify({ name: n, glyph: 0, color: '#0a84ff' }));
      localStorage.setItem('maydan_gfx', 'low'); localStorage.removeItem('maydan_mic_off'); } catch (e) {}
  }, name);
  await pg.goto('http://localhost:8785/' + q, { waitUntil: 'domcontentloaded', timeout: 90000 });
  return pg;
}
const A = await mk('?net=loop&role=host&room=diag', 'علي');
const B = await mk('?net=loop&role=client&room=diag', 'محمد');
const ev = async (pg, e) => { try { return await pg.evaluate(e); } catch (x) { return 'ERR ' + x.message; } };
for (let i = 0; i < 45; i++) { await new Promise(r => setTimeout(r, 2000)); if ((await ev(A, 'window.__NET ? window.__NET.state().count : -1')) >= 2) { log('in room'); break; } }
await ev(A, "__NET.mic('team')"); await ev(B, "__NET.mic('all')");
await new Promise(r => setTimeout(r, 600));
log('A room players', JSON.stringify(await ev(A, 'window.__NET.state().players.map(p=>({id:p.id,mode:p.mode,team:p.team}))')));
log('B room players', JSON.stringify(await ev(B, 'window.__NET.state().players.map(p=>({id:p.id,mode:p.mode,team:p.team}))')));
await ev(B, 'window.__NET.talk(true)');
await new Promise(r => setTimeout(r, 1800));
await ev(B, 'window.__NET.talk(false)');
log('B voiceOut', await ev(B, 'window.__NET.state().voiceOut'), 'A voiceIn', await ev(A, 'window.__NET.state().voiceIn'));
log('A roomStats', JSON.stringify(await ev(A, '__NET.roomStats()')));
log('A remotes', JSON.stringify(await ev(A, '__NET.remotes().map(r=>({id:r.id,x:r.x,z:r.z}))')));
log('A state', JSON.stringify(await ev(A, '(()=>{const s=__NET.state();return {role:s.role,myId:s.myId,voiceMode:s.voiceMode,voiceRx:s.voiceRx,voiceIn:s.voiceIn}})()')));
log('B state', JSON.stringify(await ev(B, '(()=>{const s=__NET.state();return {role:s.role,myId:s.myId,voiceMode:s.voiceMode,voiceRx:s.voiceRx,voiceIn:s.voiceIn}})()')));
log('B micState', JSON.stringify(await ev(B, '__NET.micState()')));
/* صورة: نحاول fromSurface:false */
await ev(A, "__NET.micMenu(true)");
await new Promise(r => setTimeout(r, 300));
const shot = async (pg, f, opts) => Promise.race([
  pg.screenshot(Object.assign({ path: path.join(OUT, f) }, opts || {})).then(() => 'ok').catch(e => 'err ' + e.message.slice(0, 60)),
  new Promise(r => setTimeout(() => r('timeout'), 22000)),
]);
await ev(A, "(()=>{try{document.querySelectorAll('canvas').forEach(c=>c.remove())}catch(e){}return 1})()");
await new Promise(r => setTimeout(r, 400));
log('shot plain', await shot(A, 'mic-button-menu.png', { fromSurface: false, captureBeyondViewport: false }));
await b.close(); srv.close(); process.exit(0);

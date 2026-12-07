/* زرار المايك: الحالة، القايمة، الكتم الحقيقي، والتوجيه بين لاعبين */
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
}).listen(8783);
const t0 = Date.now();
const log = (...a) => console.log('[' + ((Date.now() - t0) / 1000).toFixed(1) + 's]', ...a);
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new',
  args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
    '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--autoplay-policy=no-user-gesture-required', '--mute-audio'] });
async function mk(q, name, team) {
  const pg = await b.newPage();
  await pg.setViewport({ width: 720, height: 420 });
  await pg.evaluateOnNewDocument((n, tm) => {
    try {
      localStorage.setItem('maydan_player_v1', JSON.stringify({ name: n, glyph: 0, color: '#0a84ff' }));
      localStorage.setItem('maydan_gfx', 'low');
      localStorage.setItem('maydan_net_team', tm);
      localStorage.removeItem('maydan_mic_off');
    } catch (e) {}
  }, name, team);
  await pg.goto('http://localhost:8783/' + q, { waitUntil: 'domcontentloaded', timeout: 90000 });
  return pg;
}
const A = await mk('?net=loop&role=host&room=mic', 'علي', 'green');
const B = await mk('?net=loop&role=client&room=mic', 'محمد', 'green');
const ev = async (pg, e) => { try { return await pg.evaluate(e); } catch (x) { return 'ERR ' + x.message; } };
for (let i = 0; i < 45; i++) {
  await new Promise(r => setTimeout(r, 2000));
  if ((await ev(A, 'window.__NET ? window.__NET.state().count : -1')) >= 2) { log('in room'); break; }
}
const talk = async (pg, ms) => { await ev(pg, 'window.__NET.talk(true)'); await new Promise(r => setTimeout(r, ms)); await ev(pg, 'window.__NET.talk(false)'); };

log('mic A', JSON.stringify(await ev(A, '__NET.micState()')));
log('button A', JSON.stringify(await ev(A, "(()=>{const m=window.__NET.ui().micBtn;return {text:m.textContent,display:m.style.display,bg:m.style.background}})()")));
log('menu rows', JSON.stringify(await ev(A, "(()=>{window.__NET.micMenu(true);const mm=window.__NET.ui().micMenu;return {display:mm.style.display,rows:[...mm.children].map(c=>c.textContent.trim())}})()")));

/* التوجيه: A على الفريق و B على الكل */
await ev(A, "__NET.mic('team')");
await ev(B, "__NET.mic('all')");
await new Promise(r => setTimeout(r, 500));
let inB = await ev(B, 'window.__NET.state().voiceIn');
await talk(A, 1500);
let inB2 = await ev(B, 'window.__NET.state().voiceIn');
log('A(team) -> B(all): voiceIn', inB, '->', inB2);
let inA = await ev(A, 'window.__NET.state().voiceIn');
await talk(B, 1500);
let inA2 = await ev(A, 'window.__NET.state().voiceIn');
log('B(all) -> A(team): voiceIn', inA, '->', inA2);

/* الكتم الحقيقي */
log('B mic before mute', JSON.stringify(await ev(B, '__NET.micState()')));
await ev(B, "__NET.mic('off')");
await new Promise(r => setTimeout(r, 400));
log('B mic after mute', JSON.stringify(await ev(B, '__NET.micState()')));
const aBefore = await ev(A, 'window.__NET.state().voiceIn');
await talk(B, 1500);
const aAfter = await ev(A, 'window.__NET.state().voiceIn');
log('A voiceIn while B muted', aBefore, '->', aAfter);
log('B label', await ev(B, "__NET.micState().label"));

/* صورة الزرار والقايمة */
await ev(A, "__NET.micMenu(true)");
await new Promise(r => setTimeout(r, 300));
const shot = async (pg, f) => Promise.race([
  pg.evaluate(() => { try { document.querySelectorAll('canvas').forEach(c => { c.style.visibility = 'hidden'; }); } catch (e) {} })
    .then(() => pg.screenshot({ path: path.join(OUT, f) })).then(() => 'ok').catch(e => 'err ' + e.message),
  new Promise(r => setTimeout(() => r('timeout'), 25000)),
]);
log('shot', await shot(A, 'mic-button-menu.png'));
await b.close(); srv.close(); process.exit(0);

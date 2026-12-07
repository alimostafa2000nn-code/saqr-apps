/* فحص نهائي: التوجيه بين اتنين + الكتم الحقيقي + صورة للزرار والقايمة */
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
}).listen(8787);
const t0 = Date.now();
const log = (...a) => console.log('[' + ((Date.now() - t0) / 1000).toFixed(1) + 's]', ...a);
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new',
  args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
    '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--autoplay-policy=no-user-gesture-required', '--mute-audio'] });
async function mk(q, name, team) {
  const pg = await b.newPage();
  await pg.setViewport({ width: 720, height: 420 });
  await pg.evaluateOnNewDocument((n, tm) => {
    try { localStorage.setItem('maydan_player_v1', JSON.stringify({ name: n, glyph: 0, color: '#0a84ff' }));
      localStorage.setItem('maydan_gfx', 'low'); localStorage.setItem('maydan_net_team', tm);
      localStorage.removeItem('maydan_mic_off'); } catch (e) {}
  }, name, team);
  await pg.goto('http://localhost:8787/' + q, { waitUntil: 'domcontentloaded', timeout: 90000 });
  return pg;
}
const A = await mk('?net=loop&role=host&room=fin', 'علي', 'green');
const B = await mk('?net=loop&role=client&room=fin', 'محمد', 'green');
const ev = async (pg, e) => { try { return await pg.evaluate(e); } catch (x) { return 'ERR ' + x.message; } };
for (let i = 0; i < 45; i++) { await new Promise(r => setTimeout(r, 2000)); if ((await ev(A, 'window.__NET ? window.__NET.state().count : -1')) >= 2) { log('in room'); break; } }
const talk = async (pg, ms) => { await ev(pg, 'window.__NET.talk(true)'); await new Promise(r => setTimeout(r, ms)); await ev(pg, 'window.__NET.talk(false)'); };

await ev(A, "__NET.mic('team')"); await ev(B, "__NET.mic('all')");
await new Promise(r => setTimeout(r, 600));
let x = await ev(B, 'window.__NET.state().voiceIn'); await talk(A, 1500);
log('A(team) -> B(all) voiceIn', x, '->', await ev(B, 'window.__NET.state().voiceIn'));
x = await ev(A, 'window.__NET.state().voiceIn'); await talk(B, 1500);
log('B(all) -> A(team) voiceIn', x, '->', await ev(A, 'window.__NET.state().voiceIn'));
log('A micState', JSON.stringify(await ev(A, '__NET.micState()')), 'B', JSON.stringify(await ev(B, '__NET.micState()')));
await ev(B, "__NET.mic('off')"); await new Promise(r => setTimeout(r, 400));
log('B after mute', JSON.stringify(await ev(B, '__NET.micState()')));
x = await ev(A, 'window.__NET.state().voiceIn'); await talk(B, 1500);
log('A voiceIn while B muted', x, '->', await ev(A, 'window.__NET.state().voiceIn'));
await ev(B, "__NET.mic('team')"); await new Promise(r => setTimeout(r, 400));
x = await ev(A, 'window.__NET.state().voiceIn'); await talk(B, 1500);
log('B unmuted team -> A voiceIn', x, '->', await ev(A, 'window.__NET.state().voiceIn'));

/* صورة: نشيل الكانفس الأول (الريندرر هنا بطيء) ونجرب CDP */
await ev(A, "__NET.micMenu(true)");
await new Promise(r => setTimeout(r, 400));
const cdpShot = async () => {
  try {
    const c = await A.createCDPSession();
    await A.evaluate(() => { try { document.querySelectorAll('canvas').forEach(c => c.remove()); } catch (e) {} });
    await new Promise(r => setTimeout(r, 500));
    const r = await Promise.race([c.send('Page.captureScreenshot', { format: 'png', fromSurface: false, captureBeyondViewport: false }), new Promise(rr => setTimeout(() => rr(null), 20000))]);
    if (!r || !r.data) return 'timeout';
    fs.writeFileSync(path.join(OUT, 'mic-button-menu.png'), Buffer.from(r.data, 'base64'));
    return 'ok';
  } catch (e) { return 'err ' + String(e.message).slice(0, 80); }
};
log('shot', await cdpShot());
await b.close(); srv.close(); process.exit(0);

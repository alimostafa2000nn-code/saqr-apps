/* لو اللعبة راحت في الخلفية (الويب فيو اتجمد): الصوت بيفضل شغال ولا بيقف؟ */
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
}).listen(8791);
const t0 = Date.now();
const log = (...a) => console.log('[' + ((Date.now() - t0) / 1000).toFixed(1) + 's]', ...a);
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new',
  args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
    '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--autoplay-policy=no-user-gesture-required', '--mute-audio'] });
async function mk(q, name) {
  const pg = await b.newPage();
  await pg.setViewport({ width: 640, height: 360 });
  await pg.evaluateOnNewDocument(n => {
    try { localStorage.setItem('maydan_player_v1', JSON.stringify({ name: n, glyph: 0, color: '#0a84ff' }));
      localStorage.setItem('maydan_gfx', 'low'); localStorage.removeItem('maydan_mic_off'); } catch (e) {}
  }, name);
  await pg.goto('http://localhost:8791/' + q, { waitUntil: 'domcontentloaded', timeout: 90000 });
  return pg;
}
const A = await mk('?net=loop&role=host&room=bg', 'علي');
const B = await mk('?net=loop&role=client&room=bg', 'محمد');
const ev = async (pg, e) => { try { return await pg.evaluate(e); } catch (x) { return 'ERR ' + x.message; } };
for (let i = 0; i < 45; i++) { await new Promise(r => setTimeout(r, 2000)); if ((await ev(A, 'window.__NET ? window.__NET.state().count : -1')) >= 2) break; }
await ev(A, "__NET.mic('all')"); await ev(B, "__NET.mic('all')");
await new Promise(r => setTimeout(r, 500));
await ev(B, 'window.__NET.talk(true)');
const sample = async ms => { const a = await ev(A, 'window.__NET.state().voiceIn'); await new Promise(r => setTimeout(r, ms)); const c = await ev(A, 'window.__NET.state().voiceIn'); return c - a; };
log('B talking, A voiceIn/sample', await sample(2000), 'frames in 2s');
const cdp = await B.createCDPSession();
try { await cdp.send('Page.setWebLifecycleState', { state: 'frozen' }); log('B frozen'); } catch (e) { log('freeze err', String(e.message).slice(0, 60)); }
await new Promise(r => setTimeout(r, 1500));
log('during freeze: A got', await sample(2500), 'frames in 2.5s; B micState', JSON.stringify(await ev(B, '__NET.micState()')).slice(0, 120));
try { await cdp.send('Page.setWebLifecycleState', { state: 'active' }); log('B active again'); } catch (e) { log('unfreeze err', String(e.message).slice(0, 60)); }
await new Promise(r => setTimeout(r, 1000));
log('after resume: A got', await sample(2000), 'frames in 2s; B talking', await ev(B, 'window.__NET.state().talking'));
await b.close(); srv.close(); process.exit(0);

/* عرض/اختبار اللعب الجماعي على المتصفح: صفحتين على نفس الغرفة، مايك وهمي.
   node demo/net-demo.mjs [outdir]  */
import puppeteer from 'puppeteer-core';
import http from 'http';
import fs from 'fs';
import path from 'path';

const OUT = process.argv[2] || '/downloads/netdemo';
fs.mkdirSync(OUT, { recursive: true });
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
}).listen(8777);

const t0 = Date.now();
const log = (...a) => console.log('[' + ((Date.now() - t0) / 1000).toFixed(1) + 's]', ...a);

const b = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome', headless: 'new',
  args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
    '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream',
    '--autoplay-policy=no-user-gesture-required', '--mute-audio'],
});

const errs = { A: [], B: [] };
async function mk(tag, q) {
  const pg = await b.newPage();
  await pg.setViewport({ width: 800, height: 450 });
  pg.on('console', m => { const t = m.type(); if (t === 'error') errs[tag].push(m.text().slice(0, 160)); });
  pg.on('pageerror', e => errs[tag].push('ERR ' + e.message));
  await pg.evaluateOnNewDocument(() => { try { localStorage.setItem('maydan_gfx', 'low'); } catch (e) {} });
  await pg.goto('http://localhost:8777/' + q, { waitUntil: 'domcontentloaded' });
  return pg;
}

const [A, B] = await Promise.all([
  mk('A', '?net=loop&role=host&room=demo'),
  mk('B', '?net=loop&role=client&room=demo'),
]);
log('pages opened');

const booted = async pg => { try { const r = await pg.evaluate(() => (window.__BOOT ? window.__BOOT() : null)); return !!(r && r.map); } catch (e) { return false; } };
const inRoom = async pg => { try { const s = await pg.evaluate(() => (window.__NET ? window.__NET.state() : null)); return !!(s && s.count >= 2); } catch (e) { return false; } };
for (let i = 0; i < 40; i++) {
  await new Promise(r => setTimeout(r, 2000));
  const [a, room] = [await booted(A), (await inRoom(A)) && (await inRoom(B))];
  if (i % 5 === 0) log('boot', a, 'room', room);
  if (a && room) { log('ready: A booted, both in room'); break; }
}

const ev = async (pg, expr) => { try { return await pg.evaluate(expr); } catch (e) { return 'EVALERR ' + e.message; } };
log('A net', JSON.stringify(await ev(A, 'window.__NET ? window.__NET.state() : "none"')));
log('B net', JSON.stringify(await ev(B, 'window.__NET ? window.__NET.state() : "none"')));

// نقفل شاشة أول تشغيل (اسم اللاعب) على الصفحتين
const dismiss = async pg => {
  const r = await pg.evaluate(() => {
    const els = [...document.querySelectorAll('div,button')];
    const b = els.find(e => (e.textContent || '').trim() === 'ابدأ التدريب');
    if (b) { b.click(); return 'clicked'; }
    return 'notfound';
  });
  return r;
};
log('dismiss A', await dismiss(A), 'B', await dismiss(B));
await new Promise(r => setTimeout(r, 1200));
await ev(A, '(()=>{try{__T.P.x=4;__T.P.z=4}catch(e){}return 1})()');

// نفصل اللاعبين: A عند (4,4) وB قدامه
await ev(A, '(()=>{const P=__T.P;P.x=4;P.z=4;P.yaw=Math.PI;return 1})()');
await ev(B, '(()=>{const P=__T.P;P.x=4;P.z=8.5;P.yaw=0;return 1})()');
for (let i = 0; i < 1; i++) {
  await new Promise(r => setTimeout(r, 1500));
  const ra = await ev(A, '__NET.remotes().length');
  log('A remotes n', ra, JSON.stringify(await ev(A, '__NET.debug()')));
  if (ra >= 1) break;
}
log('REG', JSON.stringify(await ev(A, '(()=>{try{const m=window.__REG.get("netplay");return {keys:Object.keys(m), hasUpd:typeof m.update}}catch(e){return String(e)}})()')));
log('A remotes', JSON.stringify(await ev(A, '__NET.remotes()')));
log('B remotes', JSON.stringify(await ev(B, '__NET.remotes()')));

// A يتكلم (المايك الوهمي بيطلّع نغمة) — B لازم يستقبل
await ev(A, 'window.__NET.talk(true)');
await new Promise(r => setTimeout(r, 1500));
await ev(A, 'window.__NET.talk(false)');
log('A voiceOut', await ev(A, 'window.__NET.state().voiceOut'));
log('B voiceIn', await ev(B, 'window.__NET.state().voiceIn'));

await new Promise(r => setTimeout(r, 250));
const shot = (pg, f) => Promise.race([pg.screenshot({ path: path.join(OUT, f) }), new Promise(r => setTimeout(r, 6000))]);
await shot(A, 'A-sees-B.png');
await shot(B, 'B-sees-A.png');
await ev(A, 'window.__NET.panel(true)');
await new Promise(r => setTimeout(r, 250));
await A.screenshot({ path: path.join(OUT, 'A-panel.png') });
log('shots saved');
log('A errors', JSON.stringify(errs.A.slice(0, 6)));
log('B errors', JSON.stringify(errs.B.slice(0, 6)));
await b.close(); srv.close();
process.exit(0);

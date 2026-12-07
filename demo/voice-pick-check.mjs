/* فحص واجهة «مختار» في متصفح حقيقي: القايمة بتبني؟ التوجيه بيشتغل؟ */
import puppeteer from 'puppeteer-core';
import http from 'http';
import fs from 'fs';
import path from 'path';

const OUT = '/downloads/netdemo';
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
}).listen(8778);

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
  pg.on('console', m => { if (m.type() === 'error') errs[tag].push(m.text().slice(0, 200)); });
  pg.on('pageerror', e => errs[tag].push('ERR ' + e.message));
  await pg.goto('http://localhost:8778/' + q, { waitUntil: 'domcontentloaded' });
  return pg;
}
const [A, B] = await Promise.all([mk('A', '?net=loop&role=host&room=demo'), mk('B', '?net=loop&role=client&room=demo')]);
const ev = async (pg, expr) => { try { return await pg.evaluate(expr); } catch (e) { return 'EVALERR ' + e.message; } };

for (let i = 0; i < 40; i++) {
  await new Promise(r => setTimeout(r, 2000));
  const st = await ev(A, 'window.__NET ? window.__NET.state().count : -1');
  if (st >= 2) { log('both in room, count', st); break; }
}
log('A state', JSON.stringify(await ev(A, 'window.__NET.state()')).slice(0, 240));

// A على وضع «مختار» + فتح البانل
log('mode', await ev(A, "window.__NET.voiceMode('pick')"));
await ev(A, 'window.__NET.panel(true)');
await new Promise(r => setTimeout(r, 400));
const rows = await ev(A, `(()=>{const pb=window.__NET.ui().pickBox;return {display:pb.style.display, rows:[...pb.children].map(c=>c.textContent.trim())}})()`);
log('pickBox', JSON.stringify(rows));

// نعلّم على أول لاعب في القايمة (هو B)
const clicked = await ev(A, `(()=>{const pb=window.__NET.ui().pickBox;const r=[...pb.children].slice(1).find(c=>c.textContent.includes('✅')||c.textContent.includes('⬜'));if(!r)return 'none';r.click();return r.textContent.trim()})()`);
await new Promise(r => setTimeout(r, 400));
log('clicked', clicked);
log('A picks', JSON.stringify(await ev(A, 'window.__NET.state().players.map(p=>({id:p.id,name:p.name,mode:p.mode,picks:p.picks}))')));
const rows2 = await ev(A, `(()=>{const pb=window.__NET.ui().pickBox;return [...pb.children].map(c=>c.textContent.trim())})()`);
log('pickBox after', JSON.stringify(rows2));

// A يتكلم والباقي مختار → B لازم يسمع
await ev(A, 'window.__NET.talk(true)');
await new Promise(r => setTimeout(r, 1500));
await ev(A, 'window.__NET.talk(false)');
const in1 = await ev(B, 'window.__NET.state().voiceIn');
log('B voiceIn (مختار)', in1);

// نشيل الاختيار → B ما يسمعش
await ev(A, 'window.__NET.setPicks([])');
await new Promise(r => setTimeout(r, 300));
await ev(A, 'window.__NET.talk(true)');
await new Promise(r => setTimeout(r, 1500));
await ev(A, 'window.__NET.talk(false)');
const in2 = await ev(B, 'window.__NET.state().voiceIn');
log('B voiceIn (فاضي)', in2);

const shot = (pg, f) => Promise.race([pg.screenshot({ path: path.join(OUT, f) }), new Promise(r => setTimeout(() => r('timeout'), 8000))]);
log('shot', await shot(A, 'A-voice-pick.png'));
log('A errors', JSON.stringify(errs.A.slice(0, 5)));
log('B errors', JSON.stringify(errs.B.slice(0, 5)));
await b.close(); srv.close();
process.exit(0);

/* صورة الزرار والقايمة: بناخد الـDOM الحقيقي من اللعبة ونرسمه في صفحة خفيفة
   (الريندرر هنا مش قادر يصور المشهد ثلاثي الأبعاد — الصفحة الخفيفة بتشتغل). */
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
}).listen(8789);
const t0 = Date.now();
const log = (...a) => console.log('[' + ((Date.now() - t0) / 1000).toFixed(1) + 's]', ...a);
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new',
  args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
    '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--autoplay-policy=no-user-gesture-required', '--mute-audio'] });
const A = await b.newPage();
await A.setViewport({ width: 720, height: 420 });
await A.evaluateOnNewDocument(() => {
  try { localStorage.setItem('maydan_player_v1', JSON.stringify({ name: 'علي', glyph: 0, color: '#0a84ff' }));
    localStorage.setItem('maydan_gfx', 'low'); localStorage.removeItem('maydan_mic_off'); } catch (e) {}
});
await A.goto('http://localhost:8789/?net=loop&role=host&room=shot', { waitUntil: 'domcontentloaded', timeout: 90000 });
const ev = async (pg, e) => { try { return await pg.evaluate(e); } catch (x) { return 'ERR ' + x.message; } };
for (let i = 0; i < 45; i++) { await new Promise(r => setTimeout(r, 2000)); if (await ev(A, '!!(window.__NET && window.__NET.state().role)')) break; }
log('room up', await ev(A, 'window.__NET.state().role'));
await ev(A, "__NET.micMenu(true)");
await new Promise(r => setTimeout(r, 500));
const dom = await ev(A, `(()=>{const u=window.__NET.ui();return {btn:u.micBtn.outerHTML, menu:u.micMenu.outerHTML, label:u.micBtn.textContent}})()`);
log('dom', typeof dom, 'data-hud=', await ev(A, "window.__NET.ui().micBtn.getAttribute('data-hud')"), 'kind=', await ev(A, '__NET.micState().kind'), 'hud=', await ev(A, '__NET.micState().hud'), 'text=', JSON.stringify(await ev(A, 'window.__NET.ui().micBtn.textContent')));
const page = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
body{margin:0;background:linear-gradient(160deg,#3a4a3f,#1b2420 60%,#12181a);font-family:Cairo,system-ui,sans-serif}
.hud{position:relative;width:720px;height:420px}
.hint{position:absolute;right:24px;top:24px;color:#ffffffaa;font-size:13px}
.badge{position:absolute;right:10px;top:52px;width:40px;height:40px;border-radius:50%;background:#0009;border:1px solid #fff5;color:#fff;display:flex;align-items:center;justify-content:center;font-size:19px}
.fix{position:absolute}
</style></head><body><div class="hud">
<div class="badge">👥</div>
<div class="hint">زرار المايك (يمين) والقايمة بتاعته</div>
<div class="fix" style="left:562px;top:100px">${dom.btn.replace('position:fixed', 'position:absolute')}</div>
<div class="fix" style="left:494px;top:150px">${dom.menu.replace('position:fixed', 'position:absolute')}</div>
</div></body></html>`;
fs.writeFileSync(path.join(OUT, 'mic-ui.html'), page);
const P = await b.newPage();
await P.setViewport({ width: 720, height: 420, deviceScaleFactor: 2 });
await P.setContent(page, { waitUntil: 'domcontentloaded' });
await new Promise(r => setTimeout(r, 300));
const r = await Promise.race([P.screenshot({ path: path.join(OUT, 'mic-button-menu.png') }).then(() => 'ok').catch(e => 'err ' + e.message.slice(0, 60)), new Promise(rr => setTimeout(() => rr('timeout'), 15000))]);
log('shot', r);
await b.close(); srv.close(); process.exit(0);

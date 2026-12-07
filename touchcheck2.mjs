import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const srv = http.createServer((q, r) => {
  let u = q.url.split('?')[0];
  let p = path.join('www', u === '/' ? 'index.html' : u);
  fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200); r.end(d); } });
}).listen(8782);
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader','--disable-dev-shm-usage'] });
const pg = await b.newPage(); pg.on('error', e => console.error('PAGE CRASH', e && e.message));
await pg.setViewport({ width: 915, height: 412, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
const errs = [];
pg.on('pageerror', e => { errs.push('pageerror: ' + e.message); console.log('ERR', e.message); });
pg.on('console', m => { if (m.type() === 'error') { errs.push('console: ' + m.text().slice(0, 200)); console.log('CONSOLE', m.text().slice(0, 200)); } });
await pg.evaluateOnNewDocument(() => {
  try {
    localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ step: 0, done: true }));
    localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done: true }));
  } catch (e) {}
});
await pg.goto('http://localhost:8782/?touch');
await pg.waitForFunction("document.title==='ready'", { timeout: 60000 });
console.log('ready');
await pg.evaluate(() => { window.__MENU.setPlayer({ name: 'علي' }); window.__MENU.setCfg({ map: 'map_classic_falcon', bots: 6 }); window.__MENU.startMatch(); });
await new Promise(r => setTimeout(r, 16000));
const d1 = await pg.evaluate(() => {
  const at = (x, y) => { const e = document.elementFromPoint(x, y); return e ? (e.id || e.className || e.tagName) : null; };
  const P = window.__PLAYER.P;
  return { bots: window.__T.botsState().length, pos: [+P.x.toFixed(1), +P.z.toFixed(1)],
    atStick: at(70, 360), atFire: at(700, 360), mm: getComputedStyle(document.getElementById('mm')).display,
    calls: window.__CALLS() };
});
console.log('D1', JSON.stringify(d1));
const cdp = await pg.createCDPSession();
const tp = (x, y, id) => ({ x, y, id, radiusX: 8, radiusY: 8, force: 1 });
await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [tp(70, 360, 1)] });
for (let i = 1; i <= 6; i++) {
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [tp(70, 360 - i * 12, 1)] });
  await new Promise(r => setTimeout(r, 90));
}
const samples = [];
for (let i = 0; i < 5; i++) {
  await new Promise(r => setTimeout(r, 250));
  samples.push(await pg.evaluate(() => { const P = window.__PLAYER.P; return [+P.x.toFixed(1), +P.z.toFixed(1), window.__DBG.keys.KeyW | 0]; }));
}
console.log('SAMPLES', JSON.stringify(samples));
await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
const d2 = await pg.evaluate(() => { const P = window.__PLAYER.P; return { pos: [+P.x.toFixed(1), +P.z.toFixed(1)], keys: window.__DBG.keys.KeyW | 0 }; });
console.log('D2', JSON.stringify(d2));

// بعد رفع الإصبع: هل mid رجع صفر والدراع بيشتغل تاني؟
const midAfter = await pg.evaluate(() => ({ mid: window.__DBG.mid === undefined ? 'noExpose' : window.__DBG.mid, keyW: window.__DBG.keys.KeyW | 0 }));
console.log('MID_AFTER_END', JSON.stringify(midAfter));
await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [tp(70, 360, 2)] });
for (let i = 1; i <= 4; i++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [tp(70, 360 - i * 14, 2)] });
await new Promise(r => setTimeout(r, 300));
const again = await pg.evaluate(() => { const P = window.__PLAYER.P; return { keyW: window.__DBG.keys.KeyW | 0, pos: [+P.x.toFixed(1), +P.z.toFixed(1)] }; });
console.log('SECOND_DRAG', JSON.stringify(again));
await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });

// نضرب نار كتير ونشوف الحلقة بتعيش ولا بتقف
const f1 = await pg.evaluate(() => { try { for (let i = 0; i < 15; i++) window.__T.shoot(); } catch (e) { return 'shootErr:' + e.message; } return window.__CALLS().calls; });
await new Promise(r => setTimeout(r, 1500));
const f2 = await pg.evaluate(() => window.__CALLS().calls);
console.log('FRAMES', f1, f2, 'errs', errs.length);
await pg.screenshot({ path: '/downloads/t-match2.png' });
await b.close(); srv.close();

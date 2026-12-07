import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const srv = http.createServer((q, r) => {
  let u = q.url.split('?')[0];
  let p = path.join('www', u === '/' ? 'index.html' : u);
  fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200); r.end(d); } });
}).listen(8781);
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader','--disable-dev-shm-usage'] });
const pg = await b.newPage(); pg.on('error', e => console.error('PAGE CRASH', e && e.message));
await pg.setViewport({ width: 412, height: 915, hasTouch: true, isMobile: true, deviceScaleFactor: 2.75 });
pg.on('pageerror', e => console.log('ERR', e.message));
pg.on('console', m => { if (m.type() === 'error') console.log('CONSOLE', m.text().slice(0, 160)); });
await pg.evaluateOnNewDocument(() => {
  try {
    localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ step: 0, done: true }));
    localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done: true }));
  } catch (e) {}
});
await pg.goto('http://localhost:8781/?touch');
await pg.waitForFunction("document.title==='ready'", { timeout: 60000 });
console.log('ready');
await pg.evaluate(() => { try { window.__MENU.setCfg({ map: 'map_classic_falcon', bots: 6 }); window.__MENU.startMatch(); } catch (e) {} });
await new Promise(r => setTimeout(r, 14000));
const diag = await pg.evaluate(() => {
  const at = (x, y) => { const e = document.elementFromPoint(x, y); return e ? (e.id || e.className || e.tagName) : null; };
  const vis = id => { const e = document.getElementById(id); if (!e) return 'missing'; const c = getComputedStyle(e); return c.display + '/' + c.visibility + '/z' + c.zIndex + '/pe:' + c.pointerEvents; };
  const P = (window.__PLAYER && window.__PLAYER.P) || {};
  return {
    btnHook: typeof window.__BTN === 'function' ? window.__BTN().layout.length : 'none',
    bots: window.__T && window.__T.botsState ? window.__T.botsState().length : 'n/a',
    pos: [Math.round(P.x * 10) / 10, Math.round(P.z * 10) / 10],
    atStick: at(70, 760), atStick2: at(110, 800), atFire: at(300, 800),
    fr: vis('fr'), tut: vis('tut'), mm: vis('mm'), mset: vis('mset'), tc: vis('tc'), ph: vis('ph'), load: vis('load'), lootbox: vis('lootbox'),
    vmin: Math.round(Math.min(innerWidth, innerHeight)),
    dpr: devicePixelRatio,
  };
});
console.log('DIAG', JSON.stringify(diag));
const cdp = await pg.createCDPSession();
const tp = (x, y, id) => ({ x, y, id, radiusX: 8, radiusY: 8, force: 1 });
await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [tp(70, 760, 1)] });
for (const [x, y] of [[80, 745], [95, 725], [110, 705], [120, 690]]) {
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [tp(x, y, 1)] });
  await new Promise(r => setTimeout(r, 80));
}
await new Promise(r => setTimeout(r, 500));
const mid = await pg.evaluate(() => { const P = window.__PLAYER.P; return { pos: [Math.round(P.x * 10) / 10, Math.round(P.z * 10) / 10], keys: { W: window.__DBG.keys.KeyW, A: window.__DBG.keys.KeyA, S: window.__DBG.keys.KeyS, D: window.__DBG.keys.KeyD } }; });
console.log('DURING', JSON.stringify(mid));
await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
await new Promise(r => setTimeout(r, 300));
const after = await pg.evaluate(() => { const P = window.__PLAYER.P; return { pos: [Math.round(P.x * 10) / 10, Math.round(P.z * 10) / 10] }; });
console.log('AFTER', JSON.stringify(after));
await pg.screenshot({ path: '/downloads/t-match.png' });
await b.close(); srv.close();

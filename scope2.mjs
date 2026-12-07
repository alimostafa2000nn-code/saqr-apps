import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const srv = http.createServer((q, r) => { let u = q.url.split('?')[0]; let p = path.join('www', u === '/' ? 'index.html' : u); fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200); r.end(d); } }); }).listen(8795);
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader','--disable-dev-shm-usage'] });
const pg = await b.newPage(); pg.on('error', e => console.error('PAGE CRASH', e && e.message));
await pg.setViewport({ width: 915, height: 412, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
await pg.evaluateOnNewDocument(() => { try { localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ step: 0, done: true })); localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done: true })); } catch (e) {} });
await pg.goto('http://localhost:8795/?touch', { waitUntil: 'domcontentloaded', timeout: 90000 });
await pg.waitForFunction("document.title==='ready'", { timeout: 90000 });
await pg.evaluate(() => { __MENU.setPlayer({ name: 'علي' }); __MENU.setCfg({ map: 'map_classic_falcon', bots: 4, weapon: 'awm' }); __MENU.startMatch(); });
await new Promise(r => setTimeout(r, 13000));
const btn = await pg.evaluate(() => {
  const cands = [...document.querySelectorAll('[id]')].filter(e => /ads|aim|scope/i.test(e.id));
  const r = cands.map(e => { const b = e.getBoundingClientRect(); return { id: e.id, x: Math.round(b.left + b.width / 2), y: Math.round(b.top + b.height / 2), w: Math.round(b.width) }; });
  return { cands: r, weapon: (window.__SCOPEMAP && 1) || 0, wid: (function(){try{return window.__DBG.W ? window.__DBG.W.id : 'noW'}catch(e){return 'e'}})() };
});
console.log('BTN', JSON.stringify(btn));
const t = btn.cands[0];
if (t && t.w > 4) {
  const cdp = await pg.createCDPSession();
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: t.x, y: t.y, id: 1, radiusX: 8, radiusY: 8, force: 1 }] });
  await new Promise(r => setTimeout(r, 1500));
  const st = await pg.evaluate(() => { const s = window.__SC; const o = document.getElementById('sq-scope'); return { isOpen: s.isOpen(), cls: o ? o.className : 'no-el', fov: (window.__CAM && 1) || 0 }; });
  console.log('SCOPE', JSON.stringify(st));
  await pg.screenshot({ path: '/downloads/scope-awm.png' });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
} else console.log('NO ADS BUTTON');
await b.close(); srv.close();

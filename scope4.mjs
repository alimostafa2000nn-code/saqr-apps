import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const srv = http.createServer((q, r) => { let u = q.url.split('?')[0]; let p = path.join('www', u === '/' ? 'index.html' : u); fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200); r.end(d); } }); }).listen(8797);
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader','--disable-dev-shm-usage'] });
const pg = await b.newPage(); pg.on('error', e => console.error('PAGE CRASH', e && e.message));
await pg.setViewport({ width: 915, height: 412, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
await pg.evaluateOnNewDocument(() => { try { localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ step: 0, done: true })); localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done: true })); } catch (e) {} });
await pg.goto('http://localhost:8797/?touch', { waitUntil: 'domcontentloaded', timeout: 90000 });
await pg.waitForFunction("document.title==='ready'", { timeout: 90000 });
await pg.evaluate(() => { __MENU.setPlayer({ name: 'علي' }); __MENU.setCfg({ map: 'map_classic_falcon', bots: 4 }); __MENU.startMatch(); });
await new Promise(r => setTimeout(r, 12000));
const cdp = await pg.createCDPSession();
await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 485, y: 375, id: 1, radiusX: 8, radiusY: 8, force: 1 }] });
await new Promise(r => setTimeout(r, 80));
await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
await new Promise(r => setTimeout(r, 1200));
const vis = await pg.evaluate(() => {
  const out = [];
  const walk = (el, depth) => {
    for (const c of el.children) {
      const cs = getComputedStyle(c);
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      const r = c.getBoundingClientRect();
      if (r.width < 4 || r.height < 4) continue;
      const txt = (c.textContent || '').trim().slice(0, 18);
      out.push({ d: depth, id: c.id || '', cls: (typeof c.className === 'string' ? c.className : '').slice(0, 24), t: txt, r: [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)], op: cs.opacity });
      if (depth < 2) walk(c, depth + 1);
    }
  };
  walk(document.body, 0);
  return { scoped: document.body.classList.contains('scoped'), n: out.length, list: out.filter(o => o.r[2] > 30 && o.r[3] > 20).slice(0, 26) };
});
console.log(JSON.stringify(vis, null, 0));
await b.close(); srv.close();

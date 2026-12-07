import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const srv = http.createServer((q, r) => { let u = q.url.split('?')[0]; let p = path.join('www', u === '/' ? 'index.html' : u); fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200); r.end(d); } }); }).listen(8792);
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader','--disable-dev-shm-usage'] });
const pg = await b.newPage(); pg.on('error', e => console.error('PAGE CRASH', e && e.message));
await pg.setViewport({ width: 915, height: 412, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
await pg.evaluateOnNewDocument(() => { try { localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ step: 0, done: true })); localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done: true })); } catch (e) {} });
await pg.goto('http://localhost:8792/?touch', { waitUntil: 'domcontentloaded', timeout: 90000 });
await pg.waitForFunction("document.title==='ready'", { timeout: 90000 });
await pg.evaluate(() => { __MENU.setPlayer({ name: 'علي' }); __MENU.setCfg({ map: 'map_classic_falcon', bots: 6 }); __MENU.startMatch(); });
await new Promise(r => setTimeout(r, 10000));
const clip = { x: 915 / 2 - 130, y: 412 / 2 - 90, width: 260, height: 200 };
const read = () => { const x = document.getElementById('xh'); const r = x.getBoundingClientRect(); return { t: x.style.transform, op: getComputedStyle(x).opacity, col: getComputedStyle(x).borderBottomColor, rect: [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)] }; };
for (const [name, dx, dz] of [['east', 18, 0], ['west', -18, 0], ['north', 0, 18], ['none', null, null]]) {
  await pg.evaluate((dx, dz) => {
    if (dx === null) { window.__BOTS = () => []; return; }
    const P = window.__PLAYER.P;
    window.__BOTS = () => [{ name: 't', x: P.x + dx, z: P.z + dz, vis: true }];
  }, dx, dz);
  await new Promise(r => setTimeout(r, 1400));
  console.log(name.toUpperCase(), JSON.stringify(await pg.evaluate(read)), JSON.stringify(await pg.evaluate(() => { const P = window.__PLAYER.P; return { x: +P.x.toFixed(1), z: +P.z.toFixed(1), yaw: +P.yaw.toFixed(2) }; })));
  await pg.screenshot({ path: `/downloads/aim-${name}.png`, clip });
}
await b.close(); srv.close();

import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const srv = http.createServer((q, r) => { let u = q.url.split('?')[0]; let p = path.join('www', u === '/' ? 'index.html' : u); fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200); r.end(d); } }); }).listen(8803);
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader','--disable-dev-shm-usage'] });
const pg = await b.newPage(); pg.on('error', e => console.error('PAGE CRASH', e && e.message));
pg.on('pageerror', e => console.log('PAGEERR', e.message.slice(0, 120)));
await pg.setViewport({ width: 915, height: 412, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
await pg.evaluateOnNewDocument(() => { try { localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ step: 0, done: true })); localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done: true })); } catch (e) {} });
await pg.goto('http://localhost:8803/?touch', { waitUntil: 'domcontentloaded', timeout: 90000 });
await pg.waitForFunction("document.title==='ready'", { timeout: 90000 });
console.log('ready', await pg.evaluate(() => typeof window.__NOTE));
await pg.evaluate(() => { __MENU.setPlayer({ name: 'علي' }); __MENU.setCfg({ map: 'map_classic_falcon', bots: 4 }); __MENU.startMatch(); });
await new Promise(r => setTimeout(r, 11000));
try {
  console.log('call', await pg.evaluate(() => { window.__NOTE('الدايرة بتصغّر · مرحلة ١/٥', 2); return 'ok'; }));
} catch (e) { console.log('CALL_ERR', e.message.slice(0, 100)); }
await new Promise(r => setTimeout(r, 800));
try {
  console.log('shown', JSON.stringify(await pg.evaluate(() => { const n = document.getElementById('ph-note'); return n ? { kids: n.children.length, txt: n.textContent.trim() } : 'no-el'; })));
  await pg.screenshot({ path: '/downloads/note-zone.png' });
} catch (e) { console.log('SHOT_ERR', e.message.slice(0, 100)); }
await b.close(); srv.close();

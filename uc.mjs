import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const srv = http.createServer((q, r) => {
  let u = q.url.split('?')[0];
  let p = path.join('www', u === '/' ? 'index.html' : u);
  fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200); r.end(d); } });
}).listen(8777);
const steps = JSON.parse(fs.readFileSync(process.argv[2]));
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader','--disable-dev-shm-usage'] });
const pg = await b.newPage(); pg.on('error', e => console.error('PAGE CRASH', e && e.message));
await pg.setViewport({ width: 412, height: 915, hasTouch: true });
pg.on('console', m => { const k = m.type(); if (k === 'error') console.log('CONSOLE', m.text().slice(0, 200)); });
pg.on('pageerror', e => console.log('ERR', e.message));
await pg.evaluateOnNewDocument(() => { try { localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ step: 0, done: true })); localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done: true })); } catch (e) {} });
await pg.goto('http://localhost:8777/?touch');
for (const s of steps) {
  if (s.sleep) await new Promise(r => setTimeout(r, s.sleep));
  if (s.viewport) await pg.setViewport(s.viewport);
  if (s.reload) { await pg.evaluate(() => { try { localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ step: 0, done: true })); localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done: true })); } catch (e) {} location.reload(); }); }
  if (s.ready) { try { await pg.waitForFunction("document.title==='ready'", { timeout: s.ready }); console.log('ready'); } catch (e) { console.log('NOT READY', document.title); } }
  if (s.eval) console.log('eval=>', JSON.stringify(await pg.evaluate(s.eval)));
  if (s.shot) { await pg.screenshot({ path: s.shot }); console.log('shot', s.shot); }
}
await b.close(); srv.close();

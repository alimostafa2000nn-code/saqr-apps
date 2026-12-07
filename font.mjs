import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const srv = http.createServer((q, r) => { let u = q.url.split('?')[0]; let p = path.join('www', u === '/' ? 'index.html' : u); fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200); r.end(d); } }); }).listen(8805);
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader','--disable-dev-shm-usage'] });
const pg = await b.newPage(); pg.on('error', e => console.error('PAGE CRASH', e && e.message));
await pg.setViewport({ width: 412, height: 915, hasTouch: true, isMobile: true, deviceScaleFactor: 3 });
await pg.evaluateOnNewDocument(() => { try { localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ step: 0, done: true })); localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done: true })); } catch (e) {} });
await pg.goto('http://localhost:8805/?touch', { waitUntil: 'domcontentloaded', timeout: 90000 });
await pg.waitForFunction("document.title==='ready'", { timeout: 90000 });
const info = await pg.evaluate(() => {
  const d = document.createElement('div');
  d.id = 'fonttest';
  d.style.cssText = 'position:fixed;left:0;top:0;z-index:99999;background:#111;color:#ffd24a;padding:10px;font-size:34px;line-height:1.5;direction:rtl;width:100%';
  d.innerHTML = '<div style="font-family:system-ui,sans-serif;font-size:12px">12 اقفز · زخرفة · بخنق</div>' +
                '<div style="font-family:system-ui,sans-serif;font-size:14px">14 اقفز · زخرفة · بخنق</div>' +
                '<div style="font-family:system-ui,sans-serif;font-size:16px">16 اقفز · زخرفة · بخنق</div>' +
                '<div style="font-family:Cairo,sans-serif;font-size:12px">12 Cairo اقفز · زخرفة · بخنق</div>' +
                '<div style="font-family:Cairo,sans-serif;font-size:14px">14 Cairo اقفز · زخرفة · بخنق</div>';
  document.body.appendChild(d);
  const faces = [...document.fonts].map(f => f.family + '/' + f.weight + '/' + f.status);
  const loaded = [...document.styleSheets].filter(s => (s.href || '').includes('fonts')).map(s => s.href);
  return { faces: faces.slice(0, 10), sheets: loaded, fontsReady: document.fonts.status };
});
console.log('FONTS', JSON.stringify(info));
await new Promise(r => setTimeout(r, 600));
await pg.screenshot({ path: '/downloads/font-test.png', clip: { x: 0, y: 0, width: 412, height: 190 } });
await b.close(); srv.close();

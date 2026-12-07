import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const srv = http.createServer((q, r) => {
  let u = q.url.split('?')[0];
  let p = path.join('www', u === '/' ? 'index.html' : u);
  fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200); r.end(d); } });
}).listen(8790);
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader','--disable-dev-shm-usage'] });
const pg = await b.newPage(); pg.on('error', e => console.error('PAGE CRASH', e && e.message));
await pg.evaluateOnNewDocument(() => {
  try {
    localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ step: 0, done: true }));
    localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done: true }));
  } catch (e) {}
});
const probe = () => {
  const vw = innerWidth, vh = innerHeight;
  const de = document.documentElement, bd = document.body;
  const out = [];
  for (const el of document.querySelectorAll('*')) {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    const over = Math.max(r.right - vw, -r.left, 0);
    if (over > 1) out.push({ over: +over.toFixed(1), sel: el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : ''), l: Math.round(r.left), r: Math.round(r.right), w: Math.round(r.width) });
  }
  out.sort((a, c) => c.over - a.over);
  const ms = document.getElementById('mset');
  return { vw, vh, docW: de.scrollWidth, bodyW: bd.scrollWidth, top: out.slice(0, 8), msetScroll: ms && ms.classList.contains('on') ? { sh: ms.scrollHeight, ch: ms.clientHeight } : null };
};
const sizes = [[412, 915], [360, 640], [915, 412]];
await pg.setViewport({ width: 412, height: 915, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
await pg.goto('http://localhost:8790/?touch', { waitUntil: 'domcontentloaded', timeout: 90000 });
await pg.waitForFunction("document.title==='ready'", { timeout: 90000 });
console.log('ready');
for (const [w, h] of sizes) {
  await pg.setViewport({ width: w, height: h, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
  await new Promise(r => setTimeout(r, 500));
  await pg.evaluate(() => __MENU.show('main'));
  await new Promise(r => setTimeout(r, 400));
  console.log('MENU', w + 'x' + h, JSON.stringify(await pg.evaluate(probe)));
  await pg.evaluate(() => { const all = [...document.querySelectorAll('div,button,a,span')]; const hits = all.filter(e => /الإعدادات/.test(e.textContent) && e.children.length === 0); if (hits.length) hits[hits.length - 1].click(); });
  await new Promise(r => setTimeout(r, 700));
  console.log('SET ', w + 'x' + h, JSON.stringify(await pg.evaluate(probe)));
  const sh = await pg.evaluate(() => { const s = document.querySelector('#mset .sheet'); if (!s) return null; const r = s.getBoundingClientRect(); return { l: Math.round(r.left), r: Math.round(r.right), w: Math.round(r.width) }; });
  console.log('SHEET', w + 'x' + h, JSON.stringify(sh));
  await pg.screenshot({ path: `/downloads/ui-${w}x${h}.png` });
  await pg.evaluate(() => { try { __MENU.close(); } catch (e) {} });
}
await b.close(); srv.close();

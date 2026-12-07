import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const ROOT = 'www';
const MIME = { '.js': 'application/javascript', '.json': 'application/json', '.glb': 'model/gltf-binary', '.png': 'image/png', '.jpg': 'image/jpeg', '.ogg': 'audio/ogg', '.css': 'text/css', '.html': 'text/html' };
const srv = http.createServer((q, r) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  const p = path.join(ROOT, u === '/' ? 'index.html' : u);
  fs.readFile(p, (e, d) => {
    if (e) { r.writeHead(404); r.end(); return; }
    r.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }); r.end(d);
  });
}).listen(8871);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const pg = await b.newPage();
await pg.setViewport({ width: 1000, height: 500 });
const errs = [];
pg.on('pageerror', e => errs.push('PAGEERR ' + e.message.slice(0, 160)));
pg.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 160)); });
await pg.goto('http://localhost:8871/?touch', { waitUntil: 'domcontentloaded', timeout: 120000 });
await sleep(3000);
await pg.evaluate(() => { try { localStorage.setItem('maydan_tutorial_v1', '{"done":true,"at":0}'); localStorage.setItem('maydan_firstrun_v1', '{"done":true,"step":99}'); } catch (e) {} });
await pg.reload({ waitUntil: 'domcontentloaded' });
await sleep(4500);
const hide = () => { try { if (window.__TUT) __TUT.skip(); if (window.__FR) __FR.skip(); } catch (e) {}
  for (const id of ['tut', 'fr', 'load', 'mm', 'mm-loadtxt', 'mset', 'modes-flow', 'tip']) { const d = document.getElementById(id); if (d) d.style.display = 'none'; } };
await pg.evaluate(`(${hide.toString()})()`);
const boot = await pg.evaluate(() => { const s = __DESC.start({ seed: 777 }); __T.step(1, 1 / 60); return { started: s, st: __DESC.state() }; });
console.log('BOOT', JSON.stringify({ started: boot.started, phase: boot.st.phase, y: boot.st.y, bound: boot.st.path && 0 }));
await sleep(800);
await pg.screenshot({ path: '/downloads/g1-plane.png' });
// زحزحة بالمفاتيح
await pg.keyboard.down('KeyW'); await pg.evaluate(() => __DESC.tick(40, 1 / 30)); await pg.keyboard.up('KeyW');
await pg.keyboard.down('KeyD'); await pg.evaluate(() => __DESC.tick(40, 1 / 30)); await pg.keyboard.up('KeyD');
const sh = await pg.evaluate(() => { __T.step(1, 1 / 60); return __DESC.state(); });
console.log('SHIFT', JSON.stringify({ shift: sh.shift, exit: sh.exit }));
await sleep(600);
await pg.screenshot({ path: '/downloads/g2-shift.png' });
// قفز
await pg.evaluate(() => { document.getElementById('mqd-main').click(); __T.step(1, 1 / 60); });
await sleep(500);
await pg.screenshot({ path: '/downloads/g3-freefall.png' });
// لتحت ١٣٠م
const near = await pg.evaluate(() => {
  for (let i = 0; i < 500; i++) { __DESC.tick(1, 1 / 30); if (__DESC.state().agl <= 110) break; }
  __T.step(1, 1 / 60);
  const btn = document.getElementById('mqd-main');
  return { agl: __DESC.state().agl, label: btn.textContent, cls: btn.className };
});
console.log('NEAR', JSON.stringify(near));
await sleep(500);
await pg.screenshot({ path: '/downloads/g4-opennow.png' });
// فتح + نبص لفوق
const op = await pg.evaluate(() => { document.getElementById('mqd-main').click(); __T.P.pitch = 0.75; __T.step(1, 1 / 60); const s = __DESC.state(); return { phase: s.phase, y: s.y, agl: s.agl }; });
console.log('OPEN', JSON.stringify(op));
await sleep(600);
await pg.screenshot({ path: '/downloads/g5-chute.png' });
// ٤ أشكال
const names = ['dome', 'wing', 'delta', 'twin'];
for (let i = 0; i < 4; i++) {
  const st = await pg.evaluate(i => { __DESC.shape(i); __DESC.tick(2, 1 / 30); __T.P.pitch = 0.8; __T.step(1, 1 / 60); return __DESC.state(); }, i);
  await sleep(350);
  await pg.screenshot({ path: '/downloads/g6-shape-' + names[i] + '.png' });
  console.log('SHAPE', i, names[i], st.y);
}
const land = await pg.evaluate(() => {
  let n = 0; while (__DESC.state().phase === 'chute' && n++ < 4000) __DESC.tick(1, 1 / 30);
  const st = __DESC.state(); const P = __T.P;
  return { phase: st.phase, x: st.x, z: st.z, py: +P.y.toFixed(2), grounded: P.grounded };
});
console.log('LAND', JSON.stringify(land));
console.log('ERRORS', JSON.stringify(errs.slice(0, 6)));
await b.close(); srv.close();

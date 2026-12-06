import puppeteer from 'puppeteer-core';
import http from 'http';
import fs from 'fs';
import path from 'path';

const OUT = '/tmp/frames';
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const srv = http.createServer((q, r) => {
  let u = q.url.split('?')[0];
  let p = path.join('www', u === '/' ? 'index.html' : u);
  fs.readFile(p, (e, d) => {
    if (e) { r.writeHead(404); r.end(); } else {
      if (p.endsWith('.apk')) r.writeHead(200, { 'Content-Type': 'application/vnd.android.package-archive' });
      r.end(d);
    }
  });
}).listen(8771);

const b = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome', headless: 'new',
  args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']
});
const pg = await b.newPage();
const VW=+(process.env.VW||206), VH=+(process.env.VH||458);
await pg.setViewport({ width: VW, height: VH, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
pg.on('pageerror', e => console.log('ERR', e.message));
await pg.goto('http://localhost:8771/?touch');

const t0 = Date.now();
let recording = true, n = 0;
const cap = (async () => {
  while (recording) {
    try { await pg.screenshot({ path: path.join(OUT, 'f' + String(n++).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 80 }); } catch (e) {}
  }
})();

const sleep = ms => new Promise(r => setTimeout(r, ms));
const ev = s => pg.evaluate(s);

await sleep(3000);
await ev('__BOOT()');
await sleep(1500);
try{await ev("(()=>{try{window.__LIGHT&&window.__LIGHT.setQuality('low')}catch(e){};return 1})()")}catch(e){}
await sleep(6000);                       // شاشة البداية
await ev('__MENU.setPlayer({name:"علي",glyph:"emblem",color:"#d8b45a"})');
await sleep(1500);
await ev('(()=>{try{window.__TUT&&window.__TUT.start&&window.__TUT.start()}catch(e){};return 1})()');
await sleep(6000);                       // التوتوريال
await ev('(()=>{try{window.__TUT&&window.__TUT.skip&&window.__TUT.skip()}catch(e){};return 1})()');
await sleep(600);
await ev('__MENU.setCfg({map:"map_control_fort",bots:8,level:3,relation:"against",team:"green"});__MENU.startMatch();1');
await sleep(12000);                      // ماتش
await ev('(()=>{let n=0;while(window.__MODES.state().phase!=="live"&&n<200){window.__MODES.update(0.05,performance.now());n++}return 1})()');
await sleep(1500);
// مشي + لف
for (let i = 0; i < 8; i++) {
  await ev(`(()=>{const P=window.__PLAYER.P;P.x+=Math.sin(P.yaw)*-0.9;P.z+=Math.cos(P.yaw)*-0.9;return 1})()`);
  await sleep(280);
}
// تصويب
await ev('window.__PLAYER.P.ads=true;1');
await sleep(2600);
await ev('window.__PLAYER.P.ads=false;1');
await sleep(600);
// ضرب
for (let i = 0; i < 3; i++) {
  await ev('(()=>{window.__PLAYER.P.firing=true;return 1})()');
  await sleep(700);
  await ev('(()=>{window.__PLAYER.P.firing=false;return 1})()');
  await sleep(500);
}
await sleep(2500);
// مشي تاني + الميني ماب في الكادر
for (let i = 0; i < 10; i++) {
  await ev(`(()=>{const P=window.__PLAYER.P;P.x+=Math.sin(P.yaw)*-0.9;P.z+=Math.cos(P.yaw)*-0.9;P.yaw+=0.03;return 1})()`);
  await sleep(260);
}
await sleep(2500);

recording = false;
await cap;
const secs = (Date.now() - t0) / 1000;
await b.close();
srv.close();
fs.writeFileSync('/tmp/record-meta.json', JSON.stringify({ frames: n, seconds: +secs.toFixed(2), fps: +(n / secs).toFixed(2) }));
console.log('frames', n, 'secs', secs.toFixed(1), 'fps', (n / secs).toFixed(2));

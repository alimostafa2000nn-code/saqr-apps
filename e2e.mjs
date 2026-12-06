import puppeteer from 'puppeteer-core';
import http from 'http';
import fs from 'fs';
import path from 'path';

const OUT = '/tmp/e2e';
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const srv = http.createServer((q, r) => {
  let u = q.url.split('?')[0];
  let p = path.join('www', u === '/' ? 'index.html' : u);
  fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); } else r.end(d); });
}).listen(8781);

const b = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome', headless: 'new',
  args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']
});
const pg = await b.newPage();
await pg.setViewport({ width: 412, height: 915, deviceScaleFactor: 1, isMobile: true, hasTouch: true });

const errors = [], warns = [], failed = [];
pg.on('pageerror', e => errors.push('pageerror: ' + e.message));
pg.on('console', m => {
  const t = m.type();
  if (t === 'error') errors.push('console: ' + m.text().slice(0, 160));
  else if (t === 'warning') warns.push(m.text().slice(0, 120));
});
pg.on('requestfailed', r => failed.push(r.url().slice(-70) + ' ' + (r.failure() && r.failure().errorText)));

const sleep = ms => new Promise(r => setTimeout(r, ms));
const ev = s => pg.evaluate(s);
const shot = async n => { await pg.screenshot({ path: `${OUT}/${n}.png` }); };
const mark = s => console.log('STEP ' + s);

await pg.goto('http://localhost:8781/?touch');
await sleep(2500); await shot('01_load'); mark('load');
await ev('__BOOT()');
await sleep(6500); await shot('02_menu'); mark('menu');
console.log('menuCfg', await ev('JSON.stringify(window.__MENU&&window.__MENU.cfg?window.__MENU.cfg():null)'));
await ev('(()=>{try{window.__TUT&&window.__TUT.skip&&window.__TUT.skip()}catch(e){};return 1})()');
await sleep(800); await shot('03_after_tut'); mark('tutorial');
// اختيار البوتات: 12 بوت مستوى 5
await ev('__MENU.setPlayer({name:"علي",glyph:"emblem",color:"#d8b45a"})');
await ev('__MENU.setCfg({map:"map_control_fort",bots:12,level:4,relation:"against",team:"green",weapon:"m416"});1');
console.log('cfgAfter', await ev('JSON.stringify(window.__MENU.cfg())'));
await ev('__MENU.startMatch();1');
await sleep(9000); await shot('04_match_start'); mark('match');
console.log('bots', await ev('JSON.stringify({n:window.__T.bots.length,phase:window.__MODES.state().phase})'));
await ev('(()=>{let n=0;while(window.__MODES.state().phase!=="live"&&n<200){window.__MODES.update(0.05,performance.now());n++}return 1})()');
await sleep(1500);
// حركة
for (let i = 0; i < 5; i++) { await ev('(()=>{const P=window.__PLAYER.P;P.x+=Math.sin(P.yaw)*-0.8;P.z+=Math.cos(P.yaw)*-0.8;return 1})()'); await sleep(200); }
// تصويب
await ev('window.__PLAYER.P.ads=true;1'); await sleep(1800); await shot('05_ads'); mark('ads');
await ev('window.__PLAYER.P.ads=false;1'); await sleep(500);
// ضرب + تعمير + تبديل
await ev('(()=>{window.__PLAYER.P.firing=true;return 1})()'); await sleep(900);
await ev('(()=>{window.__PLAYER.P.firing=false;window.__T.W.reload&&window.__T.W.reload();return 1})()'); await sleep(600);
await ev('(()=>{try{window.__T.setWeapon&&window.__T.setWeapon("akm")}catch(e){};return 1})()'); await sleep(2500);
await shot('06_shoot_reload_switch'); mark('shoot/reload/switch');
// قنبلة (زرار HUD)
console.log('grenadeBtn', await ev('(()=>{const b=[...document.querySelectorAll("div")].find(d=>/قنبلة/.test(d.textContent||"")&&d.children.length===0);return b?b.id||b.className:"none"})()'));
await ev('(()=>{try{window.dispatchEvent(new KeyboardEvent("keydown",{code:"KeyG",key:"g"}))}catch(e){};return 1})()');
await sleep(2600); await shot('07_grenade'); mark('grenade');
// ميني ماب + سيطرة
console.log('mm', await ev('JSON.stringify(window.__MM&&window.__MM.stats?window.__MM.stats():null)'));
// نهاية الجولة
await ev('(()=>{try{const m=window.__MODES;m.state().timeLeft=0.5;m.update(2,performance.now())}catch(e){return "ERR "+e.message};return window.__MODES.state().phase})()');
await sleep(2500); await shot('08_round_end'); mark('round_end');
console.log('phase', await ev('JSON.stringify(window.__MODES.state().phase)'));
// جولة تانية
await ev('__MENU.startMatch();1'); await sleep(8000);
await ev('(()=>{let n=0;while(window.__MODES.state().phase!=="live"&&n<200){window.__MODES.update(0.05,performance.now());n++}return 1})()');
await sleep(1200); await shot('09_round2'); mark('round2');
// خروج للمينيو
await ev('(()=>{try{window.__MENU.back&&window.__MENU.back()}catch(e){};return 1})()'); await sleep(2000); await shot('10_back_menu'); mark('back_menu');
console.log('savedCfg', await ev('localStorage.getItem("saqr_cfg_v1")||localStorage.getItem("maydan_cfg_v1")||"?"'));
// إعادة فتح
await pg.reload({ waitUntil: 'load' });
await sleep(3000); await ev('__BOOT()'); await sleep(6000); await shot('11_reopen'); mark('reopen');
console.log('cfgAfterReload', await ev('JSON.stringify(window.__MENU.cfg())'));
console.log('CALLS', await ev('JSON.stringify(window.__CALLS&&window.__CALLS())'));

console.log('--- ERRORS', errors.length); errors.slice(0, 12).forEach(e => console.log('  E', e));
console.log('--- WARNS', warns.length); warns.slice(0, 8).forEach(w => console.log('  W', w));
console.log('--- FAILED REQ', failed.length); failed.slice(0, 10).forEach(f => console.log('  F', f));
await b.close(); srv.close();

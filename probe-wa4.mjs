// probe-wa4 — تسلسل التلبيس على variant 4: سجل dressLog + العدّادات كل ٤٠٠ مللي
import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT = 9580 + Math.floor(Math.random() * 30), root = path.resolve(process.env.ROOT || 'www');
const types = { '.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm' };
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') u = '/index.html';
  fs.readFile(path.join(root, u), (e, d) => { if (e) { r.writeHead(404); r.end('x'); return; } r.writeHead(200, { 'content-type': types[path.extname(u)] || 'application/octet-stream' }); r.end(d); }); });
await new Promise(res => srv.listen(PORT, res));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const log = m => process.stdout.write('[' + new Date().toISOString().slice(11,19) + '] ' + m + '\n');
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 240000,
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=320,180'] });
try {
  const p = await b.newPage();
  await p.setViewport({ width: 320, height: 180, hasTouch: true, isMobile: true });
  await p.evaluateOnNewDocument(() => { try { localStorage.clear();
    localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ done:true, step:99 }));
    localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done:true, at:99 })); } catch(e){} });
  await p.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await p.waitForFunction('window.__START_MATCH', { timeout: 90000, polling: 300 });
  await p.waitForFunction('!!(window.__DBG && window.__DBG.scene)', { timeout: 60000, polling: 300 });
  await sleep(3000);
  await p.evaluate(async () => { await window.__START_MATCH('map_classic_falcon', { bots: 0 }); });
  await p.waitForFunction('!!window.__MAPLOADED', { timeout: 60000, polling: 100 });
  const snap = () => p.evaluate(() => {
    const inf = window.__INTER.info ? window.__INTER.info() : {};
    let roof = 0; window.__DBG.scene.traverse(o => { if (o.isInstancedMesh && o.name === 'in_roof') roof += o.count; });
    return { parts: window.__INTER.townParts().length, spots: inf.townSpots, buildN: inf.buildN,
      townHouses: (window.__DBG && window.__TOWN_SHELLS) ? window.__TOWN_SHELLS : null,
      roof: roof, log: window.__INTER.dressLog().map(e => e.build + ':' + e.list + '@' + e.at) };
  });
  for (let i = 0; i < 14; i++) { log('T' + i + ' ' + JSON.stringify(await snap())); await sleep(400); }
  const tail = await p.evaluate(() => ({ loaded: window.__MAPLOADED, mapinfo: window.__MAPINFO() }));
  log('TAIL ' + JSON.stringify(tail));
} catch (e) { log('FAIL ' + String(e).slice(0, 200)); } finally { await b.close(); srv.close(); }

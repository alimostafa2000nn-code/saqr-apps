// probe-inroof — كادر من فوق البلدة بكاميرا الريندر نفسها، والبيكسل بيتقاس بفارق (سقف ظاهر/مخفي)
import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT = 9660 + Math.floor(Math.random() * 30), root = path.resolve('www');
const types = { '.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm' };
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') u = '/index.html';
  fs.readFile(path.join(root, u), (e, d) => { if (e) { r.writeHead(404); r.end('x'); return; } r.writeHead(200, { 'content-type': types[path.extname(u)] || 'application/octet-stream' }); r.end(d); }); });
await new Promise(res => srv.listen(PORT, res));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const log = m => process.stdout.write('[' + new Date().toISOString().slice(11,19) + '] ' + m + '\n');
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 240000,
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=480,270'] });
try {
  const p = await b.newPage();
  await p.setViewport({ width: 480, height: 270, hasTouch: true, isMobile: true });
  await p.evaluateOnNewDocument(() => { try { localStorage.clear();
    localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ done:true, step:99 }));
    localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done:true, at:99 })); } catch(e){} });
  await p.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await p.waitForFunction('window.__START_MATCH', { timeout: 90000, polling: 300 });
  await p.waitForFunction('!!(window.__DBG && window.__DBG.scene)', { timeout: 60000, polling: 300 });
  await sleep(2500);
  await p.evaluate(async () => { await window.__START_MATCH('map_classic_falcon'); });
  await p.waitForFunction('!!window.__MAPLOADED', { timeout: 60000, polling: 100 });
  for (let i = 0; i < 50; i++) { const n = await p.evaluate(() => window.__INTER.townParts().length); if (n > 20) break; await sleep(400); }
  await sleep(6000);
  const r = await p.evaluate(() => {
    const sc = window.__WS || (window.__DBG && window.__DBG.scene);
    const out = [];
    sc.traverse(o => { if (o.isMesh && o.name === 'in_roof') out.push({ uuid: o.uuid, count: o.count,
      visible: o.visible, parent: o.parent ? o.parent.name || o.parent.type : null,
      color: o.material ? o.material.color.getHexString() : null,
      vertexColors: o.material ? !!o.material.vertexColors : null,
      inst0: o.instanceColor ? [ +o.instanceColor.array[0].toFixed(3), +o.instanceColor.array[1].toFixed(3), +o.instanceColor.array[2].toFixed(3) ] : null,
      instMid: o.instanceColor ? [ +o.instanceColor.array[3 * Math.floor(o.count / 2)].toFixed(3), +o.instanceColor.array[3 * Math.floor(o.count / 2) + 1].toFixed(3), +o.instanceColor.array[3 * Math.floor(o.count / 2) + 2].toFixed(3) ] : null }); });
    return { scale: window.__MAPINFO().scale, parts: window.__INTER.townParts().length, meshes: out };
  });
  log('INROOF ' + JSON.stringify(r));
} catch (e) { log('FAIL ' + String(e).slice(0, 200)); } finally { await b.close(); srv.close(); }

// probe-epoch.mjs — هل رقم الخريطة بيوصل لـperf على الصفحة الحقيقية؟
import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const LOG = '/tmp/matown.log'; const t0 = Date.now();
const log = (m) => { const s = ((Date.now() - t0) / 1000).toFixed(1) + 's ' + m + '\n'; fs.appendFileSync(LOG, s); console.log(s.trim()); };
fs.writeFileSync(LOG, '');
const PORT = 9300 + Math.floor(Math.random() * 60), root = path.resolve('www');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.glb': 'model/gltf-binary', '.woff2': 'font/woff2', '.ogg': 'audio/ogg', '.wasm': 'application/wasm' };
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') u = '/index.html';
  fs.readFile(path.join(root, u), (e, d) => { if (e) { r.writeHead(404); r.end('x'); return; } r.writeHead(200, { 'content-type': types[path.extname(u)] || 'application/octet-stream' }); r.end(d); }); });
await new Promise(res => srv.listen(PORT, res));
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 150000,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=320,180'] });
try {
  const p = await b.newPage();
  const logs = [];
  p.on('console', m => { try { const t = m.text(); if (/PBR|dressed|dress/i.test(t)) logs.push(t.slice(0, 90)); } catch (e) {} });
  await p.setViewport({ width: 320, height: 180, hasTouch: true, isMobile: true });
  await p.evaluateOnNewDocument(() => { try { localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ done: true, step: 99 })); localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done: true, at: 99 })); localStorage.setItem('maydan_view', 'fps'); } catch (e) {} });
  await p.goto(`http://127.0.0.1:${PORT}/index.html`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await p.waitForFunction('window.__START_MATCH', { timeout: 90000, polling: 300 });
  await p.waitForFunction('!!(window.__DBG && window.__DBG.scene)', { timeout: 60000, polling: 300 });
  await new Promise(r => setTimeout(r, 4000));
  log('boot logs ' + JSON.stringify(logs.slice(-4)));
  await p.evaluate(async () => { try { await window.__T.loadMap('map_classic_falcon'); } catch (e) {} });
  log('loadMap done');
  await new Promise(r => setTimeout(r, 14000));
  const out = await p.evaluate(async () => {
    const i = window.__INTER ? window.__INTER.info() : {};
    const spots = (i.dressedSpots || []);
    const boxes = window.__BOXES || [];
    const j = await (await fetch('assets/maps/map_classic_falcon.json')).json().catch(() => null);
    const bld = (j && j.buildings) || [];
    const key = (x, z) => (+x).toFixed(2) + '|' + (+z).toFixed(2);
    const boxSet = new Set(boxes.map(b => key(b.x, b.z)));
    const town = bld.filter(o => !boxSet.has(key(o.position[0], o.position[2])));
    const townKeys = new Set(town.map(o => key(o.position[0], o.position[2])));
    const perSpot = spots.map(sp => ({ x: +sp.x.toFixed(1), z: +sp.z.toFixed(1), isTownHouse: townKeys.has(key(sp.x, sp.z)) }));
    return { buildingsInJson: bld.length, boxesLen: boxes.length, townHousesByDifference: town.length,
      spotsLen: spots.length, spotsThatAreTownHouses: perSpot.filter(s => s.isTownHouse).length,
      perSpot, stats: window.__TOWNHOUSE_STATS || null, trimskip: window.__TRIMSKIP || null,
      townDressed: i.townDressed, facades: i.facades };
  });
  log('OUT ' + JSON.stringify(out));
  log('LOGS ' + JSON.stringify(logs.slice(-8)));
} catch (e) { log('FAIL ' + String(e).slice(0, 240)); } finally { await b.close(); srv.close(); }

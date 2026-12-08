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
  const out = await p.evaluate(() => {
    const i = window.__INTER ? window.__INTER.info() : {};
    const doors = window.__INTER ? window.__INTER.doors() : [];
    const parts = window.__INTER ? window.__INTER.townParts() : [];
    const spots = (i.dressedSpots || []);
    const ctx = (window.__DBG && (window.__DBG.ctx || window.__DBG.game)) || null;
    const th = (ctx && ctx.townHouses) || [];
    const perHouse = th.map(t => {
      const near = spots.reduce((a, sp) => Math.min(a, Math.hypot(sp.x - t.x, sp.z - t.z)), 1e9);
      const dr = doors.filter(o => Math.hypot((o.x || 0) - t.x, (o.z || 0) - t.z) < Math.max(6, Math.min(t.w, t.d) * 0.75)).length;
      return { x: +t.x.toFixed(1), z: +t.z.toFixed(1), shell: near < 1.0, doors: dr };
    });
    return { townHouseStats: window.__TOWNHOUSE_STATS || null, trimskip: window.__TRIMSKIP || null,
      townHousesLen: th.length, info: { buildings: i.buildings, townDressed: i.townDressed, townSpots: i.townSpots, facades: i.facades, doors: i.doors },
      doorsLen: doors.length, townPartsLen: parts.length,
      housesWithShell: perHouse.filter(h => h.shell).length, housesWithDoor: perHouse.filter(h => h.doors > 0).length,
      sample: perHouse.slice(0, 6) };
  });
  log('OUT ' + JSON.stringify(out));
  log('LOGS ' + JSON.stringify(logs.slice(-8)));
} catch (e) { log('FAIL ' + String(e).slice(0, 240)); } finally { await b.close(); srv.close(); }

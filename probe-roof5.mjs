// probe-roof5 — هل رقم الخريطة بيوصل لـperf على الصفحة الحقيقية؟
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
  await new Promise(r => setTimeout(r, 7000));
  const snap = async () => {
    try { await p.waitForFunction("window.__WORLDART && window.__WORLDART.stats().built === true", { timeout: 20000, polling: 200 }); } catch (e) { log('built timeout'); }
    return p.evaluate(() => {
      const T = window.__INTER, tp = T && T.townParts ? T.townParts() : [];
      const rows = tp.map(h => {
        const ps = h.parts || [];
        const roof = ps.filter(x => x.mat === 'concrete' && Math.abs((x.h || 0) - 0.3) < 0.011);
        const ys = roof.map(x => +(x.y || 0).toFixed(2));
        const hh = h.spot && h.spot.h;
        const maxY = ys.length ? Math.max.apply(null, ys) : null;
        return { x: +h.spot.x.toFixed(1), z: +h.spot.z.toFixed(1), hh: hh, parts: ps.length,
          conc: ps.filter(x => x.mat === 'concrete').length, roof: roof.length, maxY: maxY,
          want: hh ? +(hh - 0.15).toFixed(2) : null,
          d: (maxY !== null && hh) ? +(maxY - (hh - 0.15)).toFixed(2) : null };
      });
      return { map: window.__WORLDART.stats().map, mapinfo: window.__MAPINFO ? window.__MAPINFO() : null,
        houses: rows.length, noRoof: rows.filter(r => r.roof === 0).length,
        offBy: rows.filter(r => r.d !== null && Math.abs(r.d) > 0.05).length,
        roofPieces: rows.reduce((a, r) => a + r.roof, 0),
        sample: rows.slice(0, 8),
        bad: rows.filter(r => r.roof === 0 || (r.d !== null && Math.abs(r.d) > 0.05)).slice(0, 8) };
    });
  };
  const first = await snap();
  log('ROOF5 ' + JSON.stringify(first));
} catch (e) { log('FAIL ' + String(e).slice(0, 200)); } finally { await b.close(); srv.close(); }

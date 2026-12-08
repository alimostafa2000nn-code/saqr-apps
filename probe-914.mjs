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
    const wm = new Set(window.__DBG.worldMeshes || []);
    const sc = window.__DBG.scene;
    let total = 0, kinded = 0; const outside = []; const wa = [];
    sc.traverse(o => {
      if (!o.isMesh) return; total++;
      const k = o.userData && o.userData.kind;
      const inWM = wm.has(o);
      if (k) kinded++;
      if (k && !inWM) outside.push((o.name || 'unnamed') + ':' + k);
      if (typeof o.name === 'string' && o.name.indexOf('wa_') === 0) {
        const m = Array.isArray(o.material) ? o.material[0] : o.material;
        wa.push({ n: o.name, k: k || null, inWM, map: !!(m && m.map), type: m && m.type, dressed: !!(o.userData && o.userData.pbrDressed) });
      }
    });
    const byName = {};
    for (const w of wa) { byName[w.n] = byName[w.n] || { n: 0, inWM: 0, map: 0 }; const e = byName[w.n]; e.n++; if (w.inWM) e.inWM++; if (w.map) e.map++; }
    return { total, kinded, wmLen: wm.size, outsideLen: outside.length, outside: outside.slice(0, 15),
      waCount: wa.length, waInWM: wa.filter(w => w.inWM).length, waWithMap: wa.filter(w => w.map).length,
      waDressed: wa.filter(w => w.dressed).length, byName };
  });
  log('OUT ' + JSON.stringify(out));
  log('LOGS ' + JSON.stringify(logs.slice(-8)));
} catch (e) { log('FAIL ' + String(e).slice(0, 240)); } finally { await b.close(); srv.close(); }

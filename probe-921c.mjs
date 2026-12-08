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
  await new Promise(r => setTimeout(r, 7000));
  const snap = async () => {
    try { await p.waitForFunction("window.__WORLDART && window.__WORLDART.stats().built === true", { timeout: 12000, polling: 200 }); } catch (e) { log('built wait timeout'); }
    return p.evaluate(() => {
      const I = window.__INTER || {};
      const i = I.info ? I.info() : {};
      const sc = window.__DBG.scene;
      let roof = null, roofCount = 0;
      sc.traverse(o => { if (o.isMesh && o.name === 'in_roof') { roof = o; roofCount = o.count; } });
      const parts = I.townParts ? I.townParts() : [];
      const conc = parts.reduce((n, t) => n + t.parts.filter(p => p.mat === 'concrete' && !p.noVisual).length, 0);
      let rises = [];
      try { rises = (I.stairRises ? I.stairRises() : []).map(r => (typeof r === 'number' ? r : (r && r.rise) || 0)); } catch (e) {}
      const th = (window.__TOWN_SHELLS || {});
      let roofMat = null;
      if (roof) { const m = Array.isArray(roof.material) ? roof.material[0] : roof.material;
        roofMat = m ? { type: m.type, hasMap: !!m.map, vertexColors: !!m.vertexColors, color: m.color ? '#' + m.color.getHexString() : null, kind: (roof.userData && roof.userData.kind) || null } : null; }
      const R = window.__REN || {};
      const snap = window.__SPAWN_SNAP || null;
      const snapSum = snap ? { tested: snap.tested, moved: snap.moved.length,
        max: snap.moved.length ? +Math.max.apply(null, snap.moved.map(m => m.d)).toFixed(2) : 0,
        list: snap.moved.slice(0, 8) } : null;
      const lights = [];
      sc.traverse(o => { if (o.isLight) lights.push(o.type + ':' + (+(o.intensity || 0)).toFixed(3)); });
      return { built: (window.__WORLDART && window.__WORLDART.stats().built) || false,
        townGroups: i.townGroups, townSpots: i.townSpots, townDressed: i.townDressed,
        inRoof: roofCount, concreteParts: conc, houses: parts.length, roofMat: roofMat,
        maxStairRise: rises.length ? +Math.max.apply(null, rises).toFixed(3) : null,
        spawnSnap: snapSum, kindWarns: (window.__LIGHT && window.__LIGHT.kindWarns) ? window.__LIGHT.kindWarns() : null,
        lights: lights, exposure: R.toneMappingExposure, calls: R.info ? R.info.render.calls : null,
        tris: R.info ? R.info.render.triangles : null };
    });
  };
  const first = await snap();
  log('LOAD1 ' + JSON.stringify(first));
  await p.evaluate(async () => { try { await window.__T.loadMap('map_classic_falcon'); } catch (e) {} });
  await new Promise(r => setTimeout(r, 7000));
  const second = await snap();
  log('LOAD2 ' + JSON.stringify(second));
  await p.evaluate(async () => { try { await window.__T.loadMap('map_classic_falcon'); } catch (e) {} });
  await new Promise(r => setTimeout(r, 7000));
  const third = await snap();
  log('LOAD3 ' + JSON.stringify(third));
  const out = { first, second, third };
  log('OUT ' + JSON.stringify(out));
  log('LOGS ' + JSON.stringify(logs.slice(-8)));
} catch (e) { log('FAIL ' + String(e).slice(0, 240)); } finally { await b.close(); srv.close(); }

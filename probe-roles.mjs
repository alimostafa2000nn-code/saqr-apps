// probe-roles — ٩٣٥: القطع الخرسانية بقت على ميشات بالأدوار. بيقرا اسم كل ميش وعدده ومادته من الصفحة نفسها.
import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT = 9690 + Math.floor(Math.random() * 30), root = path.resolve('www');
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
  log('started');
  await p.waitForFunction('!!window.__MAPLOADED', { timeout: 60000, polling: 100 });
  log('maploaded');
  for (let i = 0; i < 50; i++) { const n = await p.evaluate(() => window.__INTER.townParts().length); if (n > 20) { log('parts ' + n); break; } await sleep(400); }
  await sleep(8000);
  log('reading meshes');
  const r = await p.evaluate(() => {
    const sc = window.__WS || (window.__DBG && window.__DBG.scene);
    const mesh = (n) => { let m = null; sc.traverse(o => { if (o.isMesh && o.name === n) m = o; }); return m; };
    const names = ['in_roof','in_floor','in_stair','in_balcony','in_parapet','in_misc'];
    const rows = {};
    for (const n of names) {
      const m = mesh(n);
      if (!m) { rows[n] = null; continue; }
      const mt = m.material || {};
      rows[n] = { count: m.count, kind: m.userData.kind || null, owned: !!m.userData.kindOwned,
        matType: mt.type, matColor: mt.color ? '#' + mt.color.getHexString() : null,
        vertexColors: !!mt.vertexColors, hasMap: !!mt.map, matId: mt.id,
        geo: m.geometry ? m.geometry.type : null,
        hasColorAttr: !!(m.geometry && m.geometry.attributes && m.geometry.attributes.color),
        inst0: m.instanceColor ? [0,1,2].map(k => +m.instanceColor.array[k].toFixed(3)) : null };
    }
    // قطع السقف: نفس تعريف 934 (تخن ٠٫٣ فوق ٢ م) — بس على ميش السقف لوحده
    const R = mesh('in_roof');
    let roofTop = 0, perHouse = [];
    if (R) {
      const a = R.instanceMatrix.array;
      for (let i = 0; i < R.count; i++) {
        const sy = Math.hypot(a[i*16+4], a[i*16+5], a[i*16+6]);
        if (Math.abs(sy - 0.3) < 0.011 && a[i*16+13] > 2) roofTop++;
      }
      const parts = window.__INTER.townParts();
      perHouse = parts.map(h => {
        const b = h.spot; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
        for (const q of (h.parts || [])) { if (q.x < x0) x0 = q.x; if (q.x > x1) x1 = q.x; if (q.z < z0) z0 = q.z; if (q.z > z1) z1 = q.z; }
        let n = 0;
        for (let i = 0; i < R.count; i++) { const x = a[i*16+12], z = a[i*16+14];
          if (x >= x0 - 0.6 && x <= x1 + 0.6 && z >= z0 - 0.6 && z <= z1 + 0.6) n++; }
        return n;
      });
    }
    const parts = window.__INTER.townParts();
    const roleCount = { roof:0, floor:0, stair:0, balcony:0, parapet:0, none:0 };
    for (const h of parts) for (const q of (h.parts || [])) {
      if (q.mat !== 'concrete' || q.noVisual) continue;
      roleCount[q.role || 'none']++;
    }
    return { houses: parts.length, rows, roofTop, roofInstTotal: R ? R.count : null,
      housesWithRoofPiece: perHouse.filter(n => n > 0).length,
      perHouseHistogram: perHouse.reduce((m, n) => { m[n] = (m[n] || 0) + 1; return m; }, {}),
      roleCount, info: window.__INTER.info(), shells: window.__TOWN_SHELLS && window.__TOWN_SHELLS.now ? window.__TOWN_SHELLS.now() : null,
      map: window.__MAPLOADED ? { id: window.__MAPLOADED.id, variant: window.__MAPLOADED.variant, scale: window.__MAPLOADED.scale } : null };
  });
  log(JSON.stringify(r, null, 1));
  await p.screenshot({ path: 'shot-roles.png' });
  log('shot-roles.png saved');
} finally { await b.close(); srv.close(); }

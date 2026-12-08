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
    const PBR = ['default','sand','concrete','metal','wood','tile_grey','rock','mud_brick','block_beige','stone','dirt_road','paint_blue','paint_orange','foliage','concrete_floor','brick_wall','container_blue','plaster_orange','dirt'];
    const wm = new Set(window.__DBG.worldMeshes || []);
    const sc = window.__DBG.scene;
    let total = 0, noMat = 0;
    const unkinded = {}, unkindedNoMap = {}; const orphans = [];
    const byKind = {};
    sc.traverse(o => {
      if (!o.isMesh) return;
      total++;
      const m = Array.isArray(o.material) ? o.material[0] : o.material;
      const kind = (o.userData && o.userData.kind) || null;
      const inWM = wm.has(o);
      const hasMap = !!(m && m.map);
      if (!m) noMat++;
      const key = (kind || '(no kind)') + '|' + (inWM ? 'wm' : 'notwm');
      const r = byKind[key] = byKind[key] || { n: 0, noMap: 0, kindPBR: kind ? PBR.indexOf(kind) >= 0 : false, types: {} };
      r.n++;
      if (!hasMap) r.noMap++;
      if (kind && PBR.indexOf(kind) >= 0 && !inWM && !hasMap && orphans.length < 14) {
        const chain = []; let q = o.parent; let d = 0;
        while (q && d < 4) { chain.push(String(q.name || q.type)); q = q.parent; d++; }
        orphans.push({ kind: kind, name: String(o.name || '(unnamed)'), parent: chain.join(' < '), verts: o.geometry && o.geometry.attributes && o.geometry.attributes.position ? o.geometry.attributes.position.count : null, pos: [+o.position.x.toFixed(1), +o.position.y.toFixed(1), +o.position.z.toFixed(1)] });
      }
      if (!kind) {
        const nm2 = String(o.name || '(unnamed)');
        unkinded[nm2] = (unkinded[nm2] || 0) + 1;
        if (!hasMap) unkindedNoMap[nm2] = (unkindedNoMap[nm2] || 0) + 1;
      }
      if (m) r.types[m.type] = (r.types[m.type] || 0) + 1;
    });
    // الملخص اللي بيهم: ميشات نوعها PBR وبره worldMeshes ومن غير تكستشر
    const risky = Object.entries(byKind).filter(([k, v]) => v.kindPBR && k.endsWith('notwm') && v.noMap > 0)
      .map(([k, v]) => ({ key: k, n: v.n, noMap: v.noMap, types: v.types }));
    const pbrInWMnoMap = Object.entries(byKind).filter(([k, v]) => v.kindPBR && k.endsWith('|wm') && v.noMap > 0)
      .map(([k, v]) => ({ key: k, n: v.n, noMap: v.noMap }));
    return { totalMeshes: total, noMaterial: noMat, worldMeshes: wm.size, riskyFallThrough: risky, pbrInWMnoMap,
      unkinded: Object.entries(unkinded).sort((a,b)=>b[1]-a[1]).slice(0,18).map(([k,v])=>k+' x'+v),
      unkindedNoMap: Object.entries(unkindedNoMap).sort((a,b)=>b[1]-a[1]).slice(0,18).map(([k,v])=>k+' x'+v),
      orphans: orphans };
  });
  log('OUT ' + JSON.stringify(out));
  log('LOGS ' + JSON.stringify(logs.slice(-8)));
} catch (e) { log('FAIL ' + String(e).slice(0, 240)); } finally { await b.close(); srv.close(); }

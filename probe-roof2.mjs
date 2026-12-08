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
    try { await p.waitForFunction("window.__WORLDART && window.__WORLDART.stats().built === true", { timeout: 20000, polling: 200 }); } catch (e) { log('built wait timeout'); }
    return p.evaluate(() => {
      const scene = window.__DBG && window.__DBG.scene;
      if (!scene) return { err: 'no scene' };
      const pathOf = (o) => { const a = []; let n = o; while (n) { a.unshift(n.name || n.type); n = n.parent; } return a.join('/'); };
      const boxOf = (mesh) => {
        const a = mesh.instanceMatrix.array, n = mesh.count;
        let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, z0 = 1e9, z1 = -1e9, above2 = 0, atZero = 0;
        for (let i = 0; i < n; i++) {
          const px = a[i * 16 + 12], py = a[i * 16 + 13], pz = a[i * 16 + 14];
          if (px < x0) x0 = px; if (px > x1) x1 = px;
          if (py < y0) y0 = py; if (py > y1) y1 = py;
          if (pz < z0) z0 = pz; if (pz > z1) z1 = pz;
          if (py > 2) above2++;
          if (Math.abs(px) < 0.001 && Math.abs(pz) < 0.001) atZero++;
        }
        return { x: [+x0.toFixed(1), +x1.toFixed(1)], y: [+y0.toFixed(1), +y1.toFixed(1)], z: [+z0.toFixed(1), +z1.toFixed(1)], above2, atZero };
      };
      const info = (mesh) => {
        const mm = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
        const e = mesh.matrixWorld.elements;
        return { name: mesh.name, path: pathOf(mesh), count: mesh.count,
          cap: mesh.instanceMatrix ? mesh.instanceMatrix.array.length / 16 : null,
          visible: mesh.visible, culled: mesh.frustumCulled,
          mwPos: [+e[12].toFixed(1), +e[13].toFixed(1), +e[14].toFixed(1)],
          mwScale: [+Math.hypot(e[0], e[1], e[2]).toFixed(2), +Math.hypot(e[4], e[5], e[6]).toFixed(2), +Math.hypot(e[8], e[9], e[10]).toFixed(2)],
          box: boxOf(mesh),
          m0: mesh.instanceMatrix ? Array.prototype.slice.call(mesh.instanceMatrix.array, 0, 16).map(v => +v.toFixed(2)) : null,
          m1: mesh.instanceMatrix && mesh.count > 1 ? Array.prototype.slice.call(mesh.instanceMatrix.array, 16, 32).map(v => +v.toFixed(2)) : null,
          kind: mesh.userData && mesh.userData.kind, matType: mm && mm.type,
          matColor: mm && mm.color ? mm.color.getHexString() : null };
      };
      const roofs = [], inter = [], all = [];
      scene.traverse(o => {
        if (!o.isMesh) return;
        if (/roof/.test(o.name)) roofs.push(info(o));
        if (o.parent && o.parent.name === 'interiors') inter.push(info(o));
        if (o.isInstancedMesh) all.push({ n: o.name, c: o.count, p: pathOf(o.parent || o) });
      });
      const roots = [];
      scene.traverse(o => { if (o.name === 'interiors') { roots.push({ path: pathOf(o), children: o.children.map(c => c.name + ':' + (c.count || 0)) }); } });
      return { inter: window.__INTER && window.__INTER.info ? window.__INTER.info() : null,
        worldart: window.__WORLDART && window.__WORLDART.stats ? window.__WORLDART.stats() : null,
        roots, roofs, inter, instCount: all.length,
        topNames: scene.children.map(c => c.name || c.type) };
    });
  };
  const first = await snap();
  log('ROOF ' + JSON.stringify(first));
  log('LOGS ' + JSON.stringify(logs.slice(-6)));
} catch (e) { log('FAIL ' + String(e).slice(0, 240)); } finally { await b.close(); srv.close(); }

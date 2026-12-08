
import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT = 9870 + Math.floor(Math.random() * 20), root = path.resolve('www');
const TAG = process.argv[2] || 'pubg';
const types = { '.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm' };
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') u = '/index.html';
  fs.readFile(path.join(root, u), (e, d) => { if (e) { r.writeHead(404); r.end('x'); return; } r.writeHead(200, { 'content-type': types[path.extname(u)] || 'application/octet-stream' }); r.end(d); }); });
await new Promise(res => srv.listen(PORT, res));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 120000,
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=915,412'] });
const errs = [];
const tryEval = async (p, fn, arg) => { try { return await p.evaluate(fn, arg); } catch (e) { return { __err: String(e).slice(0, 80) }; } };
try {
  const p = await b.newPage(); await p.setViewport({ width: 915, height: 412, hasTouch: true, isMobile: true });
  p.on('pageerror', e => errs.push(String(e.message).slice(0, 120)));
  await p.evaluateOnNewDocument(() => { try { localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ done:true, step:99 }));
    localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done:true, at:99 })); localStorage.setItem('maydan_view','tps'); } catch(e){} });
  await p.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded', timeout: 90000 });
  for (let i = 0; i < 25; i++) { const v = await tryEval(p, () => !!window.__START_MATCH); if (v === true) break; await sleep(1000); }
  const go = async () => { await tryEval(p, async () => { await Promise.race([ window.__START_MATCH('map_classic_falcon', { bots: 6 }), new Promise(r => setTimeout(r, 20000)) ]); return 1; }); await sleep(7000); };
  await go();
  let v = await tryEval(p, () => ({ sc: !!(window.__DBG && window.__DBG.scene), bots: (window.__BOTS ? window.__BOTS().length : -1), pl: !!window.__PLAYER }));
  console.log('after1', JSON.stringify(v));
  if (!v || !(v.bots > 0)) { await go(); v = await tryEval(p, () => ({ sc: !!(window.__DBG && window.__DBG.scene), bots: (window.__BOTS ? window.__BOTS().length : -1), pl: !!window.__PLAYER })); console.log('after2', JSON.stringify(v)); }
  const ready = !!(v && v.bots > 0);
  console.log('ready', ready, 'errs', errs.length);
  const shot = async (dist, name) => {
    await tryEval(p, (d) => {
      if (!window.__PIN_LOOP) {
        window.__PIN = { d };
        window.__PIN_LOOP = setInterval(() => {
          const q = window.__PIN; if (!q) return;
          const bots = window.__BOTS ? window.__BOTS() : [];
          const vis = bots.filter(x => x.vis); const t = vis[0] || bots[0]; if (!t) return;
          const P = window.__PLAYER.P;
          P.x = t.x; P.z = t.z + q.d;
          const dx = t.x - P.x, dz = t.z - P.z, L = Math.hypot(dx, dz) || 1;
          P.yaw = Math.atan2(-dx / L, -dz / L); P.pitch = -0.06;
        }, 30);
      }
      window.__PIN.d = d; return 1;
    }, dist);
    await sleep(1500);
    fs.writeFileSync('/downloads/chars-' + TAG + '-' + name + '.png', Buffer.from(await p.screenshot({ encoding: 'base64' }), 'base64'));
  };
  await tryEval(p, () => { if (window.__PIN_LOOP) { clearInterval(window.__PIN_LOOP); window.__PIN_LOOP = null; } return 1; });
  await sleep(1200);
  fs.writeFileSync('/downloads/chars-' + TAG + '-tps-player.png', Buffer.from(await p.screenshot({ encoding: 'base64' }), 'base64'));
  await shot(3.4, 'front-3m4');
  await shot(4.6, 'front-4m6');
  const read = await tryEval(p, () => {
    const sc = window.__DBG.scene; const out = [];
    sc.traverse(o => {
      if (!o.isMesh || !o.material) return;
      const m = Array.isArray(o.material) ? o.material[0] : o.material;
      const n = (o.name || '') + '|' + (m.name || '');
      if (/head|face|body|skin/i.test(n) && out.length < 20) out.push({ n: n.slice(0, 50), col: m.color ? '#' + m.color.getHexString() : null,
        map: m.map ? (m.map.image && m.map.image.width ? m.map.image.width + 'x' + m.map.image.height : 'img') : null, vis: o.visible });
    });
    const bots = window.__BOTS ? window.__BOTS() : [];
    return { mats: out, bots: bots.length, first: bots[0] ? { x: +bots[0].x.toFixed(2), z: +bots[0].z.toFixed(2), vis: !!bots[0].vis } : null, view: window.__VIEW || null };
  });
  console.log(JSON.stringify(read).slice(0, 1600));
  console.log('pageerrors', errs.length, errs.slice(0, 2));
} catch (e) { console.log('FATAL', String(e).slice(0, 300)); }
finally { try { await b.close(); } catch(e){} try { srv.close(); } catch(e){} }

/* بوابة w3i: فريمان 960×540 من ورا اللاعب واقف — m416 وبعدها akm في نفس الجلسة.
   + تشخيص الأرض (طبقات) والحجار السودة (scatter rock) على البيلد الحالي. */
import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const W = 960, H = 540;
const PORT = 9880 + Math.floor(Math.random() * 15), root = path.resolve('www');
const types = { '.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm' };
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') u = '/index.html';
  fs.readFile(path.join(root, u), (e, d) => { if (e) { r.writeHead(404); r.end('x'); return; } r.writeHead(200, { 'content-type': types[path.extname(u)] || 'application/octet-stream' }); r.end(d); }); });
await new Promise(res => srv.listen(PORT, res));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 120000,
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=' + W + ',' + H] });
const errs = [];
const tryEval = async (p, fn, arg) => { try { return await p.evaluate(fn, arg); } catch (e) { return { __err: String(e).slice(0, 120) }; } };
const diag = (p) => tryEval(p, () => {
  const sc = window.__DBG.scene, out = { id: (window.__MAPLOADED && window.__MAPLOADED.id) || null, ground: [], rocks: 0, houses: window.__TOWNHOUSE_STATS || null };
  sc.traverse(o => { if (!o.isMesh) return; const m = o.material; if (!m || Array.isArray(m)) return;
    const ud = m.userData || {};
    if (ud.gdKind || ud.gdMap) out.ground.push((ud.gdKind || '?') + '@' + (ud.gdMap || '?'));
    const n = (o.name || '') + '|' + (m.name || '');
    if (/rock|صخر/i.test(n) && o.visible) out.rocks++; });
  out.tps = window.__T && window.__T.tpsinfo ? window.__T.tpsinfo() : null;
  out.wid = window.__T && window.__T.W ? window.__T.W.id : null;
  out.view = window.__VIEW && window.__VIEW.get ? window.__VIEW.get() : null;
  return out; });
try {
  const p = await b.newPage(); await p.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
  p.on('pageerror', e => errs.push(String(e.message).slice(0, 120)));
  await p.evaluateOnNewDocument(() => { try { localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ done:true, step:99 }));
    localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done:true, at:99 })); localStorage.setItem('maydan_view','tps'); } catch(e){} });
  await p.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded', timeout: 90000 });
  for (let i = 0; i < 20; i++) { if (await tryEval(p, () => !!window.__START_MATCH) === true) break; await sleep(800); }
  await tryEval(p, async () => { await Promise.race([ window.__START_MATCH('map_arena_saha', { bots: 2 }), new Promise(r => setTimeout(r, 15000)) ]); return 1; });
  for (let i = 0; i < 45; i++) { const id = await tryEval(p, () => (window.__MAPLOADED && window.__MAPLOADED.id) || null); if (id === 'map_arena_saha') break; await sleep(800); }
  await tryEval(p, () => { window.__VIEW && window.__VIEW.set && window.__VIEW.set('tps'); return 1; });
  await sleep(2500);
  const shot = async (name) => { const d = await diag(p);
    await tryEval(p, (t) => { let x = document.getElementById('__st'); if (!x) { x = document.createElement('div'); x.id = '__st';
      x.style.cssText = 'position:fixed;left:8px;top:8px;z-index:99999;font:bold 18px monospace;color:#fff;background:#000a;padding:3px 7px;border-radius:4px'; document.body.appendChild(x); }
      x.textContent = t; return 1; }, (d.id || '?') + ' · ' + (d.wid || '?'));
    fs.writeFileSync('/downloads/w3i-' + name + '.png', Buffer.from(await p.screenshot({ encoding: 'base64' }), 'base64'));
    console.log(name, JSON.stringify(d)); };
  await shot('m416');
  await tryEval(p, () => { window.__T.setWeapon('akm'); return 1; });
  await sleep(3000);
  await shot('akm');
  console.log('errs', errs.length, JSON.stringify(errs.slice(0, 3)));
} finally { await b.close(); srv.close(); }

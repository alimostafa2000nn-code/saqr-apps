/* بوابة gfx-saha8 (946): هل الأرض بتتلبّس في أول فريم بعد تبديل الخريطة؟
   + هل التلبيس بيتسرّب لخريطة البلدة؟ فريمان 960×540 وفيهم __MAPLOADED.id مطبوع. */
import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const W = 960, H = 540;
const PORT = 9920 + Math.floor(Math.random() * 20), root = path.resolve('www');
const types = { '.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm' };
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') u = '/index.html';
  fs.readFile(path.join(root, u), (e, d) => { if (e) { r.writeHead(404); r.end('x'); return; } r.writeHead(200, { 'content-type': types[path.extname(u)] || 'application/octet-stream' }); r.end(d); }); });
await new Promise(res => srv.listen(PORT, res));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 180000,
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=' + W + ',' + H] });
const errs = [];
const tryEval = async (p, fn, arg) => { try { return await p.evaluate(fn, arg); } catch (e) { return { __err: String(e).slice(0, 140) }; } };
const stamp = async (p, id) => { await tryEval(p, (t) => { let d = document.getElementById('__probeStamp');
  if (!d) { d = document.createElement('div'); d.id = '__probeStamp'; d.style.cssText = 'position:fixed;left:8px;top:8px;z-index:99999;font:bold 20px monospace;color:#fff;background:#000a;padding:4px 8px;border-radius:4px'; document.body.appendChild(d); }
  d.textContent = t; return 1; }, id); };
const groundState = (p) => tryEval(p, () => { const out = []; const sc = window.__DBG.scene;
  sc.traverse(o => { if (!o.isMesh) return; const m = o.material; if (!m || Array.isArray(m)) return;
    const ud = m.userData || {}; if (!(ud.gdKind || ud.gdMap)) return;
    out.push({ n: (o.name || '?').slice(0, 24), kind: ud.gdKind, map: ud.gdMap, col: m.color ? '#' + m.color.getHexString() : null, vis: o.visible }); });
  return { id: (window.__MAPLOADED && window.__MAPLOADED.id) || null, ground: out }; });
const shot = async (p, name) => { const gs = await groundState(p); await stamp(p, String(gs.id));
  fs.writeFileSync('/downloads/ground946-' + name + '.png', Buffer.from(await p.screenshot({ encoding: 'base64' }), 'base64'));
  console.log(name, JSON.stringify(gs)); return gs; };
try {
  const p = await b.newPage(); await p.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
  p.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
  await p.evaluateOnNewDocument(() => { try { localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ done:true, step:99 }));
    localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done:true, at:99 })); localStorage.setItem('maydan_view','tps'); } catch(e){} });
  await p.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded', timeout: 90000 });
  for (let i = 0; i < 25; i++) { if (await tryEval(p, () => !!window.__START_MATCH) === true) break; await sleep(1000); }
  await tryEval(p, async () => { await Promise.race([ window.__START_MATCH('map_arena_saha', { bots: 2 }), new Promise(r => setTimeout(r, 20000)) ]); return 1; });
  await sleep(5000);
  // (١) البلدة: نحمّل خريطة البلدة بعد ما الساحة اتلبست — أقوى اختبار للتسريب
  await tryEval(p, () => { window.__T.loadMap('map_classic_falcon'); return 1; });
  await sleep(3500);
  await shot(p, 'town');
  // (٢) رجوع للساحة: فريم على +٠٫٥ ثانية من تبديل __MAPLOADED.id
  const t0 = Date.now();
  await tryEval(p, () => { window.__T.loadMap('map_arena_saha'); return 1; });
  let flipped = null;
  for (let i = 0; i < 400; i++) {
    const id = await tryEval(p, () => (window.__MAPLOADED && window.__MAPLOADED.id) || null);
    if (id === 'map_arena_saha') { flipped = Date.now(); break; }
    await sleep(25);
  }
  console.log('flip_after_ms', flipped ? flipped - t0 : null);
  if (flipped) { const wait = 500 - (Date.now() - flipped); if (wait > 0) await sleep(wait); }
  await shot(p, 'arena-plus05');
  await sleep(2500);
  await shot(p, 'arena-plus30');
  console.log('errs', errs.length, JSON.stringify(errs.slice(0, 5)));
} finally { await b.close(); srv.close(); }

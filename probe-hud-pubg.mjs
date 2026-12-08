
import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT = 9900 + Math.floor(Math.random() * 20), root = path.resolve('www');
const types = { '.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm' };
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') u = '/index.html';
  fs.readFile(path.join(root, u), (e, d) => { if (e) { r.writeHead(404); r.end('x'); return; } r.writeHead(200, { 'content-type': types[path.extname(u)] || 'application/octet-stream' }); r.end(d); }); });
await new Promise(res => srv.listen(PORT, res));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 90000,
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=915,412'] });
const tryEval = async (p, fn, arg) => { try { return await p.evaluate(fn, arg); } catch (e) { return { __err: String(e).slice(0, 70) }; } };
try {
  const p = await b.newPage(); await p.setViewport({ width: 915, height: 412, hasTouch: true, isMobile: true });
  await p.evaluateOnNewDocument(() => { try { localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ done:true, step:99 }));
    localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done:true, at:99 })); } catch(e){} });
  await p.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded', timeout: 60000 });
  for (let i = 0; i < 15; i++) { const v = await tryEval(p, () => !!window.__START_MATCH); if (v === true) break; await sleep(1000); }
  await tryEval(p, async () => { await Promise.race([ window.__START_MATCH('map_classic_falcon'), new Promise(r => setTimeout(r, 10000)) ]); return 1; });
  await sleep(6000);
  fs.writeFileSync('/downloads/hud-pubg-frame.png', Buffer.from(await p.screenshot({ encoding: 'base64' }), 'base64'));
  console.log('shot hud');
  const dom = await tryEval(p, () => {
    const rect = (n) => { if (!n) return null; const r = n.getBoundingClientRect();
      return [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)]; };
    const byId = (id) => document.getElementById(id);
    const ids = ['stick','joy','stick-base','li-near','btn-fire','btn-aim','btn-jump','btn-crouch','btn-prone','hp','health','team','minimap','map','compass','ammo','slots','weapons'];
    const found = {};
    for (const id of ids) if (byId(id)) found[id] = rect(byId(id));
    const all = [...document.querySelectorAll('[id]')].map(n => ({ id: n.id, r: rect(n) }))
      .filter(o => o.r && o.r[2] > 18 && o.r[3] > 18 && o.r[1] > 0)
      .map(o => o.id + '@' + o.r.join(','));
    const txt = (document.body.innerText || '');
    const hits = ['بطارية','شنطة'].map(k => ({ k, has: txt.indexOf(k) >= 0 }));
    return { found, all: all.slice(0, 70), capsule: hits, botCount: window.__BOTS ? window.__BOTS().length : -1 };
  });
  console.log('DOM', JSON.stringify(dom).slice(0, 2600));
  const bc = await tryEval(p, () => (window.__BOTS ? window.__BOTS().length : -1));
  if (bc > 0) {
    await tryEval(p, () => {
      window.__PIN = { d: 3.4 };
      window.__PIN_LOOP = setInterval(() => {
        const q = window.__PIN; const bots = window.__BOTS ? window.__BOTS() : [];
        const vis = bots.filter(x => x.vis); const t = vis[0] || bots[0]; if (!t) return;
        const P = window.__PLAYER.P; P.x = t.x; P.z = t.z + q.d;
        const dx = t.x - P.x, dz = t.z - P.z, L = Math.hypot(dx, dz) || 1;
        P.yaw = Math.atan2(-dx / L, -dz / L); P.pitch = -0.06;
      }, 30); return 1;
    });
    await sleep(2500);
    fs.writeFileSync('/downloads/chars-pubg-front.png', Buffer.from(await p.screenshot({ encoding: 'base64' }), 'base64'));
    console.log('shot char bots=' + bc);
  } else console.log('no bots');
} catch (e) { console.log('FATAL', String(e).slice(0, 200)); }
finally { try { await b.close(); } catch(e){} try { srv.close(); } catch(e){} }

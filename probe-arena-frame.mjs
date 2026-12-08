
import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT = 9950 + Math.floor(Math.random() * 20), root = path.resolve('www');
const types = { '.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm' };
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') u = '/index.html';
  fs.readFile(path.join(root, u), (e, d) => { if (e) { r.writeHead(404); r.end('x'); return; } r.writeHead(200, { 'content-type': types[path.extname(u)] || 'application/octet-stream' }); r.end(d); }); });
await new Promise(res => srv.listen(PORT, res));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 60000,
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=915,412'] });
const te = async (p, fn, a) => { try { return await p.evaluate(fn, a); } catch (e) { return { __e: String(e).slice(0, 60) }; } };
try {
  const p = await b.newPage(); await p.setViewport({ width: 915, height: 412, hasTouch: true, isMobile: true });
  await p.evaluateOnNewDocument(() => { try { localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ done:true, step:99 }));
    localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done:true, at:99 })); } catch(e){} });
  await p.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded', timeout: 45000 });
  for (let i = 0; i < 12; i++) { const v = await te(p, () => !!window.__START_MATCH); if (v === true) break; await sleep(1000); }
  await te(p, async () => { await Promise.race([ window.__START_MATCH('map_arena_yard'), new Promise(r => setTimeout(r, 8000)) ]); return 1; });
  await sleep(4500);
  const st = await te(p, () => ({ bots: window.__BOTS ? window.__BOTS().length : -1, map: window.__MAPLOADED ? window.__MAPLOADED.id : null, mode: (window.__MODES && window.__MODES.state) ? window.__MODES.state().mode : null }));
  console.log('state', JSON.stringify(st));
  fs.writeFileSync('/downloads/arena-frame.png', Buffer.from(await p.screenshot({ encoding: 'base64' }), 'base64'));
  console.log('shot ok');
} catch (e) { console.log('FATAL', String(e).slice(0, 160)); }
finally { try { await b.close(); } catch(e){} try { srv.close(); } catch(e){} }

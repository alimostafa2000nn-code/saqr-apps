
import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT = 9950 + Math.floor(Math.random() * 20), root = path.resolve('www');
const types = { '.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm' };
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') u = '/index.html';
  fs.readFile(path.join(root, u), (e, d) => { if (e) { r.writeHead(404); r.end('x'); return; } r.writeHead(200, { 'content-type': types[path.extname(u)] || 'application/octet-stream' }); r.end(d); }); });
await new Promise(res => srv.listen(PORT, res));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 60000,
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size='+(process.env.W||640)+','+(process.env.H||360)] });
const te = async (p, fn, a) => { try { return await p.evaluate(fn, a); } catch (e) { return { __e: String(e).slice(0, 60) }; } };
try {
  const p = await b.newPage(); await p.setViewport({ width: +(process.env.W||640), height: +(process.env.H||360), hasTouch: true, isMobile: true });
  await p.evaluateOnNewDocument(() => { try { localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ done:true, step:99 }));
    localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done:true, at:99 })); } catch(e){} });
  await p.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded', timeout: 45000 });
  for (let i = 0; i < 12; i++) { const v = await te(p, () => !!window.__START_MATCH); if (v === true) break; await sleep(1000); }
  await te(p, async () => { await Promise.race([ window.__START_MATCH('map_arena_saha'), new Promise(r => setTimeout(r, 8000)) ]); return 1; });
  const sample = async () => await te(p, async () => {
    const m = window.__MAPLOADED || null;
    const sm = window.__SCALED_MAP || null;
    const bs = (sm && sm.buildings) || [];
    return { map: m && m.id, houses: m && m.houses, n: bs.length, ids: bs.map(b => b.id).join(','),
      pre: sm && sm.__pre ? sm.__pre.buildings : null, space: sm && sm.__spaceSkipped,
      path: sm && sm.__path, scale: sm && sm.__mapScale,
      ground: sm && sm.ground ? sm.ground.map(g=>g.id+':'+g.material).join(',') : null };
  });
  await sleep(+(process.env.WAIT||9500));
  console.log('T12 ' + JSON.stringify(await sample()));
  const _base='/downloads/saha-frame-'+(process.env.W||640)+'x'+(process.env.H||360);
  fs.writeFileSync(_base+'.png', Buffer.from(await p.screenshot({ encoding: 'base64' }), 'base64'));
  console.log('shot ok');
  if (process.env.LATE) {
  await sleep(3000);
  fs.writeFileSync(_base+'-late.png', Buffer.from(await p.screenshot({ encoding: 'base64' }), 'base64'));
  console.log('shot late ok');
  }
} catch (e) { console.log('FATAL', String(e).slice(0, 160)); }
finally { try { await b.close(); } catch(e){} try { srv.close(); } catch(e){} }

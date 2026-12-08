import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8931, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const log=m=>process.stdout.write('[shot] '+m+'\n');
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:200000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=320,180']});
try{
  const p=await b.newPage(); await p.setViewport({width:320,height:180,hasTouch:true,isMobile:true});
  p.on('console',m=>{const t=m.text(); if(t.indexOf('[world]')>=0||t.indexOf('pbr')>=0) log('CONSOLE '+t.slice(0,200));});
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));localStorage.setItem('maydan_view','tps');}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForFunction('window.__START_MATCH',{timeout:60000,polling:300}); log('ready');
  await p.evaluate(async()=>{ try{window.__GFXSET&&window.__GFXSET('low')}catch(e){} try{window.__GFXSET&&window.__GFXSET('low')}catch(e){} await window.__START_MATCH('map_classic_falcon',{bots:0}); });
  log('match'); await sleep(6000);
  try{ await p.waitForFunction("window.__WORLDART && window.__WORLDART.stats().built === true",{timeout:30000,polling:300}); }catch(e){ log('built timeout'); }
  const snap = async () => {
    try { await p.waitForFunction("window.__WORLDART && window.__WORLDART.stats().built === true", { timeout: 20000, polling: 200 }); } catch (e) { log('built timeout'); }
    return p.evaluate(() => {
      const sc = window.__DBG && window.__DBG.scene; if (!sc) return { err: 'no scene' };
      let m = null, W = null;
      sc.traverse(o => { if (o.isMesh && o.name === 'in_roof') m = o; if (o.isMesh && o.name === 'in_wall') W = o; });
      if (!m) return { err: 'no in_roof' };
      const mm = Array.isArray(m.material) ? m.material[0] : m.material;
      const A = m.instanceMatrix.array, WA = W ? W.instanceMatrix.array : null;
      const wp = [];
      if (WA) for (let i = 0; i < W.count; i++) wp.push({ x: WA[i * 16 + 12], y: WA[i * 16 + 13], z: WA[i * 16 + 14], sy: WA[i * 16 + 5], sx: WA[i * 16] });
      const roofs = [];
      for (let i = 0; i < A.length / 16; i++) { const sy = A[i * 16 + 5], ty = A[i * 16 + 13];
        if (Math.abs(sy - 0.3) < 0.011 && ty > 2) roofs.push({ x: A[i * 16 + 12], y: ty, z: A[i * 16 + 14] }); }
      const tp = window.__INTER.townParts() || [];
      const rows = tp.map(h => {
        const ps = h.parts || []; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
        for (const p of ps) { if (p.x < x0) x0 = p.x; if (p.x > x1) x1 = p.x; if (p.z < z0) z0 = p.z; if (p.z > z1) z1 = p.z; }
        const inb = (p) => p.x >= x0 - 0.6 && p.x <= x1 + 0.6 && p.z >= z0 - 0.6 && p.z <= z1 + 0.6;
        const ws = wp.filter(inb), rs = roofs.filter(inb);
        const wTop = ws.length ? Math.max.apply(null, ws.map(p => p.y + p.sy / 2)) : null;
        const rBot = rs.length ? Math.min.apply(null, rs.map(p => p.y - 0.15)) : null;
        return { hh: h.spot.h, wTop: wTop === null ? null : +wTop.toFixed(2), rBot: rBot === null ? null : +rBot.toFixed(2),
          gap: (wTop !== null && rBot !== null) ? +(rBot - wTop).toFixed(2) : null, wallN: ws.length };
      });
      const gaps = rows.map(r => r.gap).filter(v => v !== null);
      return { map: window.__WORLDART.stats().map, built: window.__WORLDART.stats().built,
        mapinfo: window.__MAPINFO ? window.__MAPINFO() : null,
        houses: rows.length,
        wallTopNearH: rows.filter(r => r.wTop !== null && Math.abs(r.wTop - r.hh) < 0.1).length,
        gapMin: gaps.length ? +Math.min.apply(null, gaps).toFixed(2) : null,
        gapMax: gaps.length ? +Math.max.apply(null, gaps).toFixed(2) : null,
        sample: rows.slice(0, 6),
        worst: rows.slice().sort((a, b) => (b.gap || 0) - (a.gap || 0)).slice(0, 4) };
    });
  };
  const info = await snap();
  log('WALLS ' + JSON.stringify(info));
  const camFound=await p.evaluate(()=>{
    const sc=window.__DBG&&window.__DBG.scene; if(!sc) return 'no-scene';
    let cam=null; sc.traverse(o=>{ if(o.isCamera) cam=o; });
    if(!cam) return 'no-camera-in-scene';
    const tp=(window.__INTER&&window.__INTER.townParts)?window.__INTER.townParts():[]; const c=tp.length?tp[0].spot:{x:0,z:0}; cam.position.set(c.x-13,1.7,c.z-13); cam.lookAt(c.x,3.4,c.z); cam.updateMatrixWorld(true); window.__C=c;
    const Q=cam.quaternion.clone();
    const orig=cam.updateMatrixWorld.bind(cam);
    cam.updateMatrixWorld=(f)=>{ cam.position.set(c.x-13,1.7,c.z-13); cam.quaternion.copy(Q); return orig(f); };
    window.__LOCKCAM=cam;
    return 'moved';
  });
  log('cam: '+camFound);
  await sleep(1500);
  try{ fs.writeFileSync('/downloads/street-clay.png',Buffer.from(await p.screenshot({type:'png',encoding:'base64'}),'base64')); log('shot ok'); }
  catch(e){ log('shot fail '+String(e).slice(0,100)); }
}catch(e){ log('FATAL '+String(e).slice(0,200)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8991, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const log=m=>process.stdout.write('[r] '+m+'\n');
const MODE=process.argv[2]||'char';
const W=915, H=412;
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:120000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size='+W+','+H]});
try{
  const p=await b.newPage(); await p.setViewport({width:W,height:H,hasTouch:true,isMobile:true});
  p.on('pageerror',e=>log('PAGEERR '+String(e).slice(0,120)));
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));localStorage.setItem('maydan_view','tps');}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:70000});
  await p.waitForFunction('window.__START_MATCH',{timeout:80000,polling:300}); log('ready');
  await p.evaluate(async()=>{ try{window.__GFXSET&&window.__GFXSET('low')}catch(e){} await window.__START_MATCH('map_classic_falcon',{}); });
  await sleep(4000); log('match');
  const r=await p.evaluate((MODE)=>{
    const o={};
    for (const el of [...document.body.children]) if (el.tagName!=='CANVAS') el.style.display='none';
    const ws=window.__WS, ren=window.__REN, cam=window.__CAMOBJ, P=window.__PLAYER&&window.__PLAYER.P;
    o.has={ws:!!ws,ren:!!ren,cam:!!cam,P:!!P};
    if(!ws||!ren||!cam||!P) return o;
    try{ window.__LIGHT.setTimeOfDay(MODE==='char'?16.2:17.55); }catch(e){}
    try{ window.__PAUSED=true; }catch(e){}
    const px=P.x, pz=P.z, py=P.y;
    o.p=[+px.toFixed(2),+py.toFixed(2),+pz.toFixed(2)];
    if(MODE==='char'){
      try{ ren.setClearColor(0x00ff00,1); }catch(e){}
      cam.fov=34; cam.near=0.05; cam.far=120; cam.updateProjectionMatrix();
      const a=0.55, d=2.4;
      cam.position.set(px+Math.sin(a)*d, py+1.15, pz+Math.cos(a)*d);
      cam.lookAt(px, py+0.95, pz);
    } else {
      try{ ren.setClearColor(0x9fb0c4,1); }catch(e){}
      cam.fov=52; cam.near=0.1; cam.far=900; cam.updateProjectionMatrix();
      cam.position.set(px+20, 1.5, pz+30);
      cam.lookAt(px-6, 6.0, pz-10);
    }
    cam.updateMatrixWorld(true);
    ren.render(ws, cam);
    o.done=1; return o;
  }, MODE);
  log(JSON.stringify(r));
  fs.writeFileSync('/downloads/lobby-char-raw.png', await p.screenshot({type:'png'}));
  log('shot char');
  if (process.env.BOTH==='1') {
    const r2=await p.evaluate(()=>{
      const ws=window.__WS, ren=window.__REN, cam=window.__CAMOBJ, P=window.__PLAYER.P;
      try{ window.__LIGHT.setTimeOfDay(17.55); }catch(e){}
      try{ ren.setClearColor(0x9fb0c4,1); }catch(e){}
      cam.fov=52; cam.near=0.1; cam.far=900; cam.updateProjectionMatrix();
      cam.position.set(P.x+20, 1.5, P.z+30); cam.lookAt(P.x-6, 6.0, P.z-10); cam.updateMatrixWorld(true);
      ren.render(ws, cam); return {ok:1};
    });
    log('bg '+JSON.stringify(r2));
    await sleep(300);
    fs.writeFileSync('/downloads/lobby-bg-raw.png', await p.screenshot({type:'png'}));
    log('shot bg');
  }
}catch(e){ log('FATAL '+String(e).slice(0,160)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

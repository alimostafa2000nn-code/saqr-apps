import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT='www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(8872);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const pg=await b.newPage();await pg.setViewport({width:760,height:400});
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,160)));
await pg.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1','{"done":true,"step":9}');localStorage.setItem('maydan_tutorial_v1','{"done":true}');localStorage.setItem('maydan_gfx','low');}catch(e){}});
await pg.goto('http://localhost:8872/?touch',{waitUntil:'domcontentloaded',timeout:120000});
await sleep(5000);
await pg.evaluate(()=>{try{if(window.__TUT)__TUT.skip();const d=document.getElementById('tut');if(d){d.classList.remove('on');d.style.display='none'}if(window.__FR)__FR.skip();if(window.__MENU){__MENU.setPlayer({name:'علي'});__MENU.startMatch();}}catch(e){}});
await sleep(9000);
const r=await pg.evaluate(()=>{try{
  if(window.__TUT)__TUT.skip();
  __T.setBots(8,2);
  const snap=(label)=>{
    const P=__T.P, out=[];
    for(const bo of (window.__BOTS.list?window.__BOTS.list():[])){
      const dx=bo.x-P.x, dz=bo.z-P.z, d=Math.sqrt(dx*dx+dz*dz);
      const ch=bo._ch||null;
      let clip=null, sk=0;
      if(ch){ ch.traverse&&ch.traverse(o=>{if(o.isSkinnedMesh)sk++}); clip=(ch.userData&&ch.userData.rig&&ch.userData.rig.cur)||null; }
      out.push({d:+d.toFixed(1), dressed:!!ch, clip, sk});
    }
    out.sort((a,b)=>a.d-b.d);
    return {label, n:out.length, dressed:out.filter(o=>o.dressed).length, clips:out.map(o=>o.clip).filter(Boolean), near:out.slice(0,3).map(o=>({d:o.d,dr:o.dressed,clip:o.clip}))};
  };
  __T.step(120,1/60);
  const a=snap('t0');
  __T.step(240,1/60);
  const b2=snap('t1');
  // teleport the player next to the nearest bot to force the 45 m switch
  const bots=(window.__BOTS.list?window.__BOTS.list():[]); const P=__T.P;
  let best=null,bd=1e9; for(const bo of bots){const dx=bo.x-P.x,dz=bo.z-P.z,d=Math.hypot(dx,dz); if(d<bd){bd=d;best=bo}}
  if(best){ P.x=best.x+3; P.z=best.z+3; }
  __T.step(6,1/60);
  const c=snap('after-teleport');
  return {a,b2,c};
}catch(e){return {err:e.message}}});
console.log('SPAWN',JSON.stringify(r));
await pg.screenshot({path:'/downloads/spawn.png'});
await b.close();srv.close();

import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT='www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(8818);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:1598,height:719});
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,140)));
await pg.goto('http://localhost:8818/?touch',{waitUntil:'domcontentloaded',timeout:120000});
await sleep(3500);
await pg.evaluate(()=>{try{localStorage.setItem('maydan_tutorial_v1','{"done":true,"at":0}');localStorage.setItem('maydan_firstrun_v1','{"done":true,"step":99}')}catch(e){}});
await pg.reload({waitUntil:'domcontentloaded'});
await sleep(4000);
await pg.evaluate(()=>{try{if(window.__TUT)__TUT.skip();if(window.__FR)__FR.skip();__MENU.setPlayer({name:'علي'});__MENU.startMatch();}catch(e){}});
await sleep(9000);
let nsk=0; for(let i=0;i<25;i++){ nsk=await pg.evaluate(()=>{let c=0; try{__DBG.scene.traverse(o=>{if(o.isSkinnedMesh)c++;});}catch(e){} return c;}); if(nsk>0) break; await sleep(1000); }
console.log('WAITED',nsk);
console.log('VALS',await pg.evaluate(()=>{try{
  if(window.__TUT)__TUT.skip(); const d=document.getElementById('tut'); if(d){d.classList.remove('on');d.style.display='none'}
  __T.setBots(3,1); __T.step(20,1/60);
  const D=window.__DOORS||[]; let sun=null,hemi=null,amb=null;
  __DBG.scene.traverse(o=>{ if(o.isDirectionalLight&&o.intensity>2)sun=o; if(o.isHemisphereLight)hemi=o; if(o.isAmbientLight)amb=o; });
  const P=__T.P; const dd=D[0]||{x:P.x+16,z:P.z};
  P.x=dd.x+16; P.z=dd.z; P.y=0;
  P.yaw=Math.atan2(-(dd.x-P.x),-(dd.z-P.z)); P.pitch=0.02;
  __T.step(12,1/60);
  const dy=sun?(sun.position.y-P.y):0, dx=sun?(sun.position.x-P.x):0, dz=sun?(sun.position.z-P.z):0;
  const el=Math.round(Math.atan2(dy,Math.hypot(dx,dz))*180/Math.PI);
  const L=__LIGHT.debug?__LIGHT.debug():{};
  return JSON.stringify({door0:dd,sunI:sun?sun.intensity:null,hemiI:hemi?hemi.intensity:null,ambI:amb?amb.intensity:null,sunEl:el,shadow:sun?sun.shadow.mapSize.x:null,dbg:L});
}catch(e){return 'ERR '+e.message}}));
await pg.screenshot({path:'/downloads/hero_a.png'});
console.log('VALS2',await pg.evaluate(()=>{try{
  const D=window.__DOORS||[]; const P=__T.P; const dd=D[0]||{x:P.x,z:P.z};
  P.x=dd.x; P.z=dd.z+16; P.y=0; P.yaw=Math.atan2(-(dd.x-P.x),-(dd.z-P.z)); P.pitch=0.02;
  __T.step(12,1/60); return JSON.stringify({p:[Math.round(P.x),Math.round(P.z)]});
}catch(e){return 'ERR '+e.message}}));
await pg.screenshot({path:'/downloads/hero_b.png'});
await b.close();srv.close();

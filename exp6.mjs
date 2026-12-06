import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT='www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(8810);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:1000,height:560});
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,140)));
await pg.goto('http://localhost:8810/?touch',{waitUntil:'domcontentloaded',timeout:120000});
await sleep(3500);
await pg.evaluate(()=>{try{localStorage.setItem('maydan_tutorial_v1','{"done":true,"at":0}');localStorage.setItem('maydan_firstrun_v1','{"done":true,"step":99}')}catch(e){}});
await pg.reload({waitUntil:'domcontentloaded'});
await sleep(4000);
await pg.evaluate(()=>{try{if(window.__TUT)__TUT.skip();if(window.__FR)__FR.skip();__MENU.setPlayer({name:'علي'});__MENU.startMatch();}catch(e){}});
await sleep(9000);
const sel = ()=>pg.evaluate(()=>{try{
  if(window.__TUT)__TUT.skip(); const d=document.getElementById('tut'); if(d){d.classList.remove('on');d.style.display='none'}
  __T.setBots(2,1); __T.step(20,1/60);
  const P=__T.P; window.__PM5=[];
  __DBG.scene.traverse(o=>{ if(!o.isSkinnedMesh) return; const v=new o.position.constructor(); o.getWorldPosition(v);
    if(Math.hypot(v.x-P.x,v.z-P.z)<2 && o.material) window.__PM5.push(o); });
  return window.__PM5.length;
}catch(e){return 'ERR '+e.message}});
console.log('PLAYER_MESHES', await sel());
await pg.screenshot({path:'/downloads/e5_a.png'});
console.log('NORECV', await pg.evaluate(()=>{try{ window.__PM5.forEach(o=>{ o.receiveShadow=false; }); __T.step(3,1/60); return window.__PM5.length; }catch(e){return 'ERR '+e.message}}));
await pg.screenshot({path:'/downloads/e5_b.png'});
console.log('NOMAP', await pg.evaluate(()=>{try{ window.__PM5.forEach(o=>{ o.receiveShadow=false; o.material.map=null; o.material.normalMap=null; o.material.needsUpdate=true; }); __T.step(3,1/60); return window.__PM5.length; }catch(e){return 'ERR '+e.message}}));
await pg.screenshot({path:'/downloads/e5_c.png'});
await b.close();srv.close();

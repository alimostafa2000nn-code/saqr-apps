import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT='www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(8844);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const pg=await b.newPage();await pg.setViewport({width:760,height:400});
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,160)));
await pg.evaluateOnNewDocument(()=>{try{
  localStorage.setItem('maydan_view','fps');
  localStorage.setItem('maydan_firstrun_v1','{"done":true,"step":9}');
  localStorage.setItem('maydan_tutorial_v1','{"done":true}');
  localStorage.setItem('maydan_gfx','low');
}catch(e){}});
await pg.goto('http://localhost:8844/?touch',{waitUntil:'domcontentloaded',timeout:120000});
await sleep(5000);
const info=await pg.evaluate(()=>{try{
  if(window.__TUT)__TUT.skip(); const d=document.getElementById('tut'); if(d){d.classList.remove('on');d.style.display='none'}
  if(window.__FR)__FR.skip();
  if(window.__MENU){__MENU.setPlayer({name:'علي'});__MENU.startMatch();}
  return 'started';
}catch(e){return 'ERR '+e.message}});
console.log('INFO',info);
await sleep(9000);
const r2=await pg.evaluate(()=>{try{
  if(window.__TUT)__TUT.skip();
  if(__T.loadMap)__T.loadMap('map_classic_falcon');
  __T.setBots(2,2); if(__T.setWeapon)__T.setWeapon('m416');
  __T.step(6,1/60);
  const cv=document.querySelector('canvas');
  for(const ch of document.body.children){ if(ch!==cv) ch.style.display='none'; }
  __T.step(3,1/60);
  const W=__T.W||null; let s='';
  if(W&&W.prim){const p=new THREE.Vector3();W.prim.getWorldPosition(p);s='prim '+p.toArray().map(v=>+v.toFixed(2)).join(',')+' vis '+W.prim.visible;}
  return 'ok '+s;
}catch(e){return 'ERR '+e.message}});
console.log('STEP',r2);
await pg.screenshot({path:'/downloads/fps.png'});
await b.close();srv.close();

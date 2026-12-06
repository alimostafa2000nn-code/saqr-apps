import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT='www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(8793);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:1200,height:540});
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,140)));
await pg.goto('http://localhost:8793/?touch',{waitUntil:'domcontentloaded',timeout:120000});
await sleep(5000);
await pg.evaluate(()=>{try{localStorage.setItem('maydan_tutorial_v1','{"done":true,"at":0}');localStorage.setItem('maydan_firstrun_v1','{"done":true,"step":99}')}catch(e){}});
await pg.reload({waitUntil:'domcontentloaded'});
await sleep(5500);
await pg.evaluate(()=>{try{if(window.__TUT)__TUT.skip();if(window.__FR)__FR.skip();__MENU.setPlayer({name:'علي'});__MENU.startMatch();}catch(e){}});
await sleep(9000);
console.log('NEAR',await pg.evaluate(()=>{try{
  if(window.__TUT)__TUT.skip(); const d=document.getElementById('tut'); if(d){d.classList.remove('on');d.style.display='none'}
  try{__LIGHT.setTimeOfDay(12)}catch(e){}
  __T.setBots(6,1); __T.step(40,1/60);
  const P=__T.P; const out=[];
  window.__PLAYERMATS=[];
  __DBG.scene.traverse(o=>{ if(!o.isSkinnedMesh) return;
    const v=new o.position.constructor(); o.getWorldPosition(v);
    const d2=Math.hypot(v.x-P.x, v.z-P.z);
    if(d2<4){ const m=o.material; window.__PLAYERMATS.push(m);
      out.push({n:m.name||'',col:m.color?m.color.getHexString():'',mt:m.metalness,rg:m.roughness,map:!!m.map,d:+d2.toFixed(1),skinned:!!o.isSkinnedMesh,cast:o.castShadow,recv:o.receiveShadow}); } });
  return JSON.stringify(out.slice(0,8));
}catch(e){return 'ERR '+e.message}}));
await pg.screenshot({path:'/downloads/dark_c.png'});
console.log('WHITE',await pg.evaluate(()=>{try{window.__PLAYERMATS.forEach(m=>{try{m.color.setHex(0xffffff);m.needsUpdate=true}catch(e){}});__T.step(3,1/60);return window.__PLAYERMATS.length}catch(e){return 'ERR '+e.message}}));
await pg.screenshot({path:'/downloads/dark_d.png'});
await b.close();srv.close();

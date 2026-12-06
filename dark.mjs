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
console.log('DUMP',await pg.evaluate(()=>{try{
  if(window.__TUT)__TUT.skip(); const d=document.getElementById('tut'); if(d){d.classList.remove('on');d.style.display='none'}
  try{__LIGHT.setTimeOfDay(12)}catch(e){}
  __T.setBots(6,1); __T.step(40,1/60);
  const lights=[];
  __DBG.scene.traverse(o=>{ if(o.isLight) lights.push({t:o.type,i:+o.intensity.toFixed(2),cast:!!o.castShadow,c:o.color?o.color.getHexString():'',pos:[+o.position.x.toFixed(1),+o.position.y.toFixed(1),+o.position.z.toFixed(1)],shadow:o.shadow?{bias:o.shadow.bias,nb:o.shadow.normalBias,map:o.shadow.map?o.shadow.map.width:null,cam:(o.shadow.camera.right-o.shadow.camera.left)}:null}); });
  const mats=[]; let sk=0;
  __DBG.scene.traverse(o=>{ if(o.isSkinnedMesh){sk++; const m=o.material; if(m&&mats.length<6) mats.push({n:m.name||'',mt:+(m.metalness===undefined?-1:m.metalness).toFixed(2),rg:+(m.roughness===undefined?-1:m.roughness).toFixed(2),col:m.color?m.color.getHexString():'',map:!!m.map,mapCS:m.map&&m.map.colorSpace?m.map.colorSpace:'',envI:m.envMapIntensity,vis:o.visible,pos:[+o.getWorldPosition(new o.position.constructor()).x.toFixed(1),+o.getWorldPosition(new o.position.constructor()).y.toFixed(1),+o.getWorldPosition(new o.position.constructor()).z.toFixed(1)]}); } });
  return JSON.stringify({lights,skinned:sk,mats,exp:+__FT().avg,expo:null});
}catch(e){return 'ERR '+e.message}}));
await pg.screenshot({path:'/downloads/dark_a.png'});
console.log('B',await pg.evaluate(()=>{try{let n=0;__DBG.scene.traverse(o=>{if(o.isLight&&o.castShadow){o.castShadow=false;n++}});__T.step(3,1/60);return 'shadows off '+n}catch(e){return 'ERR '+e.message}}));
await pg.screenshot({path:'/downloads/dark_b.png'});
await b.close();srv.close();

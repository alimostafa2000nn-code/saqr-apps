import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT='www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(8815);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:1000,height:560});
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,140)));
await pg.goto('http://localhost:8815/?touch',{waitUntil:'domcontentloaded',timeout:120000});
await sleep(3500);
await pg.evaluate(()=>{try{localStorage.setItem('maydan_tutorial_v1','{"done":true,"at":0}');localStorage.setItem('maydan_firstrun_v1','{"done":true,"step":99}')}catch(e){}});
await pg.reload({waitUntil:'domcontentloaded'});
await sleep(4000);
await pg.evaluate(()=>{try{if(window.__TUT)__TUT.skip();if(window.__FR)__FR.skip();__MENU.setPlayer({name:'علي'});__MENU.startMatch();}catch(e){}});
await sleep(9000);
let nsk=0; for(let i=0;i<25;i++){ nsk=await pg.evaluate(()=>{let c=0; try{__DBG.scene.traverse(o=>{if(o.isSkinnedMesh)c++;});}catch(e){} return c;}); if(nsk>0) break; await sleep(1000); }
console.log('WAITED',nsk);
console.log('SIDE',await pg.evaluate(()=>{try{
  if(window.__TUT)__TUT.skip(); const d=document.getElementById('tut'); if(d){d.classList.remove('on');d.style.display='none'}
  __T.setBots(2,1); __T.step(20,1/60);
  window.__SM=[]; const seen=new Set();
  __DBG.scene.traverse(o=>{ if(!o.isSkinnedMesh||!o.material) return; const arr=Array.isArray(o.material)?o.material:[o.material];
    arr.forEach(m=>{ if(!seen.has(m)){ seen.add(m); window.__SM.push(m); } }); });
  return JSON.stringify({mats:window.__SM.length, side0:window.__SM[0]?window.__SM[0].side:-1});
}catch(e){return 'ERR '+e.message}}));
await pg.screenshot({path:'/downloads/s_a.png'});
console.log('DOUBLE',await pg.evaluate(()=>{try{ window.__SM.forEach(m=>{ m.side=2; m.needsUpdate=true; }); __T.step(3,1/60); return window.__SM.length; }catch(e){return 'ERR '+e.message}}));
await pg.screenshot({path:'/downloads/s_b.png'});
console.log('BACK',await pg.evaluate(()=>{try{ window.__SM.forEach(m=>{ m.side=1; m.needsUpdate=true; }); __T.step(3,1/60); return window.__SM.length; }catch(e){return 'ERR '+e.message}}));
await pg.screenshot({path:'/downloads/s_c.png'});
await b.close();srv.close();

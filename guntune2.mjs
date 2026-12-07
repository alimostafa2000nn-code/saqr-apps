import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT='www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(8817);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:1000,height:560});
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,140)));
await pg.goto('http://localhost:8817/?touch',{waitUntil:'domcontentloaded',timeout:120000});
await sleep(3500);
await pg.evaluate(()=>{try{localStorage.setItem('maydan_tutorial_v1','{"done":true,"at":0}');localStorage.setItem('maydan_firstrun_v1','{"done":true,"step":99}')}catch(e){}});
await pg.reload({waitUntil:'domcontentloaded'});
await sleep(4000);
await pg.evaluate(()=>{try{if(window.__TUT)__TUT.skip();if(window.__FR)__FR.skip();__MENU.setPlayer({name:'علي'});__MENU.startMatch();}catch(e){}});
await sleep(9000);
let nsk=0; for(let i=0;i<25;i++){ nsk=await pg.evaluate(()=>{let c=0; try{__DBG.scene.traverse(o=>{if(o.isSkinnedMesh)c++;});}catch(e){} return c;}); if(nsk>0) break; await sleep(1000); }
console.log('WAITED',nsk);
for(let k=0;k<70;k++){const v=await pg.evaluate(()=>{try{return (window.__CHARVARS&&window.__CHARVARS.loaded)||0}catch(e){return 0}});if(v>=20)break;await sleep(1000);}
console.log('VARS',await pg.evaluate(()=>{try{return JSON.stringify(window.__CHARVARS||{})}catch(e){return '{}'}}));
await sleep(1200);
console.log('CAP',await pg.evaluate(()=>{try{
  if(window.__TUT)__TUT.skip(); const d=document.getElementById('tut'); if(d){d.classList.remove('on');d.style.display='none'}
  __T.setBots(2,1); __T.step(20,1/60);
  const P=__T.P; const out=[];
  __DBG.scene.traverse(o=>{ if(!o.isSkinnedMesh||!o.material) return; const v=new o.position.constructor(); o.getWorldPosition(v);
    if(Math.hypot(v.x-P.x,v.z-P.z)<2) out.push((o.material.name||'')+':'+(o.material.color?o.material.color.getHexString():'')); });
  return JSON.stringify({vars:window.__CHARVARS, pm:out.slice(0,9)});
}catch(e){return 'ERR '+e.message}}));
console.log('GUN', JSON.stringify(await pg.evaluate(()=>{try{
 const g=window.__GUN, h=window.__GUNHAND;
 if(!g) return {gun:null};
 const V=g.position.constructor;
 const gp=new V(); g.getWorldPosition(gp);
 const hp=new V(); if(h) h.getWorldPosition(hp);
 return {info:window.__GUNINFO, gpos:[+gp.x.toFixed(2),+gp.y.toFixed(2),+gp.z.toFixed(2)], hpos:h?[+hp.x.toFixed(2),+hp.y.toFixed(2),+hp.z.toFixed(2)]:null, gs:+g.scale.x.toFixed(3), parent:g.parent&&(g.parent.name||g.parent.type)};
}catch(e){return {err:e.message}}})));
const tunes=[{n:'A',t:{rx:0.25,ry:2.10,rz:0.35}},{n:'B',t:{rx:0.55,ry:2.30,rz:0.35}},{n:'C',t:{rx:0.25,ry:2.60,rz:0.35}},{n:'D',t:{rx:0.60,ry:2.60,rz:0.35}}];
for(const u of tunes){
  await pg.evaluate((tt)=>{try{window.__GUNSET(tt); if(window.__T)__T.step(2,1/60);}catch(e){}}, u.t);
  await sleep(600);
  await pg.screenshot({path:'/downloads/gun'+u.n+'.png'});
}
await pg.screenshot({path:'/downloads/gunprobe2.png'});
await b.close();srv.close();

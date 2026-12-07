import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT='www';
const MIME={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':MIME[path.extname(p)]||'application/octet-stream'});r.end(d)}})}).listen(8823);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:1280,height:720});
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,160)));
await pg.goto('http://localhost:8823/?touch',{waitUntil:'domcontentloaded',timeout:120000});
await sleep(3000);
await pg.evaluate(()=>{try{localStorage.setItem('maydan_tutorial_v1','{"done":true,"at":0}');localStorage.setItem('maydan_firstrun_v1','{"done":true,"step":99}')}catch(e){}});
await pg.reload({waitUntil:'domcontentloaded'});
await sleep(4000);
const hideTut=()=>{try{if(window.__TUT)__TUT.skip();if(window.__FR)__FR.skip();for(const id of ['tut','firstrun','loadout']){const d=document.getElementById(id);if(d){d.classList.remove('on');d.style.display='none'}}}catch(e){}};
console.log('BOOT',await pg.evaluate(()=>{try{__TUT&&__TUT.skip();__FR&&__FR.skip();__MENU.setPlayer({name:'علي'});return JSON.stringify(__MENU.startMatch());}catch(e){return 'ERR '+e.message}}));
await sleep(7000);
console.log('LO',await pg.evaluate(()=>{try{const s=__LOADOUT.state();__LOADOUT.close();__LOADOUT.confirm();return JSON.stringify(s);}catch(e){return 'ERR '+e.message}}));
await sleep(12000);
console.log('LIVE',await pg.evaluate(()=>{try{__T.setBots(0,0);__T.step(12,1/60);const s=__T.state();return JSON.stringify({id:s.id,pos:s.pos});}catch(e){return 'ERR '+e.message}}));
await sleep(400);
const shot=async(name,fn)=>{console.log(name,await pg.evaluate(fn));await sleep(500);await pg.screenshot({path:'/downloads/'+name+'.png'});};
// ١) الخريطة من فوق
await shot('shot-map-above',()=>{try{
  let cam=null;__DBG.scene.traverse(o=>{if(o.isPerspectiveCamera)cam=o});
  cam.position.set(8,250,14);cam.lookAt(0,0,0);cam.fov=52;cam.updateProjectionMatrix();__T.step(0,1/60);
  return JSON.stringify({cam:cam.position.toArray().map(v=>+v.toFixed(0)),fov:cam.fov});}catch(e){return 'ERR '+e.message}});
// ٢) جوّه بيت
await shot('shot-interior',()=>{try{
  const I=__INTER,sp=I.info().dressedSpots[0],r=sp.r||0,c=Math.cos(r),s=Math.sin(r);
  const W=(lx,lz)=>[sp.x+lx*c+lz*s, sp.z-lx*s+lz*c];
  const f=sp.face||'+z';
  const dIn = (f==='+z'||f==='-z') ? [0,(f==='+z'?1:-1)] : [(f==='+x'?1:-1),0];
  const p0=W(-dIn[0]*2.2,-dIn[1]*2.2), p1=W(dIn[0]*2.5,dIn[1]*2.5);
  __T.P.x=p0[0];__T.P.z=p0[1];__T.P.y=1.7;__T.P.pitch=-0.03;
  __T.P.yaw=Math.atan2(-(p1[0]-p0[0]),-(p1[1]-p0[1]));
  __T.step(18,1/60);
  return JSON.stringify({spot:sp,p0:p0.map(v=>+v.toFixed(1))});}catch(e){return 'ERR '+e.message}});
// ٣) السلم من جوّه
await shot('shot-stairs',()=>{try{
  const I=__INTER,sp=I.info().dressedSpots[0],r=sp.r||0,c=Math.cos(r),s=Math.sin(r);
  const W=(lx,lz)=>[sp.x+lx*c+lz*s, sp.z-lx*s+lz*c];
  const h=sp.h, w=sp.w, d=sp.d;
  const tall=h>=5.2;
  const sx = tall ? (w/2-1.15) : (-w/2+1.15);
  const z0 = tall ? d*0.18 : (d/2-1.0);
  const p0=W(sx-1.6, z0+1.4), p1=W(sx, z0-1.6);
  __T.P.x=p0[0];__T.P.z=p0[1];__T.P.y=1.7;__T.P.pitch=0.10;
  __T.P.yaw=Math.atan2(-(p1[0]-p0[0]),-(p1[1]-p0[1]));
  __T.step(18,1/60);
  return JSON.stringify({sx:sx,z0:z0,tall:tall});}catch(e){return 'ERR '+e.message}});
// ٤) على السطح
await shot('shot-roof',()=>{try{
  const I=__INTER,sp=I.info().dressedSpots[0],r=sp.r||0,c=Math.cos(r),s=Math.sin(r);
  const W=(lx,lz)=>[sp.x+lx*c+lz*s, sp.z-lx*s+lz*c];
  const p0=W(-sp.w*0.30, 0), p1=W(sp.w*0.45, sp.d*0.35);
  __T.P.x=p0[0];__T.P.z=p0[1];__T.P.y=sp.h+1.7;__T.P.pitch=-0.12;
  __T.P.yaw=Math.atan2(-(p1[0]-p0[0]),-(p1[1]-p0[1]));
  __T.step(18,1/60);
  return JSON.stringify({y:+__T.P.y.toFixed(2),roof:sp.h});}catch(e){return 'ERR '+e.message}});
// ٥) ضرب من الشباك (من جوّه على الفتحة)
await shot('shot-window',()=>{try{
  const I=__INTER,sp=I.info().dressedSpots[0],r=sp.r||0,c=Math.cos(r),s=Math.sin(r);
  const W=(lx,lz)=>[sp.x+lx*c+lz*s, sp.z-lx*s+lz*c];
  const sideX=sp.w/2-0.9;
  const p0=W(-0.6,0), p1=W(sideX+3,0);
  __T.P.x=p0[0];__T.P.z=p0[1];__T.P.y=1.7;__T.P.pitch=-0.02;
  __T.P.yaw=Math.atan2(-(p1[0]-p0[0]),-(p1[1]-p0[1]));
  __T.step(18,1/60);
  return JSON.stringify({p0:p0.map(v=>+v.toFixed(1))});}catch(e){return 'ERR '+e.message}});
await b.close();srv.close();

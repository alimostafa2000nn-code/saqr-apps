import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT='www';
const MIME={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':MIME[path.extname(p)]||'application/octet-stream'});r.end(d)}})}).listen(8824);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:1100,height:620});
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,120)));
await pg.goto('http://localhost:8824/?touch',{waitUntil:'domcontentloaded',timeout:120000});
await sleep(3000);
await pg.evaluate(()=>{try{localStorage.setItem('maydan_tutorial_v1','{"done":true,"at":0}');localStorage.setItem('maydan_firstrun_v1','{"done":true,"step":99}')}catch(e){}});
await pg.reload({waitUntil:'domcontentloaded'});
await sleep(4000);
console.log('BOOT',await pg.evaluate(()=>{try{__TUT&&__TUT.skip();__FR&&__FR.skip();__MENU.setPlayer({name:'علي'});__MENU.startMatch();return 'ok'}catch(e){return 'ERR '+e.message}}));
await sleep(6500);
console.log('LO',await pg.evaluate(()=>{try{__LOADOUT.close();__LOADOUT.confirm();return 'ok'}catch(e){return 'ERR '+e.message}}));
await sleep(12000);
console.log('LIVE',await pg.evaluate(()=>{try{__T.setBots(0,0);__VIEW.set('fps');__T.step(8,1/60);const s=__T.state();return JSON.stringify({id:s.id,pos:s.pos});}catch(e){return 'ERR '+e.message}}));
const shot=async(n,fn)=>{const r=await pg.evaluate(fn);await sleep(350);await pg.screenshot({path:'/downloads/'+n+'.png'});console.log(n,r);};
await shot('shot-interior',()=>{try{
  const sp=__INTER.info().dressedSpots[0],r=sp.r||0,c=Math.cos(r),s=Math.sin(r);
  const W=(lx,lz)=>[sp.x+lx*c+lz*s, sp.z-lx*s+lz*c];
  const f=sp.face||'+z';
  const din=(f==='+z'||f==='-z')?[0,(f==='+z'?1:-1)]:[(f==='+x'?1:-1),0];
  const p0=W(-din[0]*3.4,-din[1]*3.4), p1=W(din[0]*4,din[1]*4);
  __T.P.x=p0[0];__T.P.z=p0[1];__T.P.y=1.7;__T.P.pitch=-0.02;__T.P.vy=0;
  __T.P.yaw=Math.atan2(-(p1[0]-p0[0]),-(p1[1]-p0[1]));__T.step(8,1/60);
  return JSON.stringify({x:+__T.P.x.toFixed(1),z:+__T.P.z.toFixed(1),y:+__T.P.y.toFixed(2)});}catch(e){return 'ERR '+e.message}});
await shot('shot-stairs',()=>{try{
  const sp=__INTER.info().dressedSpots[0],r=sp.r||0,c=Math.cos(r),s=Math.sin(r);
  const W=(lx,lz)=>[sp.x+lx*c+lz*s, sp.z-lx*s+lz*c];
  const tall=sp.h>=5.2, sx=tall?(sp.w/2-1.15):(-sp.w/2+1.15), z0=tall?sp.d*0.18:(sp.d/2-1.0);
  const p0=W(sx-2.0,z0+2.2), p1=W(sx,z0-1.0);
  __T.P.x=p0[0];__T.P.z=p0[1];__T.P.y=1.7;__T.P.pitch=0.16;__T.P.vy=0;
  __T.P.yaw=Math.atan2(-(p1[0]-p0[0]),-(p1[1]-p0[1]));__T.step(8,1/60);
  return JSON.stringify({sx:sx,z0:+z0.toFixed(1),h:sp.h});}catch(e){return 'ERR '+e.message}});
await shot('shot-roof',()=>{try{
  const sp=__INTER.info().dressedSpots[0],r=sp.r||0,c=Math.cos(r),s=Math.sin(r);
  const W=(lx,lz)=>[sp.x+lx*c+lz*s, sp.z-lx*s+lz*c];
  const p0=W(-sp.w*0.28,0), p1=W(sp.w*0.5,sp.d*0.4);
  __T.P.x=p0[0];__T.P.z=p0[1];__T.P.y=sp.h+1.7;__T.P.pitch=-0.14;__T.P.vy=0;
  __T.P.yaw=Math.atan2(-(p1[0]-p0[0]),-(p1[1]-p0[1]));__T.step(8,1/60);
  return JSON.stringify({y:+__T.P.y.toFixed(2),roof:sp.h});}catch(e){return 'ERR '+e.message}});
await shot('shot-window',()=>{try{
  const sp=__INTER.info().dressedSpots[0],r=sp.r||0,c=Math.cos(r),s=Math.sin(r);
  const W=(lx,lz)=>[sp.x+lx*c+lz*s, sp.z-lx*s+lz*c];
  const p0=W(-sp.w*0.22,0), p1=W(sp.w*0.7,0);
  __T.P.x=p0[0];__T.P.z=p0[1];__T.P.y=1.7;__T.P.pitch=0.0;__T.P.vy=0;
  __T.P.yaw=Math.atan2(-(p1[0]-p0[0]),-(p1[1]-p0[1]));__T.step(8,1/60);
  return JSON.stringify({p0:p0.map(v=>+v.toFixed(1))});}catch(e){return 'ERR '+e.message}});
await shot('shot-map-above',()=>{try{
  __T.P.x=0;__T.P.z=0;__T.P.y=215;__T.P.pitch=-1.35;__T.P.vy=0;__T.step(1,1/60);
  return JSON.stringify({y:+__T.P.y.toFixed(0),pitch:__T.P.pitch});}catch(e){return 'ERR '+e.message}});
await b.close();srv.close();

import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const MODE=process.argv[2]||'above';
const ROOT='www';
const MIME={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':MIME[path.extname(p)]||'application/octet-stream'});r.end(d)}})}).listen(8830+Math.floor(Math.random()*40));
const PORT=srv.address().port;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:1280,height:720});
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,120)));
await pg.goto('http://localhost:'+PORT+'/?touch',{waitUntil:'domcontentloaded',timeout:90000});
await sleep(2500);
await pg.evaluate(()=>{try{localStorage.setItem('maydan_tutorial_v1','{"done":true,"at":0}');localStorage.setItem('maydan_firstrun_v1','{"done":true,"step":99}');localStorage.setItem('maydan_view','fps')}catch(e){}});
await pg.reload({waitUntil:'domcontentloaded'});
await sleep(3500);
console.log('BOOT',await pg.evaluate(()=>{try{__TUT&&__TUT.skip();__FR&&__FR.skip();__MENU.setPlayer({name:'علي'});__MENU.startMatch();return 'ok'}catch(e){return 'ERR '+e.message}}));
await sleep(5000);
console.log('LO',await pg.evaluate(()=>{try{__LOADOUT.close();__LOADOUT.confirm();
  for(const id of ['loadout','lo','loadoutPanel','tut','firstrun']){const d=document.getElementById(id);if(d){d.classList.remove('on');d.style.display='none'}}
  document.querySelectorAll('[data-lo],.lo-panel,.loadout').forEach(d=>{d.classList.remove('on');d.style.display='none'});
  return 'ok'}catch(e){return 'ERR '+e.message}}));
await sleep(6000);
console.log('LIVE',await pg.evaluate(()=>{try{__T.setBots(0,0);__T.step(6,1/60);const s=__T.state();return JSON.stringify({id:s.id,pos:s.pos});}catch(e){return 'ERR '+e.message}}));
await pg.evaluate(()=>{try{__LOADOUT.close();const d=document.getElementById('lo');if(d){d.classList.remove('on');d.style.display='none'}}catch(e){}});
const r=await pg.evaluate((MODE)=>{
  try{
    const P=__T.P;
    if(MODE==='above'){
      __VIEW.set('fps'); P.x=0; P.z=0; P.y=118; P.pitch=-1.52; P.vy=0; P.dead=0;
      __T.step(1,1/60);
      return JSON.stringify({y:+P.y.toFixed(0),cam:window.__CAM()});
    }
    if(MODE==='inside'){
      const I=__INTER, sp=I.info().dressedSpots.find(s=>s.w>18)||I.info().dressedSpots[0];
      const r0=sp.r||0,c=Math.cos(r0),s=Math.sin(r0);
      const W=(lx,lz)=>[sp.x+lx*c+lz*s, sp.z-lx*s+lz*c];
      const p0=W(0,-(sp.d/2-1.6)), p1=W(0,sp.d*0.45);
      __VIEW.set('fps');
      P.x=p0[0];P.z=p0[1];P.y=1.7;P.vy=0;P.pitch=0.02;
      P.yaw=Math.atan2(-(p1[0]-p0[0]),-(p1[1]-p0[1]));
      __T.step(10,1/60);
      return JSON.stringify({spot:{x:sp.x,z:sp.z,w:sp.w,d:sp.d,h:sp.h,face:sp.face},p0:p0.map(v=>+v.toFixed(1))});
    }
    // player angle: تالت شخص في الشارع قصاد البيوت
    const I=__INTER, sp=I.info().dressedSpots[0];
    const r0=sp.r||0,c=Math.cos(r0),s=Math.sin(r0);
    const W=(lx,lz)=>[sp.x+lx*c+lz*s, sp.z-lx*s+lz*c];
    const p0=W(-sp.w*0.2, sp.d/2+7.5), p1=W(0,0);
    __VIEW.set('tps');
    P.x=p0[0];P.z=p0[1];P.y=1.7;P.vy=0;P.pitch=0.06;
    P.yaw=Math.atan2(-(p1[0]-p0[0]),-(p1[1]-p0[1]));
    __T.step(14,1/60);
    return JSON.stringify({p0:p0.map(v=>+v.toFixed(1))});
  }catch(e){return 'ERR '+e.message}},MODE);
console.log('SHOT',MODE,r);
await sleep(400);
await pg.screenshot({path:'/downloads/arena-'+MODE+'.png'});
console.log('done',MODE);
await b.close();srv.close();

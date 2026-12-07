import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const MODE=process.argv[2]||'player';
const T0=Date.now(); const log=(...a)=>console.log(((Date.now()-T0)/1000).toFixed(1)+'s',...a);
const ROOT='www';
const MIME={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':MIME[path.extname(p)]||'application/octet-stream'});r.end(d)}})}).listen(8871);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:960,height:540});
pg.on('pageerror',e=>log('PAGEERR',e.message.slice(0,120)));
await pg.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_tutorial_v1','{"done":true,"at":0}');localStorage.setItem('maydan_firstrun_v1','{"done":true,"step":99}');localStorage.setItem('maydan_view','tps')}catch(e){}});
await pg.goto('http://localhost:8871/?touch',{waitUntil:'domcontentloaded',timeout:60000});
log('loaded');
await pg.evaluate(()=>{try{__VP&&__VP({post:false,gtao:false,bloom:false})}catch(e){}});
await sleep(2500);
log('start',await pg.evaluate(()=>{try{__TUT&&__TUT.skip();__FR&&__FR.skip();const p=window.__START_MATCH('map_arena_saqr',{players:1,bots:0,botSide:'vs'});return 'ok'}catch(e){return 'ERR '+e.message}}));
await sleep(3000);
log('confirm',await pg.evaluate(()=>{try{__LOADOUT&&__LOADOUT.confirm&&__LOADOUT.confirm();const d=document.getElementById('lo');if(d){d.classList.remove('on');d.style.display='none'}return 'ok'}catch(e){return 'ERR '+e.message}}));
try{
  await pg.waitForFunction('window.__INTER && __INTER.info() && __INTER.info().townDressed > 0 && Math.abs(__T.P.x) < 52 && Math.abs(__T.P.z) < 52', {timeout:75000, polling:400});
  log('arena built', await pg.evaluate(()=>JSON.stringify({boot:(window.__BOOT?__BOOT():null),p:[Math.round(__T.P.x),Math.round(__T.P.z)],town:__INTER.info().townDressed})));
}catch(e){ log('WAIT FAIL', e.message.slice(0,80)); }
log('live',await pg.evaluate(()=>{try{__T.setBots(0,0);__T.step(4,1/60);const s=__T.state();const d=document.getElementById('lo');if(d){d.classList.remove('on');d.style.display='none'}return JSON.stringify({pos:s.pos,loVis:d?d.style.display:null,canv:!!document.querySelector('canvas')})}catch(e){return 'ERR '+e.message}}));
const r=await pg.evaluate((MODE)=>{
  try{
    const P=__T.P;
    if(MODE==='above'){ __VIEW.set('fps'); P.x=0;P.z=0;P.y=110;P.pitch=-1.50;P.vy=0; __T.step(1,1/60); return JSON.stringify({cam:__CAM()}); }
    if(MODE==='inside'){
      const sp=(__INTER.info().dressedSpots.find(s=>s.w>18)||__INTER.info().dressedSpots[0]);
      const r0=sp.r||0,c=Math.cos(r0),s=Math.sin(r0),W=(lx,lz)=>[sp.x+lx*c+lz*s, sp.z-lx*s+lz*c];
      const p0=W(0,-(sp.d/2-1.8)), p1=W(0,sp.d*0.4);
      __VIEW.set('fps'); P.x=p0[0];P.z=p0[1];P.y=1.7;P.vy=0;P.pitch=0.03;
      P.yaw=Math.atan2(-(p1[0]-p0[0]),-(p1[1]-p0[1])); __T.step(8,1/60);
      return JSON.stringify({spot:{x:sp.x,z:sp.z,w:sp.w,d:sp.d,h:sp.h},p0:p0.map(v=>+v.toFixed(1))});
    }
    const sp=__INTER.info().dressedSpots[0];
    const r0=sp.r||0,c=Math.cos(r0),s=Math.sin(r0),W=(lx,lz)=>[sp.x+lx*c+lz*s, sp.z-lx*s+lz*c];
    const p0=W(-sp.w*0.15, sp.d/2+8.0), p1=W(0,0);
    __VIEW.set('tps'); P.x=p0[0];P.z=p0[1];P.y=1.7;P.vy=0;P.pitch=0.05;
    P.yaw=Math.atan2(-(p1[0]-p0[0]),-(p1[1]-p0[1])); __T.step(5,1/60);
    return JSON.stringify({p0:p0.map(v=>+v.toFixed(1))});
  }catch(e){return 'ERR '+e.message}},MODE);
log('posed',MODE,r);
log('shooting');
let saved=false;
try{
  const durl=await pg.evaluate(()=>{try{const c=document.querySelector('canvas');return c?c.toDataURL('image/png'):''}catch(e){return 'ERR '+e.message}});
  if(durl && durl.indexOf('data:image/png;base64,')===0){
    fs.writeFileSync('/downloads/arena-'+MODE+'.png', Buffer.from(durl.split(',')[1],'base64'));
    log('saved canvas', (Buffer.from(durl.split(',')[1],'base64').length/1024).toFixed(0)+'KB');
    saved=true;
  } else log('canvas fail', String(durl).slice(0,60));
}catch(e){ log('canvas err', e.message.slice(0,80)); }
if(!saved) { await pg.screenshot({path:'/downloads/arena-'+MODE+'.png'}); }
log('saved','/downloads/arena-'+MODE+'.png');
await b.close();srv.close();

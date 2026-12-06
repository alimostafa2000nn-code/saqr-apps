import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT='www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(8795);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:1000,height:560});
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,140)));
await pg.goto('http://localhost:8795/?touch',{waitUntil:'domcontentloaded',timeout:120000});
await sleep(3500);
await pg.evaluate(()=>{try{localStorage.setItem('maydan_tutorial_v1','{"done":true,"at":0}');localStorage.setItem('maydan_firstrun_v1','{"done":true,"step":99}')}catch(e){}});
await pg.reload({waitUntil:'domcontentloaded'});
await sleep(4000);
await pg.evaluate(()=>{try{if(window.__TUT)__TUT.skip();if(window.__FR)__FR.skip();__MENU.setPlayer({name:'علي'});__MENU.startMatch();}catch(e){}});
await sleep(6500);
for (const h of [12]) {
  const r = await pg.evaluate(()=>{try{
    if(window.__TUT&&__TUT.skip)__TUT.skip();
    const d=document.getElementById('tut'); if(d){d.classList.remove('on');d.style.display='none'}
    __T.setBots(6,1);
    const P=__T.P; const tx=22.86, tz=-84.09;
    P.x=tx+6; P.z=tz+6; P.y=0;
    P.yaw=Math.atan2(-(tx-P.x),-(tz-P.z)); P.pitch=0.05;
    __T.step(10,1/60);
    return JSON.stringify({p:[+P.x.toFixed(1),+P.z.toFixed(1)]});
  }catch(e){return 'ERR '+e.message}});
console.log('TOD', r);
  await pg.screenshot({path:'/downloads/noon_'+h+'.png'});
}
await b.close();srv.close();

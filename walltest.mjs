import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT='www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(8777);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:1200,height:540});
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,200)));
await pg.goto('http://localhost:8777/',{waitUntil:'domcontentloaded',timeout:120000});
await sleep(7000);
await pg.evaluate(async()=>{await __T.loadMap('map_classic_falcon');__T.setBots(14,2);});
await sleep(300);
const out=await pg.evaluate(()=>{try{
  const P=__T.P;
  const bs=__DBG.boxes.filter(b=>(b.h||0)>3.5&&(b.w||0)*(b.d||0)>20).sort((a,b)=>(b.w*b.d)-(a.w*a.d));
  const bx=bs[0];
  if(!bx) return 'no box';
  // الكاميرا ورا اللاعب = جوه الحيطة
  P.x=bx.x+bx.w/2+0.9; P.z=bx.z; P.y=0; P.pitch=0; P.yaw=-Math.PI/2;
  __T.step(4,1/60);
  const wall={box:{x:bx.x,z:bx.z,w:bx.w,d:bx.d,h:bx.h,k:bx.k},cam:__CAM()};
  // نفس الوضع بس في العراء بعيد عن أي مبنى
  P.x=bx.x+bx.w/2+60; P.z=bx.z+60; P.yaw=-Math.PI/2; P.pitch=0;
  __T.step(4,1/60);
  const open={cam:__CAM()};
  P.x=bx.x+bx.w/2+0.9; P.z=bx.z; P.pitch=0; P.yaw=-Math.PI/2; __T.step(3,1/60);
  return JSON.stringify({wall,open});
}catch(e){return 'ERR '+e.message}});
console.log('WALL',out);
await pg.screenshot({path:'/downloads/camocc_wall.png'});
await b.close();srv.close();

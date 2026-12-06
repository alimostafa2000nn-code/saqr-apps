import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT=process.env.ROOT||'www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(8776);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:1200,height:540});
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,200)));
await pg.goto('http://localhost:8776/',{waitUntil:'domcontentloaded',timeout:120000});
await sleep(7000);
for(const id of ['map_classic_falcon','exp_1260']){
  await pg.evaluate(async(id)=>{await __T.loadMap(id);__T.setBots(14,2);},id);
  await sleep(300);
  const r=await pg.evaluate(()=>{
    const run=(n)=>{const t0=performance.now();__T.step(n,1/60);return (performance.now()-t0)/n};
    __T.step(40,1/60);
    const full=Math.min(run(100),run(100));
    const saved=__DBG.worldMeshes.splice(0);
    const noWorld=Math.min(run(100),run(100));
    __DBG.worldMeshes.push(...saved);
    return {meshes:saved.length,boxes:__DBG.boxes.length,full:+full.toFixed(2),noWorld:+noWorld.toFixed(2),rayCost:+(full-noWorld).toFixed(2)};
  });
  console.log('PERF',id,JSON.stringify(r));
  if(id==='map_classic_falcon'){
    const w=await pg.evaluate(()=>{
      const P=__T.P;
      const bx=__DBG.boxes.filter(b=>(b.h||0)>3.5&&(b.w||0)*(b.d||0)>20).sort((a,b)=>(b.w*b.d)-(a.w*a.d))[0];
      P.x=bx.x+bx.w/2+0.9;P.z=bx.z;P.y=0;P.pitch=0;P.yaw=-Math.PI/2;
      __T.step(3,1/60);
      const wall={box:{x:bx.x,z:bx.z,w:bx.w,d:bx.d,h:bx.h,k:bx.k},cam:__CAM(),pitch:0};
      P.x=0;P.z=0;P.pitch=0;P.yaw=0;   // spot مفتوح
      P.x=bx.x+bx.w/2+40;P.z=bx.z+40;  // 40m بعيد عن المبنى
      __T.step(3,1/60);
      const open={cam:__CAM()};
      P.x=bx.x+bx.w/2+0.9;P.z=bx.z;P.pitch=0;P.yaw=-Math.PI/2;__T.step(2,1/60);
      return {wall,open};
    });
    console.log('WALL',JSON.stringify(w));
    await pg.screenshot({path:'/downloads/camocc_wall.png'});
    await pg.evaluate(()=>{const P=__T.P;P.yaw=Math.PI/2;P.pitch=0.2;__T.step(3,1/60)});
    await pg.screenshot({path:'/downloads/camocc_wall_out.png'});
    console.log('shots done');
  }
}
await b.close();srv.close();

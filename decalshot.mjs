import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT='www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(8803);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const pg=await b.newPage();await pg.setViewport({width:760,height:400});
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,300)));
pg.on('crash',()=>console.log('PAGE CRASH'));
await pg.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1','{"done":true,"step":9}');localStorage.setItem('maydan_tutorial_v1','{"done":true}');localStorage.setItem('maydan_gfx','low');localStorage.setItem('maydan_view','fps');}catch(e){}});
await pg.goto('http://localhost:8803/',{waitUntil:'domcontentloaded',timeout:120000});
await sleep(8000);
console.log('A', await pg.evaluate(async()=>{await __T.loadMap('map_classic_falcon');__T.setBots(0,2);__T.giveAmmo('5.56',900);await __T.setWeapon('m416');return 'ok';}));
await sleep(300);
console.log('B', await pg.evaluate(()=>{const P=__T.P;P.x=-345.69;P.z=-338.6;P.y=0;P.yaw=Math.PI;P.pitch=0.0;__T.step(10,1/60);return JSON.stringify({pos:[+P.x.toFixed(1),+P.z.toFixed(1)]});}));
await sleep(200);
for(let i=0;i<14;i++){
  const r=await pg.evaluate(k=>{const P=__T.P;const a=(Math.sin(k*12.9898)*43758.5453)%1,b=(Math.sin(k*78.233)*12345.678)%1;
    P.yaw=Math.PI+(a-0.5)*0.16;P.pitch=0.02+(b-0.5)*0.13;__T.step(1,1/60);__T.shoot();
    return JSON.stringify({c:__DECALS.count().hard,k:__DECALS.stats.lastKind,s:__DECALS.stats.lastSize});},i);
  process.stdout.write('S'+i+r+' ');
  await sleep(115);
}
console.log('');
await pg.evaluate(()=>{const cv=document.querySelector('canvas');for(const ch of document.body.children){if(ch!==cv)ch.style.display='none';}__T.step(3,1/60);});
await sleep(250);
await pg.screenshot({path:'/downloads/decals_wall.png'});
console.log('SHOT1 ok');
console.log('CAP', await pg.evaluate(()=>{
  __DECALS.clear();
  const P=__T.P, x0=P.x-1.5, z0=P.z;
  for(let i=0;i<160;i++)__DECALS.impact({x:x0+i*0.001,y:1.5,z:z0},{x:0,y:0,z:1},'concrete');
  const before=__DECALS.slot('hard',0), c1=__DECALS.count();
  __DECALS.impact({x:x0+9,y:1.5,z:z0},{x:0,y:0,z:1},'concrete');
  return JSON.stringify({cap:c1,after:__DECALS.count(),slot0_before:before,slot0_after:__DECALS.slot('hard',0),draws:__DECALS.drawCalls()});
}));
console.log('MAP', await pg.evaluate(async()=>{const before=__DECALS.count();await __T.loadMap('map_classic_falcon');return JSON.stringify({before,after:__DECALS.count()});}));
await sleep(200);
await b.close();srv.close();

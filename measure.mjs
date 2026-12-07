import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT='www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(8805);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const pg=await b.newPage();await pg.setViewport({width:760,height:400});
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,300)));
await pg.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1','{"done":true,"step":9}');localStorage.setItem('maydan_tutorial_v1','{"done":true}');localStorage.setItem('maydan_gfx','low');localStorage.setItem('maydan_view','fps');}catch(e){}});
await pg.goto('http://localhost:8805/',{waitUntil:'domcontentloaded',timeout:120000});
await sleep(8000);
console.log('A', await pg.evaluate(async()=>{await __T.loadMap('map_classic_falcon');__T.setBots(0,2);await __T.setWeapon('m416');__T.step(4,1/60);return 'ok';}));
await sleep(200);
const m=await pg.evaluate(()=>{
  const THREE=window.__THREE||null;
  const model=__T.W.model; if(!model) return 'no model';
  model.updateWorldMatrix(true,true);
  // 1) bbox in the model's own space
  let mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];
  model.traverse(o=>{if(o.isMesh&&o.geometry){o.geometry.computeBoundingBox();const bb=o.geometry.boundingBox;
    for(const c of [[bb.min.x,bb.min.y,bb.min.z],[bb.max.x,bb.max.y,bb.max.z]]){
      for(let i=0;i<3;i++){mn[i]=Math.min(mn[i],c[i]);mx[i]=Math.max(mx[i],c[i]);}}}});
  const size=[mx[0]-mn[0],mx[1]-mn[1],mx[2]-mn[2]];
  // 2) where does the model's -Z axis point in world, vs camera forward
  const q=model.getWorldQuaternion(new (model.quaternion.constructor)());
  const rot=(v)=>{const x=v[0],y=v[1],z=v[2];const qx=q.x,qy=q.y,qz=q.z,qw=q.w;
    const ix=qw*x+qy*z-qz*y, iy=qw*y+qz*x-qx*z, iz=qw*z+qx*y-qy*x, iw=-qx*x-qy*y-qz*z;
    return [ix*qw+iw*-qx+iy*-qz-iz*-qy, iy*qw+iw*-qy+iz*-qx-ix*-qz, iz*qw+iw*-qz+ix*-qy-iy*-qx];};
  const boreWorld=rot([0,0,-1]);
  const camF=__T.camera?__T.camera.getWorldDirection(new (model.quaternion.constructor)()):null;
  return JSON.stringify({localSize:size.map(v=>+v.toFixed(4)),
    longest: size[0]>=size[1]&&size[0]>=size[2]?'X':(size[1]>=size[2]?'Y':'Z'),
    boreWorld:boreWorld.map(v=>+v.toFixed(3)),
    modelScale:+model.scale.x.toFixed(3)});
});
console.log('MEASURE',m);
await b.close();srv.close();

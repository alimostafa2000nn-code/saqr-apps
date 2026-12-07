import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT='www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(8807);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const pg=await b.newPage();await pg.setViewport({width:760,height:400});
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,200)));
await pg.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1','{"done":true,"step":9}');localStorage.setItem('maydan_tutorial_v1','{"done":true}');localStorage.setItem('maydan_gfx','low');localStorage.setItem('maydan_view','fps');}catch(e){}});
await pg.goto('http://localhost:8807/',{waitUntil:'domcontentloaded',timeout:120000});
await sleep(8000);
console.log('A', await pg.evaluate(async()=>{await __T.loadMap('map_classic_falcon');__T.setBots(0,2);await __T.setWeapon('m416');__T.step(4,1/60);return 'ok';}));
await sleep(200);
const m=await pg.evaluate(()=>{
  const W=__T.W, model=W.model; model.updateWorldMatrix(true,true);
  let cam=null; let root=model; while(root.parent)root=root.parent; root.traverse(o=>{if(o.isCamera)cam=o});
  if(!cam&&W.camera)cam=W.camera; if(!cam&&W.cam)cam=W.cam;
  const V=model.position.constructor;
  const res={rootType:root.type};
  if(cam){cam.updateWorldMatrix(true,false);
    const f=cam.getWorldDirection(new V());
    res.camF=[+f.x.toFixed(3),+f.y.toFixed(3),+f.z.toFixed(3)];
    res.camPos=[+cam.getWorldPosition(new V()).x.toFixed(2),+cam.getWorldPosition(new V()).y.toFixed(2),+cam.getWorldPosition(new V()).z.toFixed(2)];
    res.fov=cam.fov;
    // manifest sight points in model space
    const rear=new V(0,0.09,0.055).applyMatrix4(model.matrixWorld);
    const front=new V(0,0.09,-0.435).applyMatrix4(model.matrixWorld);
    const axis=front.clone().sub(rear).normalize();
    res.axisW=[+axis.x.toFixed(3),+axis.y.toFixed(3),+axis.z.toFixed(3)];
    res.angleToCam=+(Math.acos(Math.max(-1,Math.min(1,axis.dot(f))))*180/Math.PI).toFixed(1);
    const pr=p=>{const q=p.clone().project(cam);return [+q.x.toFixed(3),+q.y.toFixed(3)]};
    res.rearNDC=pr(rear); res.frontNDC=pr(front);
    res.rearDist=+rear.distanceTo(cam.getWorldPosition(new V())).toFixed(3);
    res.frontDist=+front.distanceTo(cam.getWorldPosition(new V())).toFixed(3);
  }
  return JSON.stringify(res);
});
console.log('M',m);
await b.close();srv.close();

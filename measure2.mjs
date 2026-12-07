import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT='www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(8806);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const pg=await b.newPage();await pg.setViewport({width:760,height:400});
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,200)));
await pg.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1','{"done":true,"step":9}');localStorage.setItem('maydan_tutorial_v1','{"done":true}');localStorage.setItem('maydan_gfx','low');localStorage.setItem('maydan_view','fps');}catch(e){}});
await pg.goto('http://localhost:8806/',{waitUntil:'domcontentloaded',timeout:120000});
await sleep(8000);
console.log('A', await pg.evaluate(async()=>{await __T.loadMap('map_classic_falcon');__T.setBots(0,2);await __T.setWeapon('m416');__T.step(4,1/60);return 'ok';}));
await sleep(200);
const m=await pg.evaluate(()=>{
  const model=__T.W.model; model.updateWorldMatrix(true,true);
  const out=[];
  model.traverse(o=>{
    if(!o.isMesh||!o.geometry) return;
    o.geometry.computeBoundingBox();
    const bb=o.geometry.boundingBox;
    const s=[bb.max.x-bb.min.x,bb.max.y-bb.min.y,bb.max.z-bb.min.z];
    o.updateWorldMatrix(true,false);
    const wq=o.getWorldQuaternion(o.quaternion.clone());
    // world direction of this mesh's local axes
    const V=o.position.constructor;
    const ax=new V(1,0,0).applyQuaternion(wq), ay=new V(0,1,0).applyQuaternion(wq), az=new V(0,0,1).applyQuaternion(wq);
    const r=v=>[+v.x.toFixed(3),+v.y.toFixed(3),+v.z.toFixed(3)];
    out.push({name:o.name||'(mesh)', verts:o.geometry.attributes.position.count,
      localSize:s.map(v=>+v.toFixed(4)), longest:s[0]>=s[1]&&s[0]>=s[2]?'X':(s[1]>=s[2]?'Y':'Z'),
      xW:r(ax),yW:r(ay),zW:r(az)});
  });
  out.sort((a,b)=>b.verts-a.verts);
  const camF=__T.camera?(()=>{const d=__T.camera.getWorldDirection(new (__T.W.model.position.constructor)());return [+d.x.toFixed(3),+d.y.toFixed(3),+d.z.toFixed(3)]})():null;
  return JSON.stringify({camForward:camF, meshes:out.slice(0,5)});
});
console.log('M',m);
await b.close();srv.close();

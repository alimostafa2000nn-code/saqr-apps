import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT=process.env.ROOT||'www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(8774);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:1200,height:540});
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,200)));
await pg.goto('http://localhost:8774/',{waitUntil:'domcontentloaded',timeout:120000});
await sleep(7000);
for(const id of ['map_classic_falcon','exp_1260']){
  await pg.evaluate(async(id)=>{await __T.loadMap(id);__T.setBots(14,2);},id);
  await sleep(800);
  const v=await pg.evaluate(()=>{
    const P=__T.P; const res={rays:0,meshHit:0,occHit:0,misses:0,both:0,sumDelta:0,maxDelta:0,occEarly:0};
    for(let i=0;i<500;i++){
      const a=Math.random()*6.2832, r=2+Math.random()*5;
      const y0=P.y-0.15;
      const x1=P.x+Math.cos(a)*r, z1=P.z+Math.sin(a)*r, y1=y0+(Math.random()*2-0.9)*r*0.4;
      const occ=__CAMOCC(P.x,y0,P.z,x1,y1,z1), mesh=__MESHRAY(P.x,y0,P.z,x1,y1,z1);
      res.rays++; if(mesh>=0)res.meshHit++; if(occ>=0)res.occHit++;
      if(mesh>=0&&occ<0)res.misses++;
      if(mesh>=0&&occ>=0){res.both++;const d=Math.abs(occ-mesh);res.sumDelta+=d;if(d>res.maxDelta)res.maxDelta=d;if(occ<mesh-0.3)res.occEarly++;}
    }
    res.avgDelta=+(res.sumDelta/Math.max(1,res.both)).toFixed(2);res.maxDelta=+res.maxDelta.toFixed(2);
    delete res.sumDelta;
    const run=(n)=>{const t0=performance.now();__T.step(n,1/60);return (performance.now()-t0)/n};
    __T.step(40,1/60);
    const full=Math.min(run(200),run(200));
    const saved=__DBG.worldMeshes.splice(0);
    const noWorld=Math.min(run(200),run(200));
    __DBG.worldMeshes.push(...saved);
    res.full=+full.toFixed(2);res.noWorld=+noWorld.toFixed(2);res.rayCost=+(full-noWorld).toFixed(2);
    return res;
  });
  console.log(id,JSON.stringify(v));
}
await b.close();srv.close();

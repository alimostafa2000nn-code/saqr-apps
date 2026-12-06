import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT=process.env.ROOT||'www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(8773);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const ids=(process.env.MAPS||'exp_1260').split(',');
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();
await pg.setViewport({width:1200,height:540});
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,200)));
await pg.goto('http://localhost:8773/',{waitUntil:'domcontentloaded',timeout:120000});
await sleep(7000);
const out=[];
for(const id of ids){
  const t0=Date.now();
  const info=await pg.evaluate(async(id)=>{
    await __T.loadMap(id); __T.setBots(14,2);
    let tris=0; for(const m of __DBG.worldMeshes){const g=m.geometry;if(g&&g.index)tris+=g.index.count/3;else if(g&&g.attributes&&g.attributes.position)tris+=g.attributes.position.count/3}
    return {id,meshes:__DBG.worldMeshes.length,boxes:__DBG.boxes.length,tris:Math.round(tris),botState:__T.botsState().length};
  },id);
  await sleep(1200);
  const r=await pg.evaluate(()=>{
    const run=(n)=>{const t0=performance.now();__T.step(n,1/60);return (performance.now()-t0)/n};
    __T.step(40,1/60);
    const full=Math.min(run(200),run(200));
    const saved=__DBG.worldMeshes.splice(0);
    const noWorld=Math.min(run(200),run(200));
    __DBG.worldMeshes.push(...saved);
    return {full:+full.toFixed(2),noWorld:+noWorld.toFixed(2),rayCost:+(full-noWorld).toFixed(2)};
  });
  out.push({...info,...r,loadMs:Date.now()-t0});
  console.log(JSON.stringify(out[out.length-1]));
}
console.log('SUMMARY',JSON.stringify(out));
await b.close();srv.close();

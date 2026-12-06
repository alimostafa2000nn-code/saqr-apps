import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT=process.env.ROOT||'www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(8775);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:1200,height:540});
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,200)));
await pg.goto('http://localhost:8775/',{waitUntil:'domcontentloaded',timeout:120000});
await sleep(7000);
for(const id of ['map_classic_falcon','exp_1260']){
  await pg.evaluate(async(id)=>{await __T.loadMap(id);__T.setBots(14,2);},id);
  await sleep(800);
  const v=await pg.evaluate(()=>{
    const P=__T.P, out={};
    const spots=[['spawn',P.x,P.z],['center',0,0],['town',120,0],['farm',-200,-300]];
    for(const [nm,px,pz] of spots){
      P.x=px;P.z=pz;P.y=0;
      const r={n:0,mesh:0,occ:0,miss:0,missKinds:{},delta:0,both:0,early:0,late:0};
      for(let i=0;i<250;i++){
        const yaw=Math.random()*6.2832, pitch=(Math.random()*2.8)-1.4;
        const feet=P.y-1.7, headY=feet+1.55, dist=3.4;
        const cx=P.x+Math.sin(yaw)*dist*Math.cos(pitch);
        const cz=P.z+Math.cos(yaw)*dist*Math.cos(pitch);
        const cy=headY+0.28-Math.sin(pitch)*dist;
        const occ=__CAMOCC(P.x,headY,P.z,cx,cy,cz);
        const m=__MESHRAY(P.x,headY,P.z,cx,cy,cz);
        r.n++; if(m.d>=0)r.mesh++; if(occ>=0)r.occ++;
        if(m.d>=0&&occ<0){r.miss++;r.missKinds[m.k||'(none)']=(r.missKinds[m.k||'(none)']||0)+1;}
        if(m.d>=0&&occ>=0){r.both++;r.delta+=Math.abs(occ-m.d);if(occ>m.d+0.05)r.late++;if(occ<m.d-0.3)r.early++;}
      }
      r.delta=+(r.delta/Math.max(1,r.both)).toFixed(2);
      out[nm]=r;
    }
    return out;
  });
  console.log(id,JSON.stringify(v));
}
await b.close();srv.close();

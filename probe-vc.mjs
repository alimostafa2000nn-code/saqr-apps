import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8914, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const log=m=>process.stdout.write('['+new Date().toISOString().slice(11,19)+'] '+m+'\n');
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:200000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=915,412']});
try{
  const p=await b.newPage(); await p.setViewport({width:915,height:412,hasTouch:true,isMobile:true});
  const errs=[]; p.on('pageerror',e=>errs.push(String(e.message).slice(0,100)));
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForFunction('window.__START_MATCH',{timeout:60000,polling:300}); log('ready');
  for(const v of [3,4]){
    const t0=Date.now();
    await p.evaluate(async(v)=>{ await window.__START_MATCH('map_classic_falcon',{variant:v,bots:0}); },v);
    log('started v'+v+' in '+(Date.now()-t0)+'ms');
    await sleep(5000);
    const r=await p.evaluate(async()=>{
      const P=window.__PLAYER.P;
      const dx=0-P.x, dz=0-P.z, L=Math.hypot(dx,dz)||1;
      const yawC=Math.atan2(-dx/L,-dz/L);
      let d=Math.abs(((P.yaw-yawC+Math.PI*3)%(Math.PI*2))-Math.PI);
      const f0=window.__FRAMES||0; const t0=performance.now();
      await new Promise(r=>setTimeout(r,3000));
      const f1=window.__FRAMES||0; const t1=performance.now();
      return {x:+P.x.toFixed(1),z:+P.z.toFixed(1),yaw:+(P.yaw*180/Math.PI).toFixed(1),
              yawToCenter:+(yawC*180/Math.PI).toFixed(1), diffDeg:+(d*180/Math.PI).toFixed(1),
              fps:+(((f1-f0)/((t1-t0)/1000))).toFixed(1), bots:(window.__BOTS?window.__BOTS().length:-1)};
    });
    log('v'+v+' '+JSON.stringify(r));
  }
  log('errors '+errs.length+' '+JSON.stringify(errs.slice(0,3)));
}catch(e){ log('FATAL '+String(e).slice(0,200)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

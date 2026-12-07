import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8916, root=path.resolve('www');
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
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForFunction('window.__START_MATCH',{timeout:60000,polling:300});
  log('ready');
  for(const v of [3,4]){
    await p.evaluate(async(v)=>{ try{window.__GFXSET&&window.__GFXSET('low')}catch(e){} await window.__START_MATCH('map_classic_falcon',{variant:v,bots:0}); },v);
    await sleep(4000);
    const bud=await p.evaluate(async()=>{
      const P=window.__PLAYER.P; let best={calls:0,tris:0};
      for(const y of [0,Math.PI/2,Math.PI,-Math.PI/2]){
        P.yaw=y; await new Promise(r=>setTimeout(r,900));
        const c=window.__CALLS?window.__CALLS():null;
        if(c&&c.tris>best.tris) best={calls:c.calls,tris:c.tris};
      }
      return best;
    });
    log('v'+v+' worst '+JSON.stringify(bud));
    if(v===3){
      await p.evaluate(()=>{ try{window.__PERF.setScale(0.5)}catch(e){} const P=window.__PLAYER.P; P.yaw=Math.PI; });
      await sleep(1500);
      try{ fs.writeFileSync('/downloads/hud-valley-68c3c7e.jpg',Buffer.from(await p.screenshot({type:'jpeg',quality:72,encoding:'base64'}),'base64')); log('shot ok'); }
      catch(e){ log('shot fail '+String(e).slice(0,80)); }
    }
  }
}catch(e){ log('FATAL '+String(e).slice(0,160)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8918, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const log=m=>process.stdout.write(m+'\n');
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:200000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=640,288']});
try{
  const p=await b.newPage(); await p.setViewport({width:640,height:288,hasTouch:true,isMobile:true});
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForFunction('window.__START_MATCH',{timeout:60000,polling:300});
  for(const m of ['map_coast','map_arena_yard','map_training_ground']){
    await p.evaluate(async(m)=>{ try{window.__GFXSET&&window.__GFXSET('low')}catch(e){} await window.__START_MATCH(m,{bots:0}); },m);
    await sleep(2500);
    log(m+' '+JSON.stringify(await p.evaluate(()=>window.__MAPINFO?window.__MAPINFO():'nohook')));
  }
}catch(e){ log('FATAL '+String(e).slice(0,140)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

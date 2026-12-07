import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8886, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:240000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=412,915']});
const errs=[];
try{
  const p=await b.newPage(); await p.setViewport({width:412,height:915});
  p.on('pageerror',e=>errs.push(String(e.message).slice(0,140)));
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:90000});
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  await p.evaluate(async()=>{ await window.__START_MATCH('map_classic_falcon',{mode:'classic',bots:0,level:1,teams:1,timeMinutes:15}); });
  await sleep(6000);
  const r=await p.evaluate(async()=>{
    const L=window.__LIGHT, P=window.__PERF, S=window.__SETTINGS;
    const q=()=>L.stats().quality;
    const out={base:q(), gfxSet:S.getSettings().gfxSet};
    // (أ) تلقائي من غير اختيار يدوي: لازم ينزل low عند stage 2
    P.quality('mid'); out.autoBefore=q();
    P.stepDown(); P.stepDown();
    out.autoAfter=q();
    // (ب) اللاعب يختار «عالية» بنفسه
    S.setSetting('gfx','high');
    await new Promise(r=>setTimeout(r,300));
    out.manualAfterPick=q(); out.gfxSetNow=S.getSettings().gfxSet;
    // (ج) التكيّف يحاول ينزّل تاني
    P.stepDown(); P.stepDown(); P.stepDown();
    out.manualAfterStep=q(); out.stage=P.state().stage; out.scale=+P.state().scale.toFixed(2);
    return out;
  });
  console.log(JSON.stringify({r, errors:errs.slice(0,3), errCount:errs.length}));
}catch(e){ console.log('FATAL',String(e).slice(0,160)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

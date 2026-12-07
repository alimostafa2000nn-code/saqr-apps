import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8868, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:240000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=412,915']});
const out={};
try{
  const p=await b.newPage(); await p.setViewport({width:412,height:915,deviceScaleFactor:1});
  const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,120)));
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:90000});
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  await p.evaluate(async()=>await Promise.race([window.__START_MATCH('map_classic_falcon',{mode:'classic',bots:15,botSide:'both',squadSize:4}),new Promise(r=>setTimeout(r,60000))]));
  await sleep(2500);
  await p.evaluate(()=>{try{window.__PAUSED=true}catch(e){}});
  await p.screenshot({path:'/downloads/hud-live-412x915.png'});
  out.hud=await p.evaluate(()=>{
    const g=id=>{const e=document.getElementById(id);if(!e)return null;const r=e.getBoundingClientRect();return {rect:[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)],txt:(e.textContent||'').trim().slice(0,26)}};
    return {modehud:g('modehud'),eco:g('eco-chip'),sq:g('sq-rows'),hp:g('hp-bar')||g('hp'),ammo:g('ammo'),rows:Array.from((document.getElementById('sq-rows')||{children:[]}).children).map(c=>(c.textContent||'').trim().slice(0,16)),stage:window.__PERF.state().stage};
  });
  out.errs=errs.slice(0,2);
}catch(e){ out.fatal=String(e).slice(0,200); }
finally{ console.log(JSON.stringify(out)); try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

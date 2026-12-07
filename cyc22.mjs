import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8875, root=process.env.DIR||path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/')u='/index.html';const f=path.join(root,u);fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end('x');return;}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})});
await new Promise(r=>srv.listen(PORT,r));
const T0=Date.now(); const log=(...a)=>console.log('['+((Date.now()-T0)/1000).toFixed(1)+'s]',...a);
let b;
try{
b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:90000,args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=640,420']});
const p=await b.newPage(); await p.setViewport({width:640,height:420});
await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true}));}catch(e){}});
await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:60000});
await p.waitForFunction('window.__MODES',{timeout:60000,polling:300});
// ١: flow(true) لازم يفتح اللوبي الأول ومش يفتح بانل الأوضاع
log('flow-open', JSON.stringify(await p.evaluate(()=>{
  window.__MODES.flow(true);
  const l3=document.getElementById('modes-lobby3d');
  const fl=document.getElementById('modes-flow');
  return {lobby: !!(l3 && l3.style.display!=='none'), flowPanel: !!(fl && fl.style.display!=='none')};
})));
await new Promise(r=>setTimeout(r,1200));
// ٢: زر «اختيار الوضع» يفتح بانل الأوضاع ويقفل اللوبي
log('go', JSON.stringify(await p.evaluate(()=>{
  const all=[...document.querySelectorAll('#modes-lobby3d div')];
  const el=all.find(e=>e.textContent.trim()==='اختيار الوضع');
  if(!el) return 'no-btn';
  el.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));
  const l3=document.getElementById('modes-lobby3d');
  const fl=document.getElementById('modes-flow');
  return {lobby: !!(l3 && l3.style.display!=='none'), flowPanel: !!(fl && fl.style.display!=='none'), step: window.__MODES.flowState().step};
})));
}catch(e){log('FAIL',String(e).slice(0,140));}
finally{try{await b.close()}catch(e){} srv.close(); await new Promise(r=>setTimeout(r,300)); process.exit(0);}

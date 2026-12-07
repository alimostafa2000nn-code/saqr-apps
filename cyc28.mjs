import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8903, root=process.env.DIR||path.resolve('www');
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
const click=(t)=>p.evaluate((txt)=>{const all=[...document.querySelectorAll('div')];const el=all.find(e=>e.textContent.trim()===txt);if(!el)return 'no';el.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));return 'ok';},t);
await p.evaluate(()=>{window.__MODES.flow(true);});
await new Promise(r=>setTimeout(r,600));
await click('اختيار الوضع'); await new Promise(r=>setTimeout(r,300));
await click('التالي: اختيار الوضع'); await new Promise(r=>setTimeout(r,250));
await click('التالي: البدء'); await new Promise(r=>setTimeout(r,400));
log('rows', JSON.stringify(await p.evaluate(()=>{
  const box=document.getElementById('modes-flow');
  const inputs=[...box.querySelectorAll('input')].map(i=>i.value);
  const shapes=[...box.querySelectorAll('div')].map(d=>d.textContent.trim()).filter(t=>t.startsWith('الشكل'));
  return {inputs, shapes};
})));
log('edit', JSON.stringify(await p.evaluate(()=>{
  const box=document.getElementById('modes-flow');
  const inp=box.querySelector('input');
  inp.value='زياد'; inp.dispatchEvent(new Event('change'));
  const btn=[...box.querySelectorAll('div')].find(d=>d.children.length===0 && d.textContent.trim().startsWith('الشكل'));
  btn.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));
  return {look: window.__MODES.botLook(3).map(x=>({n:x.name,v:x.variant}))};
})));
}catch(e){log('FAIL',String(e).slice(0,140));}
finally{try{await b.close()}catch(e){} srv.close(); await new Promise(r=>setTimeout(r,300)); process.exit(0);}

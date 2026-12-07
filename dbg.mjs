import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8981, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:120000,args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=600,820']});
try{
  const p=await b.newPage(); await p.setViewport({width:500,height:700});
  p.on('pageerror',e=>console.log('PAGEERR',String(e).slice(0,200)));
  p.on('console',m=>{const t=m.text(); if(t.indexOf('error')>=0||t.indexOf('ERR')>=0) console.log('CONS',t.slice(0,160));});
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:40000});
  for(let i=0;i<6;i++){ await sleep(5000); const s=await p.evaluate(()=>({sm:typeof window.__START_MATCH,err:(window.__ERRORS||[]).slice(0,3),boot:typeof window.__BOOT})); console.log(i,JSON.stringify(s).slice(0,300)); if(s.sm==='function')break; }
}catch(e){ console.log('FATAL',String(e).slice(0,160)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

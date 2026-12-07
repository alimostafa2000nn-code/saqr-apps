import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8993, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:90000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=915,412']});
try{
  const p=await b.newPage(); await p.setViewport({width:915,height:412,hasTouch:true,isMobile:true});
  p.on('pageerror',e=>console.log('PAGEERR:',String(e).slice(0,300)));
  p.on('console',m=>{const t=m.text(); if(/error|fail|lost|Uncaught/i.test(t)) console.log('CONS:',t.slice(0,240));});
  p.on('requestfailed',r=>console.log('REQFAIL:',r.url(),r.failure()&&r.failure().errorText));
p.on('response',r=>{ if(r.status()===404) console.log('404:',r.url()); });
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:50000});
  await p.waitForFunction('window.__START_MATCH',{timeout:60000,polling:300}); console.log('READY');
  await p.evaluate(async()=>{try{window.__GFXSET&&window.__GFXSET('low')}catch(e){} await window.__START_MATCH('map_classic_falcon',{});});
  await sleep(5000);
  const s=await p.evaluate(()=>({errs:(window.__ERRORS||[]).slice(0,5), map:window.__MAPINFO&&window.__MAPINFO(), lost:(function(){try{return window.__REN&&window.__REN.getContext().isContextLost()}catch(e){return 'n/a'}})()}));
  console.log('STATE:',JSON.stringify(s).slice(0,600));
}catch(e){ console.log('FATAL',String(e).slice(0,200)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

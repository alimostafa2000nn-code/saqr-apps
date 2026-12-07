import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=9003, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const bad=[];
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:60000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=915,412']});
try{
  const p=await b.newPage(); await p.setViewport({width:915,height:412,hasTouch:true,isMobile:true});
  p.on('response',r=>{ if(r.status()>=400) bad.push(r.status()+' '+r.url()); });
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:40000});
  await p.waitForFunction('window.__START_MATCH',{timeout:40000,polling:300});
  await sleep(3000);
  const a=await p.evaluate(()=>({ok:1+1, hasWS:!!window.__WS, hasREN:!!window.__REN, errs:(window.__ERRORS||[]).slice(0,3)}));
  console.log('BOOT', JSON.stringify(a));
  await p.evaluate(async()=>{await window.__START_MATCH('map_classic_falcon',{});});
  await sleep(3500);
  const c=await p.evaluate(()=>({ws:!!window.__WS, can:[window.__REN.domElement.width,window.__REN.domElement.height], p:window.__PLAYER&&window.__PLAYER.P?[+window.__PLAYER.P.x.toFixed(2),+window.__PLAYER.P.z.toFixed(2)]:null, errs:(window.__ERRORS||[]).slice(0,3)}));
  console.log('MATCH', JSON.stringify(c));
}catch(e){ console.log('FATAL',String(e).slice(0,140)); }
finally{ console.log('HTTPBAD', JSON.stringify(bad.slice(0,8))); try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

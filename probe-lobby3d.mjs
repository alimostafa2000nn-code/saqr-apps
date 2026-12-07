import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8871, root=path.resolve('www');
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
  await sleep(2500);
  await p.evaluate(()=>{const c=Array.from(document.querySelectorAll('div,button')).filter(d=>d.textContent.trim()==='العب'&&d.children.length<3); if(c.length) c[c.length-1].dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));});
  await sleep(12000);
  out.layers=await p.evaluate(()=>{
    const z=[]; document.querySelectorAll('body *').forEach(e=>{const s=getComputedStyle(e);const zi=parseInt(s.zIndex||'0',10);if(zi>90000&&s.display!=='none'){z.push({id:e.id||'',zi,bg:s.backgroundColor,disp:s.display,hasCanvas:!!e.querySelector('canvas'),kids:e.children.length});}});
    return z.slice(0,8);
  });
  await p.screenshot({path:'/downloads/lobby3d-panel-412x915.png'});
  out.hidden=await p.evaluate(()=>{let n=0;document.querySelectorAll('body > div').forEach(e=>{const s=getComputedStyle(e);if(parseInt(s.zIndex||'0',10)>=99999&&s.display!=='none'){e.style.display='none';n++;}});return n;});
  await sleep(1500);
  await p.screenshot({path:'/downloads/lobby3d-nopanel-412x915.png'});
  out.errs=errs.slice(0,2);
}catch(e){ out.fatal=String(e).slice(0,160); }
finally{ console.log(JSON.stringify(out)); try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

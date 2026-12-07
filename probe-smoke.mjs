import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8901, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:240000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=412,915']});
const errs=[], warns=[], logs=[];
try{
  const p=await b.newPage(); await p.setViewport({width:412,height:915,hasTouch:true,isMobile:true});
  p.on('pageerror',e=>errs.push('PAGEERROR '+String(e.message).slice(0,160)));
  p.on('console',m=>{const t=m.type(); if(t==='error')errs.push('CONSOLE '+m.text().slice(0,160)); else if(t==='warning')warns.push(m.text().slice(0,80)); else logs.push(m.text().slice(0,80));});
  p.on('requestfailed',r=>errs.push('REQFAIL '+r.url().slice(-40)+' '+String(r.failure()&&r.failure().errorText)));
  const t0=Date.now();
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:90000});
  const marks=[500,2000,5000];
  const shots=[];
  for(const m of marks){
    const wait=m-(Date.now()-t0); if(wait>0) await sleep(wait);
    const st=await p.evaluate(()=>{
      const cv=document.querySelector('canvas'); const body=document.body;
      const vis=[...body.children].filter(e=>{const c=getComputedStyle(e); const r=e.getBoundingClientRect(); return c.display!=='none'&&c.visibility!=='hidden'&&+c.opacity>0&&r.width>4&&r.height>4;}).map(e=>({id:e.id||null,tag:e.tagName.toLowerCase(),txt:(e.textContent||'').trim().replace(/\s+/g,' ').slice(0,40),z:getComputedStyle(e).zIndex}));
      return {bodyChildren:body.children.length, visible:vis.slice(0,8), canvas:cv?{w:cv.width,h:cv.height}:null, bg:getComputedStyle(body).backgroundColor, textLen:(body.innerText||'').trim().length};
    });
    const f=`/tmp/smoke-${m}.png`;
    fs.writeFileSync(f,Buffer.from(await p.screenshot({encoding:'base64'}),'base64'));
    shots.push({at:m,...st});
  }
  console.log(JSON.stringify({shots,errs:errs.slice(0,8),errCount:errs.length,warnCount:warns.length,warns:warns.slice(0,4),logCount:logs.length},null,1));
}catch(e){ console.log('FATAL',String(e).slice(0,200)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

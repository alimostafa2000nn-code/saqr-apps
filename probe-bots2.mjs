import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8903, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:240000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=412,915'].filter(Boolean)});
const errs=[];
try{
  const p=await b.newPage(); await p.setViewport({width:412,height:915,hasTouch:true,isMobile:true});
  p.on('pageerror',e=>errs.push(String(e.message).slice(0,120)));
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:90000});
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  await p.evaluate(async()=>{ await window.__START_MATCH('map_training_ground',{mode:'training',bots:6}); await new Promise(r=>setTimeout(r,2000)); });
  await sleep(4000);
  const snap=async()=>p.evaluate(()=>{ const b=(typeof window.__BOTS==='function')?window.__BOTS():[]; const P=window.__PLAYER&&window.__PLAYER.P; return {n:b.length, hp:P?P.hp:null, dead:P?P.dead:null, pos:b.slice(0,6).map(x=>[x.x,x.z])}; });
  const s1=await snap();
  await sleep(10000);
  const s2=await snap();
  const moved=s1.pos.map((a,i)=>{const c=s2.pos[i]; return c?+Math.hypot(a[0]-c[0],a[1]-c[1]).toFixed(2):null;});
  const out={botsAt4s:s1.n, botsAt14s:s2.n, hpStart:s1.hp, hpAfter10s:s2.hp, dead:s2.dead, movedMeters:moved};
  fs.writeFileSync('/tmp/bots.png',Buffer.from(await p.screenshot({encoding:'base64'}),'base64'));
  console.log(JSON.stringify({out,errCount:errs.length,errors:errs.slice(0,3)}));
  console.log(JSON.stringify({tps,fps,errors:errs.slice(0,2),errCount:errs.length}));
}catch(e){ console.log('FATAL',String(e).slice(0,200)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

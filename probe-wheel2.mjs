import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8847, W=412, H=915, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:180000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader',`--window-size=${W},${H}`]});
const p=await b.newPage(); await p.setViewport({width:W,height:H});
const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,140)));
try{
await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'load',timeout:60000});
await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
await p.evaluate(async()=>await Promise.race([window.__START_MATCH('map_classic_falcon',{bots:4}),new Promise(r=>setTimeout(r,90000))]));
await new Promise(r=>setTimeout(r,9000));
const opened=await p.evaluate(()=>{ try{ window.__LI.wheelOpen(true); return {ok:true, st:window.__LI.wheelState&&window.__LI.wheelState()}; }catch(e){ return {err:String(e).slice(0,160)}; } });
await new Promise(r=>setTimeout(r,400));
const meas=async()=>await p.evaluate(()=>{ const w=document.getElementById('li-wheel'); if(!w) return {err:'none'};
  const rb=w.getBoundingClientRect(); const hub=w.querySelector('.hub'); const hb=hub?hub.getBoundingClientRect():null;
  const sls=[...w.querySelectorAll('.sl')].map(e=>{const q=e.getBoundingClientRect();return {w:Math.round(q.width),h:Math.round(q.height),
    d:Math.round(Math.hypot(q.left+q.width/2-(rb.left+rb.width/2), q.top+q.height/2-(rb.top+rb.height/2)))};});
  return {big:w.classList.contains('big'), w:Math.round(rb.width), pct:+(rb.width/innerWidth*100).toFixed(1),
    hub:hb?Math.round(hb.width):null, slots:sls.length, slot0:sls[0], hubR:hb?Math.round(hb.width/2):null, inner:sls.length?sls[0].d-Math.round(sls[0].h/2):null}; });
const big=await meas();
await p.screenshot({path:'/downloads/wheel-big-412x915.png'});
await new Promise(r=>setTimeout(r,2400));
const small=await meas();
await p.screenshot({path:'/downloads/wheel-small-412x915.png'});
console.log(JSON.stringify({opened,big,small,errs:errs.slice(0,3)}));
}finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

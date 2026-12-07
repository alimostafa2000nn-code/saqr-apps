import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8855, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:120000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=740,360']});
const p=await b.newPage(); await p.setViewport({width:740,height:360});
const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,120)));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const MODE=`(()=>{ const el=document.getElementById('modehud'); if(!el) return {err:'no modehud'};
  const r=el.getBoundingClientRect(); const cs=getComputedStyle(el);
  let lvl=null; for(const e of document.querySelectorAll('*')){ if(e.children.length===0 && /مستوى/.test(e.textContent||'')){ const q=e.getBoundingClientRect();
    const x=Math.max(0,Math.min(r.right,q.right)-Math.max(r.left,q.left)); const y=Math.max(0,Math.min(r.bottom,q.bottom)-Math.max(r.top,q.top));
    lvl={txt:(e.textContent||'').slice(0,20), rect:[Math.round(q.left),Math.round(q.top),Math.round(q.width),Math.round(q.height)], area:Math.round(x*y)}; break; } }
  return {text:el.textContent.slice(0,70), rect:[Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height)],
    pos:cs.position, top:cs.top, left:cs.left, ws:cs.whiteSpace, lines:Math.round(r.height/(parseFloat(cs.fontSize)*1.35)),
    scrollW:el.scrollWidth, clientW:el.clientWidth, vw:innerWidth, vh:innerHeight, lvl, host:el.parentElement?el.parentElement.tagName+'#'+el.parentElement.id:''}; })()`;
const out={};
try{
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'load',timeout:60000});
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  await p.evaluate(async()=>await Promise.race([window.__START_MATCH('map_classic_falcon',{bots:4}),new Promise(r=>setTimeout(r,80000))]));
  await sleep(6000);
  out.a=await p.evaluate(MODE);
  try{ await p.screenshot({path:'/downloads/mh2-740x360.png', clip:{x:0,y:0,width:740,height:160}}); out.shot=true; }catch(e){ out.shotErr=String(e).slice(0,80); }
  out.b=await p.evaluate(MODE);
}catch(e){ out.err=String(e).slice(0,200); }
finally{ out.errs=errs.slice(0,3); console.log(JSON.stringify(out)); try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

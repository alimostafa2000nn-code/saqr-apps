import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8861, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:150000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=740,360']});
const p=await b.newPage(); await p.setViewport({width:740,height:360});
const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,120)));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const MODE=`(()=>{ const el=document.getElementById('modehud'); if(!el) return {err:'no modehud'};
  const r=el.getBoundingClientRect(); const cs=getComputedStyle(el);
  const rectOf=e=>{ if(!e) return null; const q=e.getBoundingClientRect(); return [Math.round(q.left),Math.round(q.top),Math.round(q.width),Math.round(q.height)]; };
  const ovl=(e)=>{ if(!e) return null; const q=e.getBoundingClientRect();
    const x=Math.max(0,Math.min(r.right,q.right)-Math.max(r.left,q.left)); const y=Math.max(0,Math.min(r.bottom,q.bottom)-Math.max(r.top,q.top)); return Math.round(x*y); };
  let lvl=null; for(const e of document.querySelectorAll('*')){ if(e.children.length===0 && /مستوى/.test(e.textContent||'')){ lvl={txt:(e.textContent||'').slice(0,16), rect:rectOf(e), area:ovl(e)}; break; } }
  const eco=document.getElementById('eco-chip');
  return { text:el.textContent.slice(0,60), rect:rectOf(el), pos:cs.position, top:cs.top, left:cs.left,
    transform:cs.transform, marginLeft:cs.marginLeft, ws:cs.whiteSpace, h:Math.round(r.height),
    scrollW:el.scrollWidth, clientW:el.clientWidth, vw:innerWidth, vh:innerHeight,
    host:el.parentElement?el.parentElement.tagName+'#'+el.parentElement.id:'', lvl, eco:{rect:rectOf(eco), area:ovl(eco)} }; })()`;
const SHAPES=`(()=>{ const box=document.getElementById('mqd-shapes'); if(!box) return {err:'no box'};
  const cs=getComputedStyle(box); const r=box.getBoundingClientRect();
  const items=[...box.querySelectorAll('.shp')].map(s=>{ const v=s.querySelector('svg'); const pth=v?v.querySelector('path'):null;
    const q=v?v.getBoundingClientRect():null; return { cls:s.className.replace('box ',''), w:q?Math.round(q.width):0, h:q?Math.round(q.height):0,
      dLen:pth?(pth.getAttribute('d')||'').length:0, fill:v?getComputedStyle(v).fill:'-', disp:v?getComputedStyle(v).display:'-' }; });
  return { disp:cs.display, rect:[Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height)], n:items.length, items }; })()`;
const out={};
try{
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'load',timeout:60000});
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  await p.evaluate(async()=>await Promise.race([window.__START_MATCH('map_classic_falcon',{bots:4}),new Promise(r=>setTimeout(r,80000))]));
  await sleep(6000);
  out.mode=await p.evaluate(MODE);
  try{ await p.screenshot({path:'/downloads/mh3-740x360.png', clip:{x:0,y:0,width:740,height:150}}); out.shotM=true; }catch(e){ out.shotMErr=String(e).slice(0,80); }
  out.modeAfter=await p.evaluate(MODE);
  await p.setViewport({width:412,height:915}); await sleep(1200);
  out.desc=await p.evaluate(()=>{ try{ const r=window.__DESC.start({}); return {ok:true, st:r&&r.phase?r.phase:'?'}; }catch(e){ return {err:String(e).slice(0,120)}; } });
  await sleep(1500);
  out.shapes=await p.evaluate(SHAPES);
  if(out.shapes&&out.shapes.rect){ const r=out.shapes.rect;
    try{ await p.screenshot({path:'/downloads/desc-shapes-412x915.png', clip:{x:Math.max(0,r[0]-10),y:Math.max(0,r[1]-30),width:Math.min(412,r[2]+20),height:Math.min(915,r[3]+40)}}); out.shotS=true; }catch(e){ out.shotSErr=String(e).slice(0,80); } }
  out.shapesAfter=await p.evaluate(SHAPES);
}catch(e){ out.err=String(e).slice(0,200); }
finally{ out.errs=errs.slice(0,3); console.log(JSON.stringify(out)); try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

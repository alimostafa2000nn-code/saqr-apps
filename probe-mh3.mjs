import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8863, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:150000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=740,360']});
const p=await b.newPage(); await p.setViewport({width:740,height:360});
const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,120)));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const DIAG=`(()=>{ const el=document.getElementById('modehud'); if(!el) return {err:'no modehud'};
  const d=n=>{ if(!n) return null; const r=n.getBoundingClientRect(); const c=getComputedStyle(n);
    return { tag:n.tagName, cls:String(n.className||''), rect:[Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height)],
      disp:c.display, ws:c.whiteSpace, fw:c.flexWrap, txt:(n.textContent||'').slice(0,28) }; };
  const ec=getComputedStyle(el);
  return { el:{ disp:ec.display, ws:ec.whiteSpace, fw:ec.flexWrap, rect:d(el).rect }, kids:[...el.children].map(d), spans:[...el.querySelectorAll('span')].map(d) }; })()`;
const out={};
try{
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'load',timeout:60000});
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  await p.evaluate(async()=>await Promise.race([window.__START_MATCH('map_classic_falcon',{bots:4}),new Promise(r=>setTimeout(r,80000))]));
  await sleep(6000);
  out.diag=await p.evaluate(DIAG);
  await p.setViewport({width:412,height:915}); await sleep(1200);
  await p.evaluate(()=>{ const LI=window.__LI,P=window.__PLAYER&&window.__PLAYER.P; if(!LI||!P) return;
    for(const id of ['bandage','firstaid','injection']){ try{ LI.addWorld('med',id,P.x,P.z,{n:2}); }catch(e){} }
    for(let i=0;i<5;i++){ try{ LI.pickupNearby(); }catch(e){} } });
  await p.evaluate(()=>{ for(const el of document.body.children){ if(el.id==='li-wheel') continue; if(el.querySelector&&el.querySelector('canvas')) continue; el.style.visibility='hidden'; } });
  out.open=await p.evaluate(()=>{ try{ window.__LI.wheelOpen(true); return window.__LI.wheelState(); }catch(e){ return {err:String(e).slice(0,80)}; } });
  await sleep(3200);
  out.collapsed=await p.evaluate(()=>{ const w=document.getElementById('li-wheel'); if(!w) return {err:'no wheel'};
    const r=w.getBoundingClientRect(); const hub=w.querySelector('.hub'); const hc=hub?getComputedStyle(hub):null;
    return { cls:w.className, rect:[Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height)],
      hubW:hub?Math.round(hub.getBoundingClientRect().width):0, hubBg:hc?hc.backgroundColor:'-', hubBorder:hc?hc.borderTopWidth:'-' }; });
  const r=out.collapsed&&out.collapsed.rect?out.collapsed.rect:[152,403,108,108];
  try{ await p.screenshot({path:'/downloads/ws2-412x915.png', clip:{x:Math.max(0,r[0]-10),y:Math.max(0,r[1]-10),width:r[2]+20,height:r[3]+20}}); out.shot=true; }catch(e){ out.shotErr=String(e).slice(0,80); }
}catch(e){ out.err=String(e).slice(0,180); }
finally{ out.errs=errs.slice(0,3); console.log(JSON.stringify(out)); try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

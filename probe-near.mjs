import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8865, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:150000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=412,915']});
const p=await b.newPage(); await p.setViewport({width:412,height:915});
const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,120)));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const M=`(()=>{ const el=document.getElementById('li-near'); if(!el) return {err:'no li-near'};
  const r=el.getBoundingClientRect(); const cs=getComputedStyle(el);
  const W=innerWidth,H=innerHeight; const cx=r.left+r.width/2, cy=r.top+r.height/2;
  // منطقة جسم اللاعب: 25% عرض × 40% ارتفاع في نص الشاشة
  const px=W*0.375, py=H*0.3, pw=W*0.25, ph=H*0.4;
  const ox=Math.max(0,Math.min(r.right,px+pw)-Math.max(r.left,px)); const oy=Math.max(0,Math.min(r.bottom,py+ph)-Math.max(r.top,py));
  return { disp:cs.display, rect:[Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height)],
    center:[Math.round(cx),Math.round(cy)], screen:[W,H], dxFromCenter:Math.round(Math.abs(cx-W/2)),
    pctOfWidth:+(Math.abs(cx-W/2)/W*100).toFixed(1), overlapPlayer:Math.round(ox*oy), rows:el.children.length,
    txt:el.textContent.slice(0,60) }; })()`;
const out={};
try{
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'load',timeout:60000});
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  await p.evaluate(async()=>await Promise.race([window.__START_MATCH('map_classic_falcon',{bots:4}),new Promise(r=>setTimeout(r,80000))]));
  await sleep(7000);
  out.empty=await p.evaluate(M);
  out.spawn=await p.evaluate(()=>{ const LI=window.__LI,P=window.__PLAYER&&window.__PLAYER.P; if(!LI||!P) return {err:'no LI/P'};
    let n=0; for(const id of ['bandage','firstaid','injection']){ try{ if(LI.addWorld('med',id,P.x+1.2,P.z,{n:2})) n++; }catch(e){} }
    try{ LI.addWorld('box','ammo',P.x-1.0,P.z,{n:1}); }catch(e){}
    try{ if(window.__LI.renderNear) window.__LI.renderNear(); }catch(e){}
    return {added:n}; });
  await sleep(1200);
  out.near=await p.evaluate(M);
  try{ await p.screenshot({path:'/downloads/near-412x915.png'}); out.shot=true; }catch(e){ out.shotErr=String(e).slice(0,80); }
}catch(e){ out.err=String(e).slice(0,180); }
finally{ out.errs=errs.slice(0,3); console.log(JSON.stringify(out)); try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

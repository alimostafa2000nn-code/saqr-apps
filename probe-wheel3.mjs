import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8849, W=412, H=915, root=path.resolve('www');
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
await new Promise(r=>setTimeout(r,8000));
const seed=await p.evaluate(()=>{
  const LI=window.__LI, P=window.__PLAYER&&window.__PLAYER.P; if(!LI||!P) return {err:'no LI/P'};
  const ids=['bandage','firstaid','medkit','injection','energy','painkiller','adrenaline'];
  let added=0;
  for(const id of ids){ for(const k of ['med','item','gear']){ try{ if(LI.addWorld(k,id,P.x,P.z,{n:3})){added++;break;} }catch(e){} } }
  for(let i=0;i<6;i++){ try{ LI.pickupNearby(); }catch(e){} }
  let slots=[]; try{ slots=LI.wheelSlots().map(s=>s.name); }catch(e){ slots=['E:'+String(e).slice(0,60)]; }
  return {added, slots, n:slots.length};
});
const meas=async()=>await p.evaluate(()=>{ const w=document.getElementById('li-wheel'); if(!w) return {err:'none'};
  const rb=w.getBoundingClientRect(); const hub=w.querySelector('.hub'); if(!hub) return {err:'no hub'};
  const hb=hub.getBoundingClientRect(); const cx=hb.left+hb.width/2, cy=hb.top+hb.height/2, r=hb.width/2;
  const slots=[...w.querySelectorAll('.sl')].map(e=>{ const q=e.getBoundingClientRect();
    const dx=Math.max(q.left-cx,0,cx-q.right), dy=Math.max(q.top-cy,0,cy-q.bottom);
    const dist=Math.hypot(dx,dy);
    return { t:(e.querySelector('b')||{}).textContent||'', w:Math.round(q.width), h:Math.round(q.height),
      dist:+dist.toFixed(1), overlap:+(r-dist).toFixed(1),   // >0 = تداخل
      gapL:+(q.left-(cx-r)).toFixed(1), gapR:+((cx+r)-q.right).toFixed(1),
      gapT:+(q.top-(cy-r)).toFixed(1), gapB:+((cy+r)-q.bottom).toFixed(1) }; });
  const hubText=(hub.querySelector('b')||{}).textContent||'';
  return {big:w.classList.contains('big'), w:Math.round(rb.width), pct:+(rb.width/innerWidth*100).toFixed(1),
    hub:Math.round(hb.width), hubR:+r.toFixed(1), hubText, slots}; });
// اخفي كل طبقات الواجهة ما عدا الكانفس والعجلة — المتجر/الأرموري بترندر فوق العجلة
const hid=await p.evaluate(()=>{ let n=0;
  for(const el of document.body.children){ if(el.id==='li-wheel') continue;
    if(el.querySelector && el.querySelector('canvas')) continue;
    el.style.visibility='hidden'; n++; }
  return n; });
let big=null, small=null, shotB=false, shotS=false;
const openRes=await p.evaluate(()=>{ try{ window.__LI.wheelOpen(true); return {ok:true}; }catch(e){ return {err:String(e).slice(0,120)}; } });
if(openRes.ok){ await new Promise(r=>setTimeout(r,400)); big=await meas();
  if(big && big.w>0){ await p.screenshot({path:'/downloads/wheel-big-412x915.png'}); shotB=true; }
  await new Promise(r=>setTimeout(r,2400)); small=await meas();
  if(small && small.w>0){ await p.screenshot({path:'/downloads/wheel-small-412x915.png'}); shotS=true; } }
console.log(JSON.stringify({seed,hid,openRes,big,small,shotB,shotS,errs:errs.slice(0,3)}));
}finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

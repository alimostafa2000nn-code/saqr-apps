import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8853, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:180000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=740,360']});
const p=await b.newPage(); await p.setViewport({width:740,height:360});
const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,140)));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const MODE=`(()=>{ const el=document.getElementById('modehud'); if(!el) return {err:'no modehud'};
  const r=el.getBoundingClientRect(); const cs=getComputedStyle(el);
  const pts=document.elementsFromPoint(10,47).slice(0,6).map(e=>({id:e.id||'',cls:String(e.className).slice(0,20)}));
  let other=null; for(const e of document.elementsFromPoint(10,47)){ if(e===el||el.contains(e)||e.contains(el)) continue; other=e; break; }
  let ov=null; if(other){ const q=other.getBoundingClientRect();
    const x=Math.max(0,Math.min(r.right,q.right)-Math.max(r.left,q.left)); const y=Math.max(0,Math.min(r.bottom,q.bottom)-Math.max(r.top,q.top));
    ov={id:other.id||'',cls:String(other.className).slice(0,20),rect:[Math.round(q.left),Math.round(q.top),Math.round(q.width),Math.round(q.height)],area:Math.round(x*y)}; }
  return {text:el.textContent.slice(0,70), rect:[Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height)],
    top:cs.top, maxW:cs.maxWidth, ws:cs.whiteSpace, ovf:cs.overflow, scrollW:el.scrollWidth, clientW:el.clientWidth,
    vw:innerWidth, vh:innerHeight, pts, ov}; })()`;
const ST=`(()=>{ const w=document.getElementById('li-wheel'); if(!w) return {err:'no wheel'};
  const rb=w.getBoundingClientRect(); const hub=w.querySelector('.hub'); if(!hub) return {err:'no hub'};
  const hb=hub.getBoundingClientRect(); const hbEl=hub.querySelector('b'); const bc=hbEl?getComputedStyle(hbEl):null;
  const bx=hbEl?hbEl.getBoundingClientRect():null;
  const cx=hb.left+hb.width/2, cy=hb.top+hb.height/2, r=hb.width/2;
  const slots=[...w.querySelectorAll('.sl')].map(e=>{ const q=e.getBoundingClientRect();
    const dx=Math.max(q.left-cx,0,cx-q.right), dy=Math.max(q.top-cy,0,cy-q.bottom); const dist=Math.hypot(dx,dy);
    return { t:(e.querySelector('b')||{}).textContent||'', w:Math.round(q.width), gap:+(r-dist).toFixed(1) }; });
  return { cls:w.className, rect:[Math.round(rb.left),Math.round(rb.top),Math.round(rb.width),Math.round(rb.height)],
    offsetW:w.offsetWidth, hubW:Math.round(hb.width), bTxt:hbEl?hbEl.textContent:'(none)', bDisp:bc?bc.display:'-',
    bColor:bc?bc.color:'-', bFont:bc?bc.fontSize:'-', bW:bx?Math.round(bx.width):0, bH:bx?Math.round(bx.height):0, slots }; })()`;
const out={};
try{
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'load',timeout:60000});
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  await p.evaluate(async()=>await Promise.race([window.__START_MATCH('map_classic_falcon',{bots:4}),new Promise(r=>setTimeout(r,90000))]));
  await sleep(6000);
  out.mode=await p.evaluate(MODE);
  try{ await p.screenshot({path:'/downloads/mh-740x360.png', clip:{x:0,y:0,width:740,height:150}}); out.shotMode=true; }catch(e){ out.shotModeErr=String(e).slice(0,90); }
  out.modeAfter=await p.evaluate(MODE);
  // ---- wheel @ 412x915 ----
  await p.setViewport({width:412,height:915}); await sleep(1500);
  out.seed=await p.evaluate(()=>{ const LI=window.__LI, P=window.__PLAYER&&window.__PLAYER.P; if(!LI||!P) return {err:'no LI/P'};
    const ids=['bandage','firstaid','medkit','injection','energy','painkiller','adrenaline']; let added=0;
    for(const id of ids){ for(const k of ['med','item','gear']){ try{ if(LI.addWorld(k,id,P.x,P.z,{n:3})){added++;break;} }catch(e){} } }
    for(let i=0;i<6;i++){ try{ LI.pickupNearby(); }catch(e){} }
    let s=[]; try{ s=LI.wheelSlots().map(x=>x.name); }catch(e){ s=['E:'+String(e).slice(0,50)]; }
    return {added, s, n:s.length}; });
  await p.evaluate(()=>{ for(const el of document.body.children){ if(el.id==='li-wheel') continue; if(el.querySelector&&el.querySelector('canvas')) continue; el.style.visibility='hidden'; } });
  out.open=await p.evaluate(()=>{ try{ const w=document.getElementById('li-wheel'); if(w){w.style.transition='none'; const h=w.querySelector('.hub'); if(h)h.style.transition='none';} window.__LI.wheelOpen(true); const w2=document.getElementById('li-wheel'); if(w2){ w2.style.transition='none'; const h2=w2.querySelector('.hub'); if(h2)h2.style.transition='none'; } return {ok:true,n:window.__LI.wheelState().n}; }catch(e){ return {err:String(e).slice(0,100)}; } });
  await p.evaluate(()=>{ window.__KEEP=setInterval(()=>{ const w=document.getElementById('li-wheel'); if(!w) return; if(!w.classList.contains('big')) w.classList.add('big'); w.style.transition='none'; const h=w.querySelector('.hub'); if(h) h.style.transition='none'; },30); });
  await sleep(900);
  out.big=await p.evaluate(ST);
  if(out.big&&out.big.rect){ const r=out.big.rect;
    try{ await p.screenshot({path:'/downloads/wb-clip.png', clip:{x:Math.max(0,r[0]-8),y:Math.max(0,r[1]-8),width:Math.min(412,r[2]+16),height:Math.min(915,r[3]+16)}}); out.shotBig=true; }catch(e){ out.shotBigErr=String(e).slice(0,90); } }
  out.bigAfter=await p.evaluate(ST);
  await p.evaluate(()=>{ clearInterval(window.__KEEP); const w=document.getElementById('li-wheel'); if(w){ w.classList.remove('big'); w.style.transition='none'; const h=w.querySelector('.hub'); if(h) h.style.transition='none'; } });
  await sleep(800);
  out.small=await p.evaluate(ST);
  if(out.small&&out.small.rect){ const r=out.small.rect;
    try{ await p.screenshot({path:'/downloads/ws-clip.png', clip:{x:Math.max(0,r[0]-8),y:Math.max(0,r[1]-8),width:Math.min(412,r[2]+16),height:Math.min(915,r[3]+16)}}); out.shotSmall=true; }catch(e){ out.shotSmallErr=String(e).slice(0,90); } }
  out.smallAfter=await p.evaluate(ST);
}catch(e){ out.err=String(e).slice(0,220); }
finally{ out.errs=errs.slice(0,3); console.log(JSON.stringify(out)); try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

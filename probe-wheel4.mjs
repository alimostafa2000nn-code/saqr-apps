import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8851, W=412, H=915, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:180000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader',`--window-size=${W},${H}`]});
const p=await b.newPage(); await p.setViewport({width:W,height:H});
const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,140)));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const ST=`(()=>{ const w=document.getElementById('li-wheel'); if(!w) return {err:'no wheel'};
  const rb=w.getBoundingClientRect(); const hub=w.querySelector('.hub'); if(!hub) return {err:'no hub'};
  const hb=hub.getBoundingClientRect(); const cs=getComputedStyle(hub);
  const hbEl=hub.querySelector('b'); const ib=hub.querySelector('i');
  const bx=hbEl?hbEl.getBoundingClientRect():null; const bc=hbEl?getComputedStyle(hbEl):null;
  const cx=hb.left+hb.width/2, cy=hb.top+hb.height/2, r=hb.width/2;
  const slots=[...w.querySelectorAll('.sl')].map(e=>{ const q=e.getBoundingClientRect();
    const dx=Math.max(q.left-cx,0,cx-q.right), dy=Math.max(q.top-cy,0,cy-q.bottom); const dist=Math.hypot(dx,dy);
    return { t:(e.querySelector('b')||{}).textContent||'', w:Math.round(q.width), dist:+dist.toFixed(1), gap:+(r-dist).toFixed(1) }; });
  return { cls:w.className, rectW:Math.round(rb.width), offsetW:w.offsetWidth, scale:+(rb.width/w.offsetWidth).toFixed(3),
    left:Math.round(rb.left), top:Math.round(rb.top), hubW:Math.round(hb.width), hubOff:hub.offsetWidth,
    hubBg:cs.backgroundColor, hubBorder:cs.borderTopWidth+' '+cs.borderTopColor, hubDisplay:cs.display, hubOpacity:cs.opacity,
    bTxt:hbEl?hbEl.textContent:'(no b)', bDisp:bc?bc.display:'-', bColor:bc?bc.color:'-', bOpacity:bc?bc.opacity:'-',
    bVis:bc?bc.visibility:'-', bFont:bc?bc.fontSize:'-', bW:bx?Math.round(bx.width):0, bH:bx?Math.round(bx.height):0,
    iTxt:ib?ib.textContent:'', slots }; })()`;
try{
await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'load',timeout:60000});
await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
await p.evaluate(async()=>await Promise.race([window.__START_MATCH('map_classic_falcon',{bots:4}),new Promise(r=>setTimeout(r,90000))]));
await sleep(8000);
const seed=await p.evaluate(()=>{ const LI=window.__LI, P=window.__PLAYER&&window.__PLAYER.P; if(!LI||!P) return {err:'no LI/P'};
  const ids=['bandage','firstaid','medkit','injection','energy','painkiller','adrenaline']; let added=0;
  for(const id of ids){ for(const k of ['med','item','gear']){ try{ if(LI.addWorld(k,id,P.x,P.z,{n:3})){added++;break;} }catch(e){} } }
  for(let i=0;i<6;i++){ try{ LI.pickupNearby(); }catch(e){} }
  let slots=[]; try{ slots=LI.wheelSlots().map(s=>s.name); }catch(e){ slots=['E:'+String(e).slice(0,60)]; }
  return {added, slots, n:slots.length}; });
await p.evaluate(()=>{ let n=0; for(const el of document.body.children){ if(el.id==='li-wheel') continue; if(el.querySelector&&el.querySelector('canvas')) continue; el.style.visibility='hidden'; n++; } return n; });
const openRes=await p.evaluate(()=>{ try{ window.__LI.wheelOpen(true); return {ok:true, n:window.__LI.wheelState().n}; }catch(e){ return {err:String(e).slice(0,120)}; } });
await p.evaluate(()=>{ window.__KEEP=setInterval(()=>{ const w=document.getElementById('li-wheel'); if(w&&!w.classList.contains('big')) w.classList.add('big'); },40); });
await sleep(700);
const bigBefore=await p.evaluate(ST);
let shotWheelBig=false, shotHubBig=false;
try{ const el=await p.$('#li-wheel'); if(el){ await el.screenshot({path:'/downloads/wb-el.png'}); shotWheelBig=true; } }catch(e){ errs.push('elbig:'+String(e).slice(0,80)); }
try{ const el=await p.$('#li-wheel .hub'); if(el){ await el.screenshot({path:'/downloads/wb-hub.png'}); shotHubBig=true; } }catch(e){ errs.push('hubbig:'+String(e).slice(0,80)); }
const bigAfterShot=await p.evaluate(ST);
await p.screenshot({path:'/downloads/wb-full.png'});
const bigAfterFull=await p.evaluate(ST);
await p.evaluate(()=>{ clearInterval(window.__KEEP); const w=document.getElementById('li-wheel'); w.classList.remove('big'); });
await sleep(700);
const small=await p.evaluate(ST);
let shotWheelSmall=false;
try{ const el=await p.$('#li-wheel'); if(el){ await el.screenshot({path:'/downloads/ws-el.png'}); shotWheelSmall=true; } }catch(e){}
console.log(JSON.stringify({seed,openRes,bigBefore,bigAfterShot,bigAfterFull,small,shotWheelBig,shotHubBig,shotWheelSmall,errs:errs.slice(0,4)}));
}finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

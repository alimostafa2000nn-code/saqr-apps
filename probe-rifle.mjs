// probe-rifle.mjs — السلاح في الإيد ولا مقطوع؟ + متى بيتولد موديل اللاعب + هل الإيموت بيتلغي
import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=9200+Math.floor(Math.random()*60), root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const MEAS=`(()=>{ const pm=window.__PMODEL&&window.__PMODEL(); const out={pm:!!pm};
  if(!pm){ out.state=(window.__PM?window.__PM():null); return JSON.stringify(out); }
  const V=pm.position.constructor;
  const g=pm.userData&&pm.userData.heldGun;
  const bones={}; pm.traverse(o=>{ if(o.isBone&&/^hand_|^forearm_/.test(o.name)) bones[o.name]=o; });
  const wp=o=>{const v=new V(); o.getWorldPosition(v); return v;};
  out.cur=(window.__PM?window.__PM().cur:null);
  out.pmPos=[+pm.position.x.toFixed(2),+pm.position.z.toFixed(2)];
  out.gunVis=g?!!g.visible:null;
  if(g){ const gp=wp(g); out.gun=[+gp.x.toFixed(2),+gp.y.toFixed(2),+gp.z.toFixed(2)];
    out.dist={}; for(const n in bones){ const bp=wp(bones[n]); out.dist[n]=+gp.distanceTo(bp).toFixed(3); }
    out.gunParent=g.parent?g.parent.name||g.parent.type:null;
    const bb=new (window.THREE_BOX||Object)(); }
  out.bones=Object.keys(bones);
  out.heldHand=String((pm.userData&&pm.userData.heldHand&&pm.userData.heldHand.name)||null);
  return JSON.stringify(out); })()`;
const MEASFN=new Function('return ('+MEAS+')');
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:150000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=915,412']});
try{
  const p=await b.newPage();
  p.on('console',m=>{const t=m.text(); if(/shader|THREE|GLSL|error/i.test(t)) console.log('CONSOLE',t.slice(0,220));});
  p.on('pageerror',e=>console.log('PAGEERR',String(e).slice(0,200))); await p.setViewport({width:915,height:412,hasTouch:true,isMobile:true});
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));localStorage.setItem('maydan_view','tps');}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:50000});
  await p.waitForFunction('window.__START_MATCH',{timeout:50000,polling:300});
  console.log('PREMATCH', JSON.stringify(await p.evaluate(()=>({pmodel:!!(window.__PMODEL&&window.__PMODEL()), chars:!!window.__CHARS}))));
  await p.evaluate(async()=>{ try{window.__GFXSET&&window.__GFXSET('low')}catch(e){} try{await window.__START_MATCH('map_classic_falcon',{players:1,bots:8});}catch(e){} });
  await p.waitForFunction('window.__CHARS!==null',{timeout:90000,polling:400});
  await p.evaluate(()=>{ try{ window.__VIEW.set('tps'); }catch(e){} });
  await sleep(1500);
  console.log('IDLE', JSON.stringify(await p.evaluate(MEASFN)));
  await p.evaluate(()=>{ const it=[...document.querySelectorAll('#sq-emote .it')]; if(it[0]) it[0].click(); });
  await sleep(80);  console.log('EMOTE_T80', JSON.stringify(await p.evaluate(MEASFN)));
  await sleep(250); console.log('EMOTE_T330', JSON.stringify(await p.evaluate(MEASFN)));
  await sleep(500); console.log('EMOTE_T830', JSON.stringify(await p.evaluate(MEASFN)));
} finally { await b.close(); srv.close(); }

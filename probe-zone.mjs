import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8889, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:240000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=412,915']});
const errs=[];
try{
  const p=await b.newPage(); await p.setViewport({width:412,height:915});
  p.on('pageerror',e=>errs.push(String(e.message).slice(0,140)));
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:90000});
  const msgs=[]; p.on('console',m=>{if(m.type()==='error')msgs.push(String(m.text()).slice(0,90));});
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  await p.evaluate(async()=>{ await window.__START_MATCH('map_classic_falcon',{mode:'classic',bots:2,level:1,teams:1,timeMinutes:15}); });
  await sleep(6000);
  const r=await p.evaluate(()=>{
    const st=window.__MODES.state();
    const out={modesZone: st.zone?{r:Math.round(st.zone.r),nextIn:Math.round((st.zone.nextAt-st.t)/1000),dps:st.zone.dps}:null};
    // زون combat
    try{ const Z=window.__ZONE(); out.combatZone0=Z; }catch(e){ out.combatZone0='ERR '+e.message }
    try{ out.combatZone100=window.__ZONEWARP(100); }catch(e){ out.combatZone100='ERR' }
    try{ out.combatZone400=window.__ZONEWARP(400); }catch(e){}
    // مناطق الإصابة
    try{
      const C=window.__DBG&&window.__DBG.combat?window.__DBG.combat:null;
      const B=(window.__BOTS?window.__BOTS()[0]:null);
      if(B){
        const p=B.m.position.clone();
        const at=(dy)=>{const v=p.clone(); v.y+=dy; return C.zoneOf(v,B)};
        out.zones={head:at(1.75),chest:at(1.2),belly:at(0.95),leg:at(0.4)};
        out.headLethalNoHelmet=C.headLethal(B,'head');
        out.armor=C.botArmor(B,'head');
      } else out.zones='no bots';
    }catch(e){ out.zonesErr=String(e.message).slice(0,80) }
    return out;
  });
  console.log(JSON.stringify({r, errs:msgs.slice(0,3)}));
}catch(e){ console.log('FATAL',String(e).slice(0,160)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

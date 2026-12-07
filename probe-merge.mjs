// فحص ما بعد الدمج على 884062b: Proxy + العربيات المركونة + character + صورة
import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=Number(process.argv[2]||8841), MAP=process.argv[3]||'map_classic_falcon', BOTS=Number(process.argv[4]||4);
const root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:180000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=915,412']});
const p=await b.newPage(); await p.setViewport({width:915,height:412});
const regMsgs=[], errs=[];
p.on('pageerror',e=>errs.push('pageerror: '+String(e).slice(0,200)));
p.on('error',e=>errs.push('CRASH: '+String(e).slice(0,200)));
p.on('console',m=>{ const t=m.text(); if(/registry:/.test(t)) regMsgs.push(t); else if(m.type()==='error') errs.push('console: '+t.slice(0,200)); });
p.on('requestfailed',r=>errs.push('404?: '+r.url().slice(-60)));
try{
await p.evaluateOnNewDocument(()=>{try{
  localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));
  localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));
}catch(e){}});
const t0=Date.now();
await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'load',timeout:60000});
await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
const bootMs=Date.now()-t0; const t1=Date.now();
const start=await p.evaluate(async(m,n)=>await Promise.race([window.__START_MATCH(m,{bots:n}),new Promise(r=>setTimeout(()=>r('TIMEOUT'),90000))]),MAP,BOTS);
const startMs=Date.now()-t1;
await new Promise(r=>setTimeout(r,10000));
const snap=await p.evaluate(()=>{
  const out={calls:window.__CALLS?window.__CALLS():-1, bots:window.__BOTS?window.__BOTS().length:-1};
  try{ out.veh = window.__VEH && window.__VEH.parkedStats ? window.__VEH.parkedStats() : null; }catch(e){ out.vehErr=String(e).slice(0,80); }
  try{ out.character = window.__CHARACTER ? Object.keys(window.__CHARACTER) : null; }catch(e){ out.charErr=String(e).slice(0,80); }
  try{ const s=window.__SCENE; if(s){ let n=0,vis=0; s.traverse(o=>{ if(o.isInstancedMesh){n++; if(o.visible)vis++;} }); out.instMeshes=n; out.instVisible=vis; } }catch(e){}
  try{ out.phase = window.__MODES ? window.__MODES.state().phase : null; }catch(e){ out.phaseErr=String(e).slice(0,80); }
  try{ out.dbgKeys = window.__DBG ? Object.keys(window.__DBG).slice(0,25) : null; }catch(e){}
  try{ const cam=window.__CAM; const sc=(window.__DBG&&window.__DBG.scene)||(cam&&cam.parent);
    if(sc){ const names={}; let inst=0,instVis=0;
      sc.traverse(o=>{ if(o.isInstancedMesh){ inst++; if(o.visible)instVis++;
        const n=o.name||'(unnamed)'; names[n]=(names[n]||0)+(o.count||0); } });
      out.scene={ inst, instVis, byName:names }; }
  }catch(e){ out.sceneErr=String(e).slice(0,100); }
  try{ const w=document.getElementById('li-wheel'); if(w){ w.classList.add('on'); const hub=w.querySelector('.hub'); const r=w.getBoundingClientRect(); const hb=hub?hub.getBoundingClientRect():null;
    out.wheel={ w:Math.round(r.width), h:Math.round(r.height), left:Math.round(r.left), top:Math.round(r.top), hub: hb?Math.round(hb.width):null }; w.classList.remove('on'); } else out.wheel='no #li-wheel'; }catch(e){ out.wheelErr=String(e).slice(0,80); }
  try{ const t=document.querySelector('#tutorial, .tut, [id*=tut]'); out.tutorialOn = t ? getComputedStyle(t).display !== 'none' : false; }catch(e){}
  return out;
});
await p.screenshot({path:'/downloads/merge-884062b-915x412.png'});
const uniq=[...new Set(regMsgs.map(s=>s.replace(/^registry:\s*/,'').trim()))];
console.log(JSON.stringify({bootMs,start,startMs,snap,regLines:regMsgs.length,regUnique:uniq,errs:errs.slice(0,10)},null,1));
}finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

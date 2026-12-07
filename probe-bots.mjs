import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8902, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:240000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=412,915'].filter(Boolean)});
const errs=[];
try{
  const p=await b.newPage(); await p.setViewport({width:412,height:915,hasTouch:true,isMobile:true});
  p.on('pageerror',e=>errs.push(String(e.message).slice(0,120)));
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:90000});
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  await p.evaluate(async()=>{ await window.__START_MATCH('map_arena_saqr',{mode:'arena'}); await new Promise(r=>setTimeout(r,2000)); });
  await sleep(5000);
  const out=await p.evaluate(()=>{
    const bots=(typeof window.__BOTS==='function')?window.__BOTS():null;
    let st=null; try{ st=window.__MODES&&window.__MODES.state?window.__MODES.state():null; }catch(e){}
    let players=null; try{ players=(st&&(st.players||st.playerCount))||null; }catch(e){}
    // settings: any bot toggle visible?
    let botRows=0, botTxt=[];
    document.querySelectorAll('*').forEach(e=>{ if(e.children.length) return; const t=(e.textContent||'').trim(); if(t==='بوتات'||/^بوتات/.test(t)){ const r=e.getBoundingClientRect(); const c=getComputedStyle(e); if(c.display!=='none'&&r.width>0) {botRows++; botTxt.push(t.slice(0,20));} } });
    return {botsCount: bots?bots.length:'NO_HOOK', botsSample: bots?bots.slice(0,3):null, modeState:{phase:st&&st.phase, players:players}, botLabelVisible:botRows, botLabels:botTxt};
  });
  fs.writeFileSync('/tmp/bots.png',Buffer.from(await p.screenshot({encoding:'base64'}),'base64'));
  console.log(JSON.stringify({out,errCount:errs.length,errors:errs.slice(0,3)}));
  console.log(JSON.stringify({tps,fps,errors:errs.slice(0,2),errCount:errs.length}));
}catch(e){ console.log('FATAL',String(e).slice(0,200)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

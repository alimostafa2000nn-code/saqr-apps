import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8895, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:240000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=412,915']});
const errs=[];
try{
  const p=await b.newPage(); await p.setViewport({width:412,height:915,hasTouch:true,isMobile:true});
  p.on('pageerror',e=>errs.push(String(e.message).slice(0,120)));
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:90000});
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  await p.evaluate(async()=>{ await window.__START_MATCH('map_arena_saqr',{mode:'arena',bots:0,level:1}); });
  await sleep(6000);
  const t0=await p.evaluate(()=>{const st=window.__MODES.state();const el=document.getElementById('eco-buy');
    return {phase:st.phase,timeLeft:Math.round(st.timeLeft||0),buyOn:el?el.classList.contains('on'):null,chip:!!document.getElementById('eco-chip')}});
  // دوس على شريحة العملة في نص الماتش
  const tap=await p.evaluate(()=>{const c=document.getElementById('eco-chip'); if(!c) return 'no chip';
    c.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})); c.click(); return 'tapped'; });
  await sleep(1200);
  const t1=await p.evaluate(()=>{const el=document.getElementById('eco-buy'); const st=window.__MODES.state();
    return {phase:st.phase,buyOn:el?el.classList.contains('on'):null,buyDisplay:el?getComputedStyle(el).display:null,panelOn:(function(){const p=document.getElementById('eco-panel');return p?p.classList.contains('on'):null})()}});
  await sleep(4000);
  const t2=await p.evaluate(()=>{const el=document.getElementById('eco-buy'); const st=window.__MODES.state();
    return {phase:st.phase,timeLeft:Math.round(st.timeLeft||0),buyOn:el?el.classList.contains('on'):null}});
  fs.writeFileSync('/tmp/buy.png',Buffer.from(await p.screenshot({encoding:'base64'}),'base64'));
  console.log(JSON.stringify({t0,tap,t1,t2,errors:errs.slice(0,3),errCount:errs.length}));
}catch(e){ console.log('FATAL',String(e).slice(0,200)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

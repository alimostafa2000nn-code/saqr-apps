import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8893, root=path.resolve('www');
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
  p.on('pageerror',e=>errs.push(String(e.message).slice(0,140)));
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:90000});
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  await p.evaluate(async()=>{ await window.__START_MATCH('map_arena_saqr',{mode:'arena',bots:4,level:1}); });
  await sleep(3500);
  const A=await p.evaluate(()=>{
    const cam=window.__CAM(), P=window.__PLAYER.P, boxes=window.__DBG.boxes;
    const inside=(bb,x,z,y)=>{const c=Math.cos(bb.r||0),s=Math.sin(bb.r||0);const dx=x-bb.x,dz=z-bb.z;
      const lx=dx*c-dz*s,lz=dx*s+dz*c;return Math.abs(lx)<=(bb.w||1)/2&&Math.abs(lz)<=(bb.d||1)/2&&y>=0&&y<=(bb.h||3)};
    return {P:{x:+P.x.toFixed(2),z:+P.z.toFixed(2)},cam,camInside:boxes.filter(bb=>inside(bb,cam.x,cam.z,cam.y)).length,
      pInside:boxes.filter(bb=>inside(bb,P.x,P.z,P.y-0.7)).length, pm:window.__PM(), bots:window.__BOTS(),
      perf:(window.__PERF&&window.__PERF.report)?window.__PERF.report():null};
  });
  fs.writeFileSync('/tmp/A.png',Buffer.from(await p.screenshot({encoding:'base64'}),'base64'));
  // خلي أول بوت زميل (team 0) ونصوّر المثلث
  const B=await p.evaluate(()=>{ const bs=window.__BOTSOBJ(); if(!bs.length) return {err:'no bots'};
    bs[0].team=0; const P=window.__PLAYER.P; const b0=bs[0];
    // قرّبه لـ٤٠م من اللاعب عشان المثلث يبان
    try{ b0.m.position.x=P.x+18; b0.m.position.z=P.z-18; if(b0._ch){b0._ch.position.x=b0.m.position.x;b0._ch.position.z=b0.m.position.z;} }catch(e){}
    return {n:bs.length,team:bs[0].team,dx:+(b0.m.position.x-P.x).toFixed(1),dz:+(b0.m.position.z-P.z).toFixed(1)}; });
  await sleep(1800);
  fs.writeFileSync('/tmp/B.png',Buffer.from(await p.screenshot({encoding:'base64'}),'base64'));
  const C=await p.evaluate(async()=>{ try{ window.__END(); }catch(e){} return 1; });
  await sleep(2500);
  const D=await p.evaluate(()=>{ const el=document.getElementById('eco-buy'); const st=window.__MODES.state();
    return {phase:st.phase, buyOn: el? el.classList.contains('on'):null, buyDisplay: el? getComputedStyle(el).display : null,
      summaryOn: (function(){const s=document.querySelector('.eco-sum.on,#eco-sum.on');return !!s})()}; });
  console.log(JSON.stringify({A,B,D,errors:errs.slice(0,3),errCount:errs.length}));
}catch(e){ console.log('FATAL',String(e).slice(0,200)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

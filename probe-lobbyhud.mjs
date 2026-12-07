import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8866, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:240000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=412,915']});
const out={};
try{
  const p=await b.newPage(); await p.setViewport({width:412,height:915,deviceScaleFactor:1});
  const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,120)));
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:90000});
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  // اللوبي: نستنى الشخصيات تتحمّل
  await sleep(12000);
  out.lobby=await p.evaluate(()=>{
    const canv=Array.from(document.querySelectorAll('canvas')).map(c=>{const r=c.getBoundingClientRect();return {id:c.id||'',rect:[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)],vis:getComputedStyle(c).display}});
    const imgs=Array.from(document.querySelectorAll('img')).map(i=>i.src.split('/').pop());
    const panel=Array.from(document.querySelectorAll('div')).find(d=>d.textContent.trim().startsWith('اللوبي'));
    const pr=panel?panel.getBoundingClientRect():null;
    return {canvases:canv,imgs:imgs.slice(0,6),panel:pr?[Math.round(pr.x),Math.round(pr.y),Math.round(pr.width),Math.round(pr.height)]:null,
      chars:window.__CHARS?Object.keys(window.__CHARS).slice(0,10):null};
  });
  await p.screenshot({path:'/downloads/lobby-412x915.png'});
  out.lobbyShot=true;
  // اقفل اللوبي وابدأ ماتش
  out.closed=await p.evaluate(()=>{
    const btn=Array.from(document.querySelectorAll('div')).find(d=>d.textContent==='✕');
    if(!btn) return 'no close';
    btn.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));
    return 'clicked';
  });
  await sleep(1200);
  await p.evaluate(async()=>await Promise.race([window.__START_MATCH('map_classic_falcon',{mode:'classic',bots:15,botSide:'both',squadSize:4}),new Promise(r=>setTimeout(r,60000))]));
  await sleep(8000);
  out.hud=await p.evaluate(()=>{
    const g=id=>{const e=document.getElementById(id); if(!e) return null; const r=e.getBoundingClientRect(); const s=getComputedStyle(e); return {rect:[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)],vis:s.display!=='none'&&s.visibility!=='hidden'&&s.opacity!=='0',txt:(e.textContent||'').trim().slice(0,30)}};
    return {modehud:g('modehud'),sqRows:g('sq-rows'),near:g('li-near'),eco:g('eco-chip'),
      squadRows:Array.from((document.getElementById('sq-rows')||{children:[]}).children).map(c=>(c.textContent||'').trim().slice(0,20)),
      perf:window.__PERF?window.__PERF.state().stage:null};
  });
  await p.screenshot({path:'/downloads/hud-match-412x915.png'});
  out.hudShot=true;
  out.errs=errs.slice(0,3);
}catch(e){ out.fatal=String(e).slice(0,200); }
finally{ console.log(JSON.stringify(out)); try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

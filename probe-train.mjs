import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8881, root=path.resolve('www');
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
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  await p.evaluate(async()=>{ await window.__START_MATCH('map_training_ground',{mode:'training',bots:0,level:1}); });
  await sleep(5000);
  const r=await p.evaluate(()=>{
    const st=window.__MODES.state();
    const out={mode:st.mode,phase:st.phase,players:st.players,teams:(st.teams||[]).length,timeLeft:Math.round(st.timeLeft),zone:!!st.zone,bots:(window.__BOTS?window.__BOTS().length:null)};
    // عدّ الأهداف من المشهد: مجموعات فيها بلاطة دائرية
    let plates=0, labels=0, tables=0;
    try{ window.__DBG.scene.traverse(o=>{ if(o.geometry&&o.geometry.type==='CircleGeometry')plates++; if(o.isSprite)labels++; if(o.geometry&&o.geometry.type==='BoxGeometry'&&o.material&&o.material.color&&o.material.color.getHex()===0x7a5a34)tables++; }); }catch(e){ out.scanErr=String(e).slice(0,60) }
    out.plates=plates; out.sprites=labels; out.tables=tables;
    return out;});
  // اضرب هدف: نوجّه الكاميرا على أول هدف ونضرب
  const hit=await p.evaluate(()=>{ try{
    const tr=window.__TRAIN.state; const t0=tr.targets[0];
    const before={hp:t0.hp,down:!!t0.downAt};
    for(let i=0;i<4;i++) window.__TRAIN.hit({object:{userData:{target:t0}}});
    const after={hp:t0.hp,down:!!t0.downAt,rotX:+t0.g.rotation.x.toFixed(2)};
    // حرّك ساعة اللعبة ٣.٢ ثانية ونشوف رجع ولا لأ
    window.__TRAIN.refresh(performance.now()+3300);
    const back={down:!!t0.downAt,hp:t0.hp};
    return {targets:tr.targets.length, before, after, back};
  }catch(e){ return {err:String(e).slice(0,90)} }});
  console.log(JSON.stringify({state:r, hit, errors:errs.slice(0,4), errCount:errs.length}));
}catch(e){ console.log('FATAL',String(e).slice(0,160)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

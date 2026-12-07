import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8879, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:240000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=412,915']});
try{
  const p=await b.newPage(); await p.setViewport({width:412,height:915});
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:90000});
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  await p.evaluate(async()=>{ await window.__START_MATCH('map_arena_saqr',{mode:'arena'}); });
  await sleep(4000);
  const before=await p.evaluate(()=>{const st=window.__MODES.state(); const wn=document.getElementById('wname')||document.querySelector('#wn')||document.querySelector('.wn');
    return {players:st.players, teams:(st.teams||[]).length, wname:(wn?wn.textContent:'?').trim(), wId:window.__WPN?window.__WPN.state().id:null};});
  const after=await p.evaluate(async()=>{ try{ window.__WPN.take('akm'); }catch(e){ try{ window.__WPN.takeWeapon('akm'); }catch(e2){ return {err:String(e2).slice(0,80)} } }
    await new Promise(r=>setTimeout(r,1200));
    const wn=document.getElementById('wname')||document.querySelector('#wn')||document.querySelector('.wn');
    return {wname:(wn?wn.textContent:'?').trim(), wId:window.__WPN.state().id};});
  console.log(JSON.stringify({before, after}));
}catch(e){ console.log('FATAL',String(e).slice(0,160)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

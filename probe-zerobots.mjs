import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8877, root=path.resolve('www');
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
  p.on('pageerror',e=>errs.push(String(e.message).slice(0,120)));
  p.on('console',m=>{ if(m.type()==='error') errs.push('console: '+String(m.text()).slice(0,120)); });
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:90000});
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  const cfgDefault=await p.evaluate(()=>({flowBots: (window.__MODES&&window.__MODES.state)?null:null}));
  await p.evaluate(async()=>{ await window.__START_MATCH('map_arena_saqr',{mode:'arena'}); });   // من غير bots خالص
  const t0=Date.now(); const tl=[];
  while(Date.now()-t0<62000){
    const s=await p.evaluate(()=>{try{const st=window.__MODES.state(); const bots=window.__BOTS?window.__BOTS():[];
      return {ph:st.phase,t:Math.round(st.elapsed/1000),bots:bots.length,players:st.players,alive:st.alive,teams:(st.teams||[]).length};}catch(e){return {err:String(e).slice(0,80)}}});
    tl.push({ms:Date.now()-t0,...s});
    await sleep(10000);
  }
  console.log(JSON.stringify({cfgDefault, timeline:tl, errors:errs.slice(0,6), errCount:errs.length}));
}catch(e){ console.log('FATAL',String(e).slice(0,160), JSON.stringify(errs.slice(0,4))); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

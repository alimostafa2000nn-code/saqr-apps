import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8877, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:150000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=412,915']});
const p=await b.newPage(); await p.setViewport({width:412,height:915});
const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,100)));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const out={seq:[]};
try{
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'load',timeout:60000});
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  await p.evaluate(async()=>await Promise.race([window.__START_MATCH('map_arena_yard',{mode:'arena',bots:1,lobbySeconds:3,countdown:0}),new Promise(r=>setTimeout(r,50000))]));
  await sleep(5000);
  out.st0=await p.evaluate(()=>{ const s=window.__MODES.state(); return {phase:s.phase, mode:s.mode}; });
  out.flow=await p.evaluate(()=>{ try{ return JSON.stringify(window.__MODES.flowStart()).slice(0,120); }catch(e){ return 'E:'+String(e).slice(0,80); } });
  let last='';
  for(let i=0;i<44;i++){
    await sleep(700);
    const s=await p.evaluate(()=>{ const st=window.__MODES.state(); const L=window.__MODES.lobbyState?window.__MODES.lobbyState():null;
      const lo=(window.__LOADOUT&&window.__LOADOUT.state)?window.__LOADOUT.state():null;
      return { ph:st.phase, mode:st.mode, left:L?Math.round(L.left):-1, loOpen:lo?!!lo.open:false, sel:lo?lo.sel:'' }; });
    const k=s.ph+'/'+s.loOpen;
    if(k!==last){ out.seq.push({t:i, ...s}); last=k; }
    if(s.ph==='loadout'&&s.loOpen){ try{ await p.screenshot({path:'/downloads/arena-loadout-412x915.png'}); out.shot=true; }catch(e){} }
    if(s.ph==='live'||s.ph==='countdown'){ if(s.ph==='live'){ out.final=s; break; } }
  }
  out.final=out.final||await p.evaluate(()=>{ const st=window.__MODES.state(); return {phase:st.phase, mode:st.mode}; });
}catch(e){ out.err=String(e).slice(0,150); }
finally{ out.errs=errs.slice(0,2); console.log(JSON.stringify(out).slice(0,1400)); try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

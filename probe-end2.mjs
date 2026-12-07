import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8869, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:240000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=412,915']});
const out={samples:[]};
try{
  const p=await b.newPage(); await p.setViewport({width:412,height:915});
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:90000});
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  await p.evaluate(async()=>{ window.__START_MATCH('map_classic_falcon',{mode:'classic',bots:15,botSide:'both'}); });
  for(let i=0;i<10;i++){
    const s=await p.evaluate(()=>{const st=window.__MODES.state();return {phase:st.phase,timeLeft:st.timeLeft,players:st.players.length,teams:st.teams.length,alive:st.teams.map(t=>t.alive),cfgPlayers:st.cfg&&st.cfg.playerCount,bots:window.__BOTSOBJ().length};});
    out.samples.push({t:Date.now(),...s});
    if(s.phase==='over'||s.phase==='result') break;
    await sleep(500);
  }
}catch(e){ out.fatal=String(e).slice(0,200); }
finally{ const t0=out.samples[0]&&out.samples[0].t; out.rel=out.samples.map(s=>({ms:s.t-t0,phase:s.phase,timeLeft:s.timeLeft,players:s.players,teams:s.teams,alive:s.alive,cfgPlayers:s.cfgPlayers,bots:s.bots})); console.log(JSON.stringify({rel:out.rel,fatal:out.fatal})); try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

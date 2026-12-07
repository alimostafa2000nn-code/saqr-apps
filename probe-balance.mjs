import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8871, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const MAP=process.argv[2]||'map_arena_saqr', MODE=process.argv[3]||'arena', BOTS=+(process.argv[4]||15), CAP=+(process.argv[5]||105);
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:240000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=412,915']});
const out={samples:[]};
try{
  const p=await b.newPage(); await p.setViewport({width:412,height:915});
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:90000});
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  await p.evaluate((m,md,n)=>{ window.__START_MATCH(m,{mode:md,bots:n,botSide:'both'}); }, MAP, MODE, BOTS);
  const t0=Date.now();
  while(Date.now()-t0 < CAP*1000){
    const s=await p.evaluate(()=>{try{const st=window.__MODES.state();
      const kills=(st.teams||[]).reduce((a,t)=>a+(t.kills||0),0);
      return {phase:st.phase,timeLeft:Math.round(st.timeLeft),elapsed:+st.elapsed.toFixed(1),teams:(st.teams||[]).length,
        alive:st.alive,players:st.players,kills,res:st.result?{win:st.result.winner,reason:st.result.reason}:null};}catch(e){return {err:String(e).slice(0,80)}}});
    out.samples.push({ms:Date.now()-t0,...s});
    if(s.phase==='over') break;
    await sleep(3000);
  }
}catch(e){ out.fatal=String(e).slice(0,200); }
finally{
  const live=out.samples.filter(s=>s.phase==='live');
  const firstLive=live[0], last=out.samples[out.samples.length-1];
  console.log(JSON.stringify({map:MAP,mode:MODE,bots:BOTS,
    liveAt:firstLive?firstLive.ms:null, lastMs:last&&last.ms, lastPhase:last&&last.phase,
    durationLiveMs: firstLive&&last? last.ms-firstLive.ms : null,
    killsAtEnd: last&&last.kills, teams: last&&last.teams, alive: last&&last.alive, players: last&&last.players, res:last&&last.res,
    tail: out.samples.slice(-4)}, null, 1));
  try{await b.close();}catch(e){} try{srv.close();}catch(e){}
}

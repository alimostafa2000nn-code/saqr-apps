import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8875, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:240000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=412,915']});
const CAP=+(process.argv[2]||85), NB=+(process.argv[3]||15);
try{
  const p=await b.newPage(); await p.setViewport({width:412,height:915});
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:90000});
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  await p.evaluate(async(NBP)=>{ await window.__START_MATCH('map_arena_saqr',{mode:'arena',bots:NBP,botSide:'both'}); });
  const t0=Date.now(); const tl=[];
  while(Date.now()-t0 < CAP*1000){
    const s=await p.evaluate(()=>{try{const st=window.__MODES.state(); const bots=window.__BOTS?window.__BOTS():[];
      const alive=bots.filter(x=>x.vis).length; const hist={}; for(const x of bots) if(x.vis) hist[x.team]=(hist[x.team]||0)+1;
      const tk=(st.teams||[]).reduce((a,t)=>a+(t.kills||0),0);
      return {ph:st.phase,t:Math.round(st.elapsed/1000),aliveBots:alive,teamKills:tk,teams:(st.teams||[]).length,aliveHist:hist};}catch(e){return {err:String(e).slice(0,60)}}});
    tl.push({ms:Date.now()-t0,...s});
    if(s.ph==='over') break;
    await sleep(4000);
  }
  console.log(JSON.stringify(tl,null,0).replace(/\},\{/g,'},\n{'));
}catch(e){ console.log('FATAL',String(e).slice(0,200)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8870, root=path.resolve('www');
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
  const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,100)));
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:90000});
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  await p.evaluate(()=>{ window.__START_MATCH('map_classic_falcon',{mode:'classic',bots:15,botSide:'both'}); });
  const t0=Date.now();
  let firstLive=null;
  while(Date.now()-t0<95000){
    let s=null;
    try{ s=await p.evaluate(()=>{const st=window.__MODES.state();return {phase:st.phase,timeLeft:st.timeLeft,alive:st.teams.map(t=>t.alive),teams:st.teams.length,bots:window.__BOTSOBJ().length,res:st.result?(st.result.rank!=null?st.result.rank:'yes'):null};}); }catch(e){ out.diedAt=Date.now()-t0; break; }
    if(s.phase==='live'&&firstLive===null) firstLive=Date.now()-t0;
    out.samples.push({s:Math.round((Date.now()-t0)/1000),...s});
    if(s.phase!=='live'&&firstLive!==null) break;
    await sleep(5000);
  }
  out.firstLiveSec=firstLive?Math.round(firstLive/1000):null;
  out.last=out.samples[out.samples.length-1];
  out.calls=await p.evaluate(()=>{const c=window.__CALLS();return {calls:c.calls,tris:c.tris,meshes:c.meshes};}).catch(()=>null);
  out.errs=errs.slice(0,2);
}catch(e){ out.fatal=String(e).slice(0,160); }
finally{ console.log(JSON.stringify({firstLiveSec:out.firstLiveSec,diedAt:out.diedAt,last:out.last,calls:out.calls,errs:out.errs,fatal:out.fatal,timeline:out.samples.filter((x,i)=>i%4===0).map(x=>x.s+':'+x.phase+'/'+x.timeLeft+'/'+JSON.stringify(x.alive))})); try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8871, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:150000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=412,915']});
const p=await b.newPage(); p.setDefaultTimeout(120000); await p.setViewport({width:412,height:915});
const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,120)));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const out={seq:[]};
try{
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'load',timeout:60000});
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  await p.evaluate(async()=>await Promise.race([window.__START_MATCH('map_classic_falcon',{bots:2,lobbySeconds:3}),new Promise(r=>setTimeout(r,50000))]));
  await sleep(4000);
  out.flow=await p.evaluate(()=>{ try{ return {ok:true, r:JSON.stringify(window.__MODES.flowStart()).slice(0,140)}; }catch(e){ return {err:String(e).slice(0,100)}; } });
  let last='';
  for(let i=0;i<40;i++){
    await sleep(700);
    const s=await p.evaluate(()=>{ const bx=document.getElementById('mqd-shapes');
      const d=(window.__DESC&&window.__DESC.state)?window.__DESC.state():null;
      const m=(window.__MODES&&window.__MODES.state)?window.__MODES.state():null;
      return { mp:(m&&m.phase)||'?', dp:(d&&d.phase)||'?', sh:bx?getComputedStyle(bx).display:'none',
        n:bx?bx.querySelectorAll('.shp svg').length:0 }; });
    const key=s.mp+'/'+s.dp+'/'+s.sh+'/'+s.n;
    if(key!==last){ out.seq.push({t:i, ...s}); last=key; }
    if(s.sh!=='none'&&s.n===4){ try{ await p.screenshot({path:'/downloads/flow-plane-412x915.png', clip:{x:0,y:0,width:412,height:210}}); out.shot=true; }catch(e){} break; }
  }
}catch(e){ out.err=String(e).slice(0,160); }
finally{ out.errs=errs.slice(0,3); console.log(JSON.stringify(out).slice(0,1500)); try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

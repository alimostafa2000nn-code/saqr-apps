import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8867, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:150000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=412,915']});
const p=await b.newPage(); await p.setViewport({width:412,height:915});
const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,120)));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const out={};
try{
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'load',timeout:60000});
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  await p.evaluate(async()=>await Promise.race([window.__START_MATCH('map_classic_falcon',{bots:4}),new Promise(r=>setTimeout(r,70000))]));
  let seen=null;
  for(let i=0;i<40;i++){
    await sleep(1000);
    const s=await p.evaluate(()=>{ const bx=document.getElementById('mqd-shapes'); const st=window.__DESC&&window.__DESC.state?window.__DESC.state():null;
      return { disp:bx?getComputedStyle(bx).display:'none', phase:st?st.phase:'?', n:bx?bx.querySelectorAll('.shp svg').length:0 }; });
    if(i%6===0) out['t'+i]=s;
    if(s.disp!=='none'&&s.n===4){ seen=s; out.seenAt=i+1; break; }
  }
  out.seen=seen;
  if(seen){
    out.shapes=await p.evaluate(()=>{ const bx=document.getElementById('mqd-shapes'); const r=bx.getBoundingClientRect();
      return { rect:[Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height)],
        items:[...bx.querySelectorAll('.shp')].map(s=>{ const v=s.querySelector('svg'); const q=v.getBoundingClientRect(); const pa=v.querySelector('path');
          return { on:s.className.indexOf('on')>=0, w:Math.round(q.width), h:Math.round(q.height), d:(pa?pa.getAttribute('d'):'').length, fill:getComputedStyle(v).fill }; }) }; });
    try{ await p.screenshot({path:'/downloads/plane-icons-412x915.png', clip:{x:0,y:0,width:412,height:200}}); out.shot=true; }catch(e){ out.shotErr=String(e).slice(0,70); }
  }
}catch(e){ out.err=String(e).slice(0,180); }
finally{ out.errs=errs.slice(0,3); console.log(JSON.stringify(out)); try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

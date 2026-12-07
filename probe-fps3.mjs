import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8863, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:240000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=412,915']});
const out={runs:[]};
const RAF=(ms)=>`new Promise(res=>{let n=0;const t0=performance.now();const step=()=>{n++;const d=performance.now()-t0;if(d<${ms})requestAnimationFrame(step);else res({frames:n,ms:+d.toFixed(0),fps:+(n*1000/d).toFixed(1)})};requestAnimationFrame(step)})`;
async function win(p,label){
  await p.evaluate(()=>{ try{ window.__PERF.reset(); }catch(e){} });
  const raf=await p.evaluate(RAF(4000));
  const st=await p.evaluate(()=>({s:window.__PERF.state(),c:window.__CALLS()}));
  const s=st.s;
  out.runs.push({label,rafFps:raf.fps,frames:raf.frames,perfFps:s.fps,p50:s.p50,p95:s.p95,
    stage:s.stage,scale:s.scale,post:s.post,calls:s.calls,tris:s.tris,meshes:st.c.meshes,
    tex:s.textures,geo:s.geometries,heap:s.heapMB,canvas:(()=>{try{const c=document.querySelector('canvas');return [c.width,c.height];}catch(e){return null}})()});
  fs.writeFileSync('/tmp/fps3-partial.json',JSON.stringify(out,null,1));
}
try{
  const p=await b.newPage(); await p.setViewport({width:412,height:915});
  const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,120)));
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:90000});
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  const dev=await p.evaluate(()=>window.__PERF.state().device);
  out.device={gpu:dev&&dev.gpu,weak:dev&&dev.weak,cores:navigator.hardwareConcurrency};
  // ٤ بوتات — نفس رقم الفريق المرجعي
  await p.evaluate(async()=>await Promise.race([window.__START_MATCH('map_classic_falcon',{mode:'classic',bots:4,botSide:'both'}),new Promise(r=>setTimeout(r,60000))]));
  await sleep(5000); await win(p,'bots4-412x915');
  try{ out.split4=await p.evaluate(()=>window.__CALLSPLIT()); }catch(e){}
  // ٢٠ بوت
  await p.evaluate(async()=>await Promise.race([window.__START_MATCH('map_classic_falcon',{mode:'classic',bots:20,botSide:'both'}),new Promise(r=>setTimeout(r,60000))]));
  await sleep(5000); await win(p,'bots20-412x915');
  try{ out.split20=await p.evaluate(()=>window.__CALLSPLIT()); }catch(e){}
  // نفس المشهد على كانفس ١٢٨×١٢٨ — نفصل تكلفة الـJS/المشهد عن تكلفة الرسم بالبكسل
  try{
    out.tiny=await p.evaluate(()=>{const c=document.querySelector('canvas');const w0=c.width,h0=c.height;c.width=128;c.height=128;return {before:[w0,h0],after:[c.width,c.height]};});
    await sleep(3000); await win(p,'bots20-128x128');
  }catch(e){ out.tinyErr=String(e).slice(0,100); }
  out.errs=errs.slice(0,3);
}catch(e){ out.fatal=String(e).slice(0,200); }
finally{
  fs.writeFileSync('/tmp/fps3.json',JSON.stringify(out,null,1));
  console.log(JSON.stringify(out));
  try{await b.close();}catch(e){} try{srv.close();}catch(e){}
}

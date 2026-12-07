import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8862, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const W=412,H=915;
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:240000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader',`--window-size=${W},${H}`]});
const out={runs:[]};
const RAF=(ms)=>`new Promise(res=>{let n=0;const t0=performance.now();const step=()=>{n++;const d=performance.now()-t0;if(d<${ms})requestAnimationFrame(step);else res({frames:n,ms:+d.toFixed(0),fps:+(n*1000/d).toFixed(1)})};requestAnimationFrame(step)})`;
async function run(p,label,n,ms){
  try{
    if(n!==null){ await p.evaluate(async(n)=>await Promise.race([window.__START_MATCH('map_classic_falcon',{mode:'classic',bots:n,botSide:'both'}),new Promise(r=>setTimeout(r,60000))]),n); }
    await sleep(6000);
    await p.evaluate(()=>{ try{ window.__PERF.reset(); }catch(e){} });
    const raf=await p.evaluate(RAF(ms));
    const st=await p.evaluate(()=>({s:window.__PERF.state(),c:window.__CALLS()}));
    const s=st.s;
    out.runs.push({label,bots:n,rafFps:raf.fps,rafFrames:raf.frames,
      perfFps:s.fps,p50:s.p50,p95:s.p95,hist:s.hist,stage:s.stage,scale:s.scale,post:s.post,
      calls:s.calls,tris:s.tris,meshes:st.c.meshes,tex:s.textures,geo:s.geometries,heap:s.heapMB,
      device:s.device&&s.device.gpu?s.device.gpu.slice(0,60):null,weak:s.device&&s.device.weak});
    fs.writeFileSync('/tmp/fps2-partial.json',JSON.stringify(out,null,1));
  }catch(e){ out.runs.push({label,err:String(e).slice(0,120)}); }
}
try{
  const p=await b.newPage(); await p.setViewport({width:W,height:H});
  const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,120)));
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'load',timeout:60000});
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  await sleep(4000);
  await p.evaluate(()=>{ try{ window.__PERF.reset(); }catch(e){} });
  const bootRaf=await p.evaluate(RAF(3000));
  const bootSt=await p.evaluate(()=>window.__PERF.state());
  out.boot={rafFps:bootRaf.fps,p50:bootSt.p50,calls:bootSt.calls,tris:bootSt.tris,device:bootSt.device&&bootSt.device.gpu,weak:bootSt.device&&bootSt.device.weak,stage:bootSt.stage};
  for(const n of [0,4,8,12,20]) await run(p,'bots'+n,n,4000);
  // fill-rate test at 20 bots: halve the canvas backing store
  try{
    out.half=await p.evaluate(()=>{const c=document.querySelector('canvas');const w0=c.width,h0=c.height;c.width=Math.round(w0/2);c.height=Math.round(h0/2);return {before:[w0,h0],after:[c.width,c.height]};});
    await sleep(3000);
    await p.evaluate(()=>{ try{ window.__PERF.reset(); }catch(e){} });
    const hr=await p.evaluate(RAF(4000));
    const hs=await p.evaluate(()=>window.__PERF.state());
    out.halfRun={rafFps:hr.fps,p50:hs.p50,calls:hs.calls,tris:hs.tris,stage:hs.stage,scale:hs.scale};
  }catch(e){ out.halfErr=String(e).slice(0,100); }
  out.errs=errs.slice(0,3);
}catch(e){ out.fatal=String(e).slice(0,200); }
finally{
  fs.writeFileSync('/tmp/fps2.json',JSON.stringify(out,null,1));
  console.log(JSON.stringify(out));
  try{await b.close();}catch(e){} try{srv.close();}catch(e){}
}

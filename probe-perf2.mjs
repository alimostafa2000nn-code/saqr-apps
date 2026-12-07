import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8864, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:240000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=412,915']});
const out={};
const sample=async(p,ms)=>{ const s=[]; const t0=Date.now();
  while(Date.now()-t0<ms){ s.push(await p.evaluate(()=>{const c=window.__CALLS();let bots=-1;try{bots=window.__BOTSOBJ().length}catch(e){} return {calls:c.calls,tris:c.tris,meshes:c.meshes,bots};})); await sleep(200);} return s; };
const med=a=>{const x=a.slice().sort((p,q)=>p-q);return x.length?x[(x.length/2)|0]:null};
try{
  const p=await b.newPage(); await p.setViewport({width:412,height:915});
  const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,120)));
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:90000});
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  out.vehKeys=await p.evaluate(()=>{try{return Object.keys(window.__VEH||{})}catch(e){return 'E'}});
  out.botGuns=await p.evaluate(()=>{try{return window.__PLAYLOG?Object.keys(window.__SFX||{}).slice(0,20):'no' }catch(e){return 'E'}});
  for(const n of [4,20]){
    await p.evaluate(async(n)=>await Promise.race([window.__START_MATCH('map_classic_falcon',{mode:'classic',bots:n,botSide:'both'}),new Promise(r=>setTimeout(r,60000))]),n);
    await sleep(6000);
    const s=await sample(p,3000);
    out['bots'+n]={n:s.length,botsLive:med(s.map(x=>x.bots)),callsMed:med(s.map(x=>x.calls)),callsMin:Math.min(...s.map(x=>x.calls)),callsMax:Math.max(...s.map(x=>x.calls)),
      trisMed:med(s.map(x=>x.tris)),trisMin:Math.min(...s.map(x=>x.tris)),trisMax:Math.max(...s.map(x=>x.tris)),meshes:med(s.map(x=>x.meshes))};
    fs.writeFileSync('/tmp/perf4-partial.json',JSON.stringify(out,null,1));
  }
  // مجسمات الدبابة/المدرعة/المدفع: عدد المثلثات الحقيقي
  out.vehTris=await p.evaluate(()=>{
    const res={};
    try{
      const V=window.__VEH;
      for(const kind of ['tank','apc','cannon']){
        try{
          let m=null;
          if(V&&typeof V.spawn==='function') m=V.spawn(kind,0,0);
          else if(V&&typeof V.makeMesh==='function') m=V.makeMesh(kind);
          if(!m) { res[kind]='no hook'; continue; }
          let tris=0,meshes=0; const root=m.mesh||m;
          root.traverse(o=>{ if(o.isMesh){meshes++; const g=o.geometry; tris+= g.index? g.index.count/3 : (g.attributes.position? g.attributes.position.count/3:0);} });
          res[kind]={tris:Math.round(tris),meshes};
        }catch(e){ res[kind]='E:'+String(e).slice(0,60); }
      }
    }catch(e){ res.err=String(e).slice(0,80); }
    return res;
  });
  out.errs=errs.slice(0,3);
}catch(e){ out.fatal=String(e).slice(0,200); }
finally{
  fs.writeFileSync('/tmp/perf4.json',JSON.stringify(out,null,1));
  console.log(JSON.stringify(out));
  try{await b.close();}catch(e){} try{srv.close();}catch(e){}
}

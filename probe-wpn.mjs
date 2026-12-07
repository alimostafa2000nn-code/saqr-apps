import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8873, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:180000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=412,915']});
const p=await b.newPage(); await p.setViewport({width:412,height:915});
const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,100)));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const out={};
try{
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'load',timeout:60000});
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  await p.evaluate(async()=>await Promise.race([window.__START_MATCH('map_classic_falcon',{bots:2}),new Promise(r=>setTimeout(r,50000))]));
  await sleep(6000);
  out.res=await p.evaluate(async()=>{
    const W=window.__WPN; if(!W) return {err:'no __WPN'};
    const ids=window.__LOADOUT && window.__LOADOUT.list ? window.__LOADOUT.list() : [];
    const ok=[], bad=[];
    for(const id of ids){
      try{
        const r=W.takeWeapon(id);
        const st=W.equip(0);
        const slot=(st&&st.slots&&st.slots[0])||(st&&st.slot0)||null;
        if(r===false||r==null||!slot) bad.push({id, r:String(r).slice(0,40), slot:String(slot).slice(0,40)});
        else ok.push(id);
      }catch(e){ bad.push({id, err:String(e).slice(0,60)}); }
      await new Promise(r=>setTimeout(r,20));
    }
    return { n:ids.length, okN:ok.length, badN:bad.length, bad:bad.slice(0,12), sample:ok.slice(0,5) };
  });
}catch(e){ out.err=String(e).slice(0,150); }
finally{ out.errs=errs.slice(0,2); console.log(JSON.stringify(out).slice(0,1200)); try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

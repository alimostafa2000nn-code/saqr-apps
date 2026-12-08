// probe-opacity.mjs — مين بيبني ماتيريال بـopacity غير معرّف؟ (اسم الأوبجكت والماتيريال + ستاك)
import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=9200+Math.floor(Math.random()*60), root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:150000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=915,412']});
try{
  const p=await b.newPage(); await p.setViewport({width:915,height:412,hasTouch:true,isMobile:true});
  await p.evaluateOnNewDocument(()=>{
    try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));localStorage.setItem('maydan_view','tps');}catch(e){}
    const ow=console.warn;
    console.warn=function(...a){ try{ if(String(a[0]).includes("'opacity' has value of undefined")){ window.__OPW=window.__OPW||[]; if(window.__OPW.length<6) window.__OPW.push(new Error().stack.split('\n').slice(1,5).join(' <- ')); } }catch(e){} return ow.apply(console,a); };
  });
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:50000});
  await p.waitForFunction('window.__START_MATCH',{timeout:50000,polling:300});
  await p.evaluate(async()=>{ try{window.__GFXSET&&window.__GFXSET('low')}catch(e){} try{await window.__START_MATCH('map_classic_falcon',{players:1,bots:8});}catch(e){} });
  await p.waitForFunction('window.__CHARS!==null',{timeout:90000,polling:400});
  await sleep(2500);
  const r=await p.evaluate(()=>JSON.stringify((()=>{
    const out={warnStacks:(window.__OPW||[]).slice(0,3), bad:[], nObj:0};
    try{ window.__WS.traverse(o=>{ out.nObj++;
      const ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];
      for(const m of ms){ if(!m) continue; if(m.opacity===undefined||Number.isNaN(m.opacity)){
        if(out.bad.length<12) out.bad.push({obj:o.name||o.type, mat:m.name||m.type, type:m.type, transparent:m.transparent, col:(m.color&&m.color.getHexString)?m.color.getHexString():null});
      } }
    }); }catch(e){ out.err=String(e).slice(0,120); }
    out.nBad=out.bad.length;
    return out; })()));
  console.log('OPACITY', r);
} finally { await b.close(); srv.close(); }

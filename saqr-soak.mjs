// سوك تست: بيقيس RSS الحقيقي + عدد الفريمات، مش JS heap بس.
// node saqr-soak.mjs 8837 map_classic_falcon 8 180
import http from 'http'; import fs from 'fs'; import path from 'path'; import { execSync } from 'child_process';
import puppeteer from 'puppeteer-core';

const PORT=Number(process.argv[2]||8837), MAP=process.argv[3]||'map_classic_falcon';
const BOTS=Number(process.argv[4]||8), SECS=Number(process.argv[5]||180);
const root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.glb':'model/gltf-binary','.woff2':'font/woff2','.jpg':'image/jpeg','.hdr':'application/octet-stream','.ogg':'audio/ogg'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/')u='/index.html';const f=path.join(root,u);fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end('x');return}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})});
await new Promise(res=>srv.listen(PORT,res));

// مجموع RSS لكل عمليات كروم (الـrenderer هو اللي بيموت، مش الـbrowser)
function chromeRssMB(){
  try{
    const out=execSync("ps -eo rss,comm --no-headers",{encoding:'utf8'});
    let kb=0, n=0;
    for(const line of out.split('\n')){ const [rss,comm]=line.trim().split(/\s+/); if(comm && /chrom/i.test(comm)){ kb+=Number(rss)||0; n++; } }
    return { rssMB:+(kb/1024).toFixed(0), procs:n };
  }catch(e){ return {rssMB:-1,procs:-1}; }
}

const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:300000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=900,500']});
const p=await b.newPage(); const errs=[];
p.on('pageerror',e=>errs.push('pageerror '+String(e).slice(0,80)));
p.on('error',e=>errs.push('CRASH '+String(e).slice(0,60)));
try{
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}))}catch(e){}});
  const t0=Date.now();
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'load',timeout:60000});
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  console.log('boot', ((Date.now()-t0)/1000).toFixed(1)+'s');
  const st=await p.evaluate(async(m,n)=>await window.__START_MATCH(m,{bots:n}),MAP,BOTS);
  console.log('match', JSON.stringify(st));
  const samples=[];
  for(let t=0;t<SECS;t+=5){
    await new Promise(r=>setTimeout(r,5000));
    let s={t:t+5};
    try{
      const m=await p.metrics();
      const w=await p.evaluate(()=>({f:window.__FRAMES, c:window.__CALLS?window.__CALLS():null}));
      s.heapMB=+(m.JSHeapUsedSize/1048576).toFixed(1);
      s.frames=w.f; s.calls=w.c?w.c.calls:null; s.tex=w.c?w.c.tex:null; s.geo=w.c?w.c.geo:null;
    }catch(e){ s.dead=String(e).slice(0,60); }
    Object.assign(s, chromeRssMB());
    samples.push(s);
    console.log(JSON.stringify(s));
    if(s.dead) break;
  }
  console.log('errs', JSON.stringify(errs.slice(0,4)));
} finally { try{await b.close()}catch(e){} try{srv.close()}catch(e){} }

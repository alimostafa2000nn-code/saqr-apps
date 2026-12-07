import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8848, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:180000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=900,500']});
const p=await b.newPage(); await p.setViewport({width:900,height:500});
try{
await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'load',timeout:60000});
await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
const ft0=await p.evaluate(()=>window.__FT());
await p.evaluate(async()=>await Promise.race([window.__START_MATCH('map_classic_falcon',{bots:20}),new Promise(r=>setTimeout(r,90000))]));
await new Promise(r=>setTimeout(r,9000));
// 20 قراءة متتالية -> متوسط/وسيط/أقصى (فريمات مختلفة بتضم باسات مختلفة)
const samples=[]; for(let i=0;i<20;i++){ samples.push(await p.evaluate(()=>({c:window.__CALLS().calls,t:window.__CALLS().tris}))); await new Promise(r=>setTimeout(r,120)); }
const cs=samples.map(s=>s.c).sort((a,b)=>a-b);
const out=await p.evaluate(()=>({ft:window.__FT(), calls:window.__CALLS().calls, tris:window.__CALLS().tris}));
console.log(JSON.stringify({ftAtBoot:ft0, now:out, n:samples.length, min:cs[0], median:cs[(cs.length/2)|0], max:cs[cs.length-1],
  avg:Math.round(cs.reduce((a,b)=>a+b,0)/cs.length), distinct:[...new Set(cs)]}));
}finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

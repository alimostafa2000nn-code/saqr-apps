import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8844, MAP='map_classic_falcon', BOTS=4;
const W=Number(process.argv[2]||412), H=Number(process.argv[3]||915);
const root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:180000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader',`--window-size=${W},${H}`]});
const p=await b.newPage(); await p.setViewport({width:W,height:H});
const errs=[]; p.on('pageerror',e=>errs.push('pageerror: '+String(e).slice(0,160)));
try{
await p.evaluateOnNewDocument(()=>{try{
  localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));
  localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'load',timeout:60000});
await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
const start=await p.evaluate(async(m,n)=>await Promise.race([window.__START_MATCH(m,{bots:n}),new Promise(r=>setTimeout(()=>r('TIMEOUT'),90000))]),MAP,BOTS);
await new Promise(r=>setTimeout(r,10000));
const srcParams=fs.readFileSync('/downloads/dupes-scene-df264ff9.mjs','utf8').replace(/export function/g,'function').replace(/export const/g,'const');
await p.evaluate(srcParams+'; window.__DUPES=dupes; window.__REPORT=report;');
const out=await p.evaluate(()=>{
  const r={viewport:{w:innerWidth,h:innerHeight}, start:window.__MODES?window.__MODES.state().phase:null};
  const w=document.getElementById('li-wheel');
  if(w){ w.classList.add('on'); const b=w.getBoundingClientRect(); const hub=w.querySelector('.hub');
    r.wheel={w:Math.round(b.width),h:Math.round(b.height),left:Math.round(b.left),top:Math.round(b.top),
      pctWidth:+(b.width/innerWidth*100).toFixed(1), hub:hub?Math.round(hub.getBoundingClientRect().width):null};
    w.classList.remove('on'); }
  const rot=document.getElementById('rot-lock');
  r.rotLock = rot ? getComputedStyle(rot).display : 'none-elem';
  const sc=window.__DBG&&window.__DBG.scene;
  const pack=(l)=>({groups:l.length, meshes:l.reduce((s,x)=>s+x.count,0), saveable:l.reduce((s,x)=>s+x.count-1,0),
    top:l.slice(0,8).map(x=>({n:x.count, geo:x.name, mat:x.matName, tris:x.trisTotal}))});
  try{ r.uuid=pack(window.__DUPES(sc,{minCount:4,key:'uuid'})); }catch(e){ r.uuidErr=String(e).slice(0,120); }
  try{ r.params=pack(window.__DUPES(sc,{minCount:4,key:'params'})); }catch(e){ r.paramsErr=String(e).slice(0,120); }
  return r;});
await p.screenshot({path:`/downloads/dupes-${W}x${H}.png`});
console.log(JSON.stringify({start,out,errs:errs.slice(0,5)},null,1));
}finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

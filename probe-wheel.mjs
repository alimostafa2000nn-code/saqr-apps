import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8846, W=412, H=915, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:120000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader',`--window-size=${W},${H}`]});
const p=await b.newPage(); await p.setViewport({width:W,height:H});
try{
await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'load',timeout:60000});
await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
const r=await p.evaluate(()=>{
  const w=document.getElementById('li-wheel'); if(!w) return {err:'no #li-wheel'};
  w.classList.add('on');
  const names=['باندج','إسعاف','شنطة','حقنة','طاقة','مسكن','أدرينالين'];
  w.querySelectorAll('.sl').forEach(e=>e.remove());
  names.forEach((n,i)=>{ const a=(i*360/names.length)*Math.PI/180;
    const d=document.createElement('div'); d.className='sl'+(i===5?' no':'');
    d.style.left=(50+Math.sin(a)*37)+'%'; d.style.top=(50-Math.cos(a)*37)+'%';
    d.innerHTML='<b>'+n+'</b><i>'+(i===5?'×0':'×'+(i+1))+'</i>'; w.appendChild(d); });
  const hub=document.createElement('div'); hub.className='hub'; hub.innerHTML='<b>شنطة ٢</b><i>٦/٨</i>'; w.appendChild(hub);
  const rb=w.getBoundingClientRect(); const hb=hub.getBoundingClientRect();
  const sls=[...w.querySelectorAll('.sl')].map(e=>{const q=e.getBoundingClientRect();return {w:Math.round(q.width),h:Math.round(q.height)};});
  // تداخل؟ مسافة مركز كل سلوت عن مركز العجلة
  const cx=rb.left+rb.width/2, cy=rb.top+rb.height/2;
  const dist=[...w.querySelectorAll('.sl')].map(e=>{const q=e.getBoundingClientRect();
    return Math.round(Math.hypot(q.left+q.width/2-cx, q.top+q.height/2-cy));});
  return {wheel:{w:Math.round(rb.width),pct:+(rb.width/innerWidth*100).toFixed(1)}, hub:{w:Math.round(hb.width),h:Math.round(hb.height)},
    slot0:sls[0], slotMax:Math.max(...sls.map(s=>s.w)), dist, hubR:Math.round(hb.width/2)};
});
await p.screenshot({path:'/downloads/wheel-412x915.png'});
console.log(JSON.stringify(r));
}finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

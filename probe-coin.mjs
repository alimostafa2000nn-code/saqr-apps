import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8899, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:240000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=412,915']});
const errs=[];
const dump=()=>{
  const chip=document.querySelector('#eco-chip');
  const cs=chip?getComputedStyle(chip):null;
  const out={noShop:(window.__ECO&&typeof window.__ECO.noShop==='function')?window.__ECO.noShop():'NO_FN',
    ecoKeys:window.__ECO?Object.keys(window.__ECO).slice(0,12):null,
    chip:chip?{display:cs.display,visibility:cs.visibility,opacity:cs.opacity,rect:(()=>{const r=chip.getBoundingClientRect();return [Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)];})(),text:(chip.textContent||'').trim().slice(0,60),html:(chip.innerHTML||'').slice(0,180)}:null,
    topleft:[]};
  document.querySelectorAll('*').forEach(e=>{const c=getComputedStyle(e); if(c.position!=='fixed'&&c.position!=='absolute')return;
    const r=e.getBoundingClientRect(); if(r.width===0||r.height===0)return; if(r.left>240||r.top>200)return;
    if(c.display==='none'||c.visibility==='hidden'||+c.opacity===0)return;
    if(e.children.length>0 && e.textContent.trim().length===0 && !e.id)return;
    out.topleft.push({tag:e.tagName.toLowerCase(),id:e.id||null,cls:(e.className&&String(e.className).slice(0,28))||null,text:(e.textContent||'').trim().replace(/\s+/g,' ').slice(0,26),rect:[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)],z:c.zIndex,op:c.opacity});});
  out.topleft=out.topleft.slice(0,14);
  return out;
};

const scan=()=>{
  const hits=[]; document.querySelectorAll('*').forEach(e=>{const t=(e.textContent||'').trim(); if(e.children.length)return; if(/1000|١٠٠٠|1,000/.test(t)){const c=getComputedStyle(e); const r=e.getBoundingClientRect(); hits.push({tag:e.tagName.toLowerCase(),id:e.id||null,cls:String(e.className||'').slice(0,20),text:t.slice(0,20),disp:c.display,op:c.opacity,rect:[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)],parent:e.parentElement?(e.parentElement.id||String(e.parentElement.className||'').slice(0,16)):null});}});
  const coin=[...document.querySelectorAll('img,svg,i,span,div')].filter(e=>{const t=(e.textContent||'')+((e.getAttribute&&e.getAttribute('src'))||''); return /coin|money|🪙|\u{1FA99}/u.test(t);}).slice(0,6).map(e=>({tag:e.tagName.toLowerCase(),id:e.id||null,cls:String(e.className||'').slice(0,20),text:(e.textContent||'').slice(0,16),src:(e.getAttribute&&e.getAttribute('src')||'').slice(0,40)}));
  return {hits,coin};
};

try{
  const p=await b.newPage(); await p.setViewport({width:412,height:915,hasTouch:true,isMobile:true});
  p.on('pageerror',e=>errs.push(String(e.message).slice(0,120)));
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:90000});
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  await sleep(2500);
  const lobby=await p.evaluate(dump); const lobbyScan=await p.evaluate(scan);
  fs.writeFileSync('/tmp/eco-lobby.png',Buffer.from(await p.screenshot({encoding:'base64'}),'base64'));
  await p.evaluate(async()=>{ await window.__START_MATCH('map_arena_saqr',{mode:'arena',bots:0,level:1}); await new Promise(r=>setTimeout(r,2000)); });
  await sleep(2500);
  const match=await p.evaluate(dump); const matchScan=await p.evaluate(scan);
  fs.writeFileSync('/tmp/eco-match.png',Buffer.from(await p.screenshot({encoding:'base64'}),'base64'));
  console.log(JSON.stringify({lobbyScan,matchScan,errors:errs.slice(0,2)},null,1));
}catch(e){ console.log('FATAL',String(e).slice(0,200)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

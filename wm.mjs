import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const W=+(process.argv[2]||915), H=+(process.argv[3]||412), PORT=+(process.argv[4]||8881), TAG=process.argv[5]||'wm';
const srv = http.createServer((q,r)=>{let u=q.url.split('?')[0];let p=path.join('www',u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end();}else{r.writeHead(200);r.end(d);}});}).listen(PORT);
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
try{
const pg = await b.newPage(); pg.on('error',e=>console.error('CRASH',e&&e.message));
pg.on('pageerror',e=>console.log('PAGEERR',String(e.message).slice(0,200)));
await pg.setViewport({width:W,height:H,hasTouch:true,isMobile:true,deviceScaleFactor:2});
await pg.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({step:0,done:true}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true}));}catch(e){}});
await pg.goto(`http://localhost:${PORT}/?touch`,{waitUntil:'domcontentloaded',timeout:90000});
await pg.waitForFunction("window.__START_MATCH",{timeout:90000});
await pg.evaluate(()=>{__MENU.setPlayer({name:'علي'});__MENU.setCfg({map:'map_classic_falcon',bots:4});__MENU.startMatch();});
await new Promise(r=>setTimeout(r,11000));
const pre = await pg.evaluate(()=>{const e=document.getElementById('li-wheel');const cs=e?getComputedStyle(e):null;const h=document.querySelector('#li-wheel .hub');return {has:!!e, cssW:cs&&cs.width, cssH:cs&&cs.height, disp:cs&&cs.display, hubCss:h&&getComputedStyle(h).width};});
console.log('PRE',JSON.stringify(pre));
// open wheel through the module registry if reachable, else real tap on #li-med
const how = await pg.evaluate(()=>{
  const btn=document.getElementById('li-med');
  if(!btn) return 'no-btn';
  const r=btn.getBoundingClientRect();
  const o={bubbles:true,cancelable:true,clientX:r.left+r.width/2,clientY:r.top+r.height/2,pointerId:1,pointerType:'touch',isPrimary:true,button:0};
  btn.dispatchEvent(new PointerEvent('pointerdown',o)); btn.dispatchEvent(new PointerEvent('pointerup',o)); btn.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:o.clientX,clientY:o.clientY}));
  return 'tapped';
});
await new Promise(r=>setTimeout(r,700));
const out = await pg.evaluate(()=>{
  const g=(window.__REG&&window.__REG.get)||null;
  const rect=el=>{const r=el.getBoundingClientRect();return {x:+r.left.toFixed(1),y:+r.top.toFixed(1),w:+r.width.toFixed(1),h:+r.height.toFixed(1)};};
  const w=document.getElementById('li-wheel');
  const res={vw:innerWidth,vh:innerHeight,open:!!w&&w.classList.contains('on')};
  if(w){res.wheel=rect(w); res.cls=w.className; const h=w.querySelector('.hub'); if(h)res.hub=rect(h);
    const sl=[...w.querySelectorAll('.sl')].map(rect); if(sl.length){res.slots=sl.length; const x0=Math.min(...sl.map(s=>s.x)),y0=Math.min(...sl.map(s=>s.y)),x1=Math.max(...sl.map(s=>s.x+s.w)),y1=Math.max(...sl.map(s=>s.y+s.h)); res.slotsBox={x:+x0.toFixed(1),y:+y0.toFixed(1),w:+(x1-x0).toFixed(1),h:+(y1-y0).toFixed(1)};}
  }
  return res;
});
console.log('OUT',JSON.stringify(out));
await pg.screenshot({path:`/downloads/${TAG}.png`});
} finally { await b.close(); srv.close(); }

import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const srv = http.createServer((q,r)=>{let u=q.url.split('?')[0];let p=path.join('www',u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end();}else{r.writeHead(200);r.end(d);}});}).listen(8892);
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
try{
for (const [W,H,tag] of [[915,412,'wm-a']]) {
  const pg = await b.newPage(); pg.on('error',e=>console.error('CRASH',e&&e.message));
  await pg.setViewport({width:W,height:H,hasTouch:true,isMobile:true,deviceScaleFactor:2});
  await pg.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({step:0,done:true}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true}));}catch(e){}});
  await pg.goto('http://localhost:8892/?touch',{waitUntil:'domcontentloaded',timeout:90000});
  await pg.waitForFunction("window.__START_MATCH && window.__LI",{timeout:90000});
  await pg.evaluate(()=>{__MENU.setPlayer({name:'علي'});__MENU.setCfg({map:'map_classic_falcon',bots:4});__MENU.startMatch();});
  await new Promise(r=>setTimeout(r,11000));
  const out = await pg.evaluate(()=>{
    try{ __LI.addItem('bandage',3); __LI.addItem('firstaid',1); __LI.addItem('medkit',1); __LI.addItem('injection',2); }catch(e){}
    const n = __LI.wheelOpen(true);
    const rect=el=>{const r=el.getBoundingClientRect();return {x:+r.left.toFixed(1),y:+r.top.toFixed(1),w:+r.width.toFixed(1),h:+r.height.toFixed(1)};};
    const w=document.getElementById('li-wheel');
    const res={vw:innerWidth,vh:innerHeight,slots:n,open:w.classList.contains('on')};
    res.box=rect(w);
    const h=w.querySelector('.hub'); if(h) res.hub=rect(h);
    const sl=[...w.querySelectorAll('.sl')].map(rect); res.n=sl.length;
    if(sl.length){const x0=Math.min(...sl.map(s=>s.x)),y0=Math.min(...sl.map(s=>s.y)),x1=Math.max(...sl.map(s=>s.x+s.w)),y1=Math.max(...sl.map(s=>s.y+s.h));res.slotBox={x:+x0.toFixed(1),y:+y0.toFixed(1),w:+(x1-x0).toFixed(1),h:+(y1-y0).toFixed(1)};res.one=sl[0];}
    res.pctOfWidth=+(100*res.box.w/innerWidth).toFixed(1);
    return res;
  });
  console.log(tag, JSON.stringify(out));
  await pg.screenshot({path:`/downloads/${tag}.png`});
  await pg.close();
}
} finally { await b.close(); srv.close(); }

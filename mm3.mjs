import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const srv = http.createServer((q,r)=>{let u=q.url.split('?')[0];let p=path.join('www',u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end();}else{r.writeHead(200);r.end(d);}});}).listen(8852);
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
try{
const pg = await b.newPage();
pg.on('error', e => console.error('CRASH', e && e.message));
await pg.setViewport({width:915,height:412,hasTouch:true,isMobile:true,deviceScaleFactor:2});
await pg.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({step:0,done:true}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true}));}catch(e){}});
await pg.goto('http://localhost:8852/?touch',{waitUntil:'domcontentloaded',timeout:90000});
await pg.waitForFunction("window.__START_MATCH",{timeout:90000});
await pg.evaluate(()=>{__MENU.setPlayer({name:'علي'});__MENU.setCfg({map:'map_classic_falcon',bots:4});__MENU.startMatch();});
await new Promise(r=>setTimeout(r,11000));
const out = await pg.evaluate(()=>{
  const cv=document.querySelector('#ph-map canvas'); const g=cv.getContext('2d');
  const W=cv.width,H=cv.height; const d=g.getImageData(0,0,W,H).data;
  let gr=0,rx=0,gx=0,gy=0,rrx=0,rry=0;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4,r=d[i],gg=d[i+1],bb=d[i+2];
    if(Math.abs(r-94)<24&&Math.abs(gg-224)<24&&Math.abs(bb-138)<24){gr++;gx+=x;gy+=y;}
    else if(Math.abs(r-255)<20&&Math.abs(gg-90)<26&&Math.abs(bb-74)<26){rx++;rrx+=x;rry+=y;}}
  const ms=(window.__T&&window.__T.mapScale)?window.__T.mapScale():null;
  return {W,H,bnd:ms&&ms.bnd, green:gr, greenAt:gr?[+(gx/gr/W).toFixed(2),+(gy/gr/H).toFixed(2)]:null,
          red:rx, redAt:rx?[+(rrx/rx/W).toFixed(2),+(rry/rx/H).toFixed(2)]:null,
          world:(window.__BOTS()||[]).map(b=>({bx:b.x,bz:b.z,px:b.m&&b.m.position?+b.m.position.x.toFixed(0):null,pz:b.m&&b.m.position?+b.m.position.z.toFixed(0):null,team:b.team})), mm:window.__MMDBG&&{friends:window.__MMDBG.friends,botsIn:window.__MMDBG.botsIn}};
});
console.log('MM2', JSON.stringify(out));
await pg.screenshot({path:'/downloads/mm3.png'});
} finally { await b.close(); srv.close(); }

import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const srv = http.createServer((q,r)=>{let u=q.url.split('?')[0];let p=path.join('www',u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end();}else{r.writeHead(200);r.end(d);}});}).listen(8840);
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
try {
const pg = await b.newPage();
pg.on('error', e => console.error('PAGE CRASH', e && e.message));
await pg.setViewport({width:915,height:412,hasTouch:true,isMobile:true,deviceScaleFactor:2});
await pg.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({step:0,done:true}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true}));}catch(e){}});
await pg.goto('http://localhost:8840/?touch',{waitUntil:'domcontentloaded',timeout:90000});
await pg.waitForFunction("document.title==='ready'",{timeout:90000});
await pg.waitForFunction("window.__START_MATCH",{timeout:90000});
await pg.evaluate(()=>{__MENU.setPlayer({name:'علي'});__MENU.setCfg({map:'map_classic_falcon',bots:4});__MENU.startMatch();});
await new Promise(r=>setTimeout(r,16000));
const out = await pg.evaluate(()=>{
  const B=(window.__BOTS&&window.__BOTS())||[];
  if(B.length>=2){ const a=B[0].m.position, c=B[1].m.position; a.set(0,a.y,0); c.set(200,c.y,0); }
  const ms=(window.__T&&window.__T.mapScale)?window.__T.mapScale():null;
  return new Promise(res=>setTimeout(()=>{
    const cv=document.querySelector('#ph-map canvas');
    const g=cv.getContext('2d'); const W=cv.width,H=cv.height;
    const d=g.getImageData(0,0,W,H).data;
    const near=(r,gg,bb,tr,tg,tb,tol)=>Math.abs(r-tr)<tol&&Math.abs(gg-tg)<tol&&Math.abs(bb-tb)<tol;
    let gx=0,gy=0,gn=0,rx=0,ry=0,rn=0;
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4;const r=d[i],gg=d[i+1],bb=d[i+2],al=d[i+3];
      if(al<40) continue;
      if(near(r,gg,bb,95,191,114,26)){gx+=x;gy+=y;gn++;}
      else if(near(r,gg,bb,217,88,63,26)){rx+=x;ry+=y;rn++;}}
    res({bnd:ms&&ms.bnd, W,H, green:{n:gn,x:gn?+(gx/gn/W).toFixed(3):null,y:gn?+(gy/gn/H).toFixed(3):null},
         red:{n:rn,x:rn?+(rx/rn/W).toFixed(3):null,y:rn?+(ry/rn/H).toFixed(3):null}});
  },600));
});
console.log('MMTEST', JSON.stringify(out));
await pg.screenshot({path:'/downloads/mmtest.png'});
} finally { await b.close(); srv.close(); }

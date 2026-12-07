import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const W=+(process.argv[2]||740), H=+(process.argv[3]||360), PORT=+(process.argv[4]||8991), TAG=process.argv[5]||'probe';
const srv=http.createServer((q,r)=>{let u=q.url.split('?')[0];let p=path.join('www',u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end();}else{r.writeHead(200);r.end(d);}});}).listen(PORT);
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const pg=await b.newPage();
await pg.setViewport({width:W,height:H,hasTouch:true,isMobile:true,deviceScaleFactor:2});
await pg.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({step:0,done:true}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true}));}catch(e){}});
await pg.goto(`http://localhost:${PORT}/?touch`,{waitUntil:'domcontentloaded',timeout:90000});
await pg.waitForFunction("window.__START_MATCH && window.__LI",{timeout:90000});
await pg.evaluate(()=>{__MENU.setPlayer({name:'علي'});__MENU.setCfg({map:'map_classic_falcon',bots:4});__MENU.startMatch();});
await new Promise(r=>setTimeout(r,14000));
for(let i=0;i<26;i++){const ok=await pg.evaluate(()=>{const j=document.getElementById('ph-a-jump');return !!j&&j.getBoundingClientRect().width>0;});if(ok)break;await new Promise(r=>setTimeout(r,1500));}
for(let i=0;i<4;i++){const g=await pg.evaluate(()=>{const el=document.getElementById('eco-buy');if(!el||!el.classList.contains('on'))return 'gone';try{__ECO.hideBuy()}catch(e){};return 'still';});if(g==='gone')break;await new Promise(r=>setTimeout(r,1200));}
const out=await pg.evaluate(()=>{
  const D=e=>{if(!e)return null;const r=e.getBoundingClientRect();const cs=getComputedStyle(e);return {tag:e.tagName,html:(e.innerHTML||'').slice(0,80),x:+r.left.toFixed(1),y:+r.top.toFixed(1),w:+r.width.toFixed(1),h:+r.height.toFixed(1),sh:e.scrollHeight,ch:e.clientHeight,disp:cs.display,ws:cs.whiteSpace,fs:cs.fontSize,lh:cs.lineHeight,ov:cs.overflow,pad:cs.padding,mt:cs.marginTop};};
  const mag=document.querySelector('#ph-mag');
  const span=mag?mag.querySelector('span'):null;
  const squad=document.querySelector('#sq-squad');
  const kids=squad?[...squad.children].map(D):[];
  return {mag:D(mag),magSpan:D(span),magKids:mag?[...mag.childNodes].map(n=>n.nodeType===3?{t:n.textContent}:D(n)):[],squad:D(squad),squadKids:kids,hp:D(document.querySelector('#ph-hp')),hptx:D(document.querySelector('#ph-hptx'))};
});
fs.writeFileSync(`/tmp/${TAG}.json`,JSON.stringify(out,null,1));
console.log(TAG,JSON.stringify(out,null,1));
await pg.screenshot({path:`/downloads/${TAG}.png`});
await b.close(); srv.close(); process.exit(0);

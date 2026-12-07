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
  const R=s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();const cs=getComputedStyle(e);return {s,x:+r.left.toFixed(1),y:+r.top.toFixed(1),w:+r.width.toFixed(1),h:+r.height.toFixed(1),sw:e.scrollWidth,cw:e.clientWidth,sh:e.scrollHeight,ch:e.clientHeight,fs:cs.fontSize,ov:cs.overflowY,pos:cs.position,disp:cs.display};};
  const rows=[...document.querySelectorAll('#sq-rows > div')].map(e=>{const r=e.getBoundingClientRect();return {t:(e.textContent||'').trim().slice(0,18),y:+r.top.toFixed(1),h:+r.height.toFixed(1),sw:e.scrollWidth,cw:e.clientWidth,html:e.innerHTML.slice(0,120)};});
  const btns=[...document.querySelectorAll('#sq-btns > div')].map(e=>{const r=e.getBoundingClientRect();const rg=document.createRange();rg.selectNodeContents(e);return {t:(e.textContent||'').trim(),w:+r.width.toFixed(1),h:+r.height.toFixed(1),tw:+rg.getBoundingClientRect().width.toFixed(1),inner:e.clientWidth-parseFloat(getComputedStyle(e).paddingLeft)-parseFloat(getComputedStyle(e).paddingRight)};});
  return {chip:R('#eco-chip'),modehud:R('#modehud'),squad:R('#sq-squad'),srows:R('#sq-rows'),sbtns:R('#sq-btns'),shp:R('#sq-hp'),php:R('#ph-hp'),hp:document.getElementById('ph-hp')?document.getElementById('ph-hp').parentElement.id:null,rows,btns,mh:[...document.querySelectorAll('#modehud *')].map(e=>{const r=e.getBoundingClientRect();return {c:e.className,t:(e.textContent||'').trim().slice(0,20),x:+r.left.toFixed(0),y:+r.top.toFixed(0),w:+r.width.toFixed(0),h:+r.height.toFixed(0)};})};
});
fs.writeFileSync(`/tmp/${TAG}.json`,JSON.stringify(out,null,1));
console.log(TAG,JSON.stringify(out,null,1).slice(0,4000));
await pg.screenshot({path:`/downloads/${TAG}.png`});
await b.close(); srv.close(); process.exit(0);

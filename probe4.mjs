import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const W = +(process.argv[2]||915), H = +(process.argv[3]||412), PORT = +(process.argv[4]||8826), TAG = process.argv[5]||'inv';
const srv = http.createServer((q,r)=>{let u=q.url.split('?')[0];let p=path.join('www',u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end();}else{r.writeHead(200);r.end(d);}});}).listen(PORT);
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const pg = await b.newPage();
pg.on('error', e => console.error('PAGE CRASH', e && e.message));
await pg.setViewport({width:W,height:H,hasTouch:true,isMobile:true,deviceScaleFactor:2});
await pg.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({step:0,done:true}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true}));localStorage.setItem('maydan_settings_v1',JSON.stringify({prone:true}));}catch(e){}});
await pg.goto(`http://localhost:${PORT}/?touch`,{waitUntil:'domcontentloaded',timeout:90000});
await pg.waitForFunction("document.title==='ready'",{timeout:90000});
await pg.waitForFunction("window.__START_MATCH",{timeout:90000});
await pg.evaluate(()=>{__MENU.setPlayer({name:'علي'});__MENU.setCfg({map:'map_classic_falcon',bots:4});__MENU.startMatch();});
await new Promise(r=>setTimeout(r,11000));
const mid = await pg.evaluate(()=>({bots:(window.__BOTS()||[]).length, d:window.__MMDBG}));
console.log('MID', JSON.stringify(mid));
await new Promise(r=>setTimeout(r,7000));
const probe = await pg.evaluate(()=>{
  const P=(window.__PLAYER&&window.__PLAYER.P)||null;
  const bots=(typeof window.__BOTS==='function')?window.__BOTS():null;
  let byTeam={},alive=0,withPos=0;
  if(bots) for(const b of bots){const t=(b&&b.team|0);byTeam[t]=(byTeam[t]||0)+1;if(b&&b.alive!==false)alive++;const p=(b&&b.m&&b.m.position);if(b&&(typeof b.x==='number'||p))withPos++;}
  const regs=[...document.querySelectorAll('.ab-reg')].map(b=>{const r=b.getBoundingClientRect();return {act:b.dataset.act,parent:b.parentElement&&b.parentElement.id,x:Math.round(r.left),y:Math.round(r.top)};});
  const boxes=['#ph-move','#ph-aux'].map(sel=>{const e=document.querySelector(sel);if(!e)return {sel,missing:true};const r=e.getBoundingClientRect();return {sel,x:Math.round(r.left),y:Math.round(r.top),w:Math.round(r.width),h:Math.round(r.height)};});
  const sample=(typeof window.__BOTS==='function')?(window.__BOTS()||[]).slice(0,4).map(b=>({team:b.team,x:b.x,z:b.z,alive:b.alive,vis:(b.m&&b.m.visible),hasPos:!!(b.m&&b.m.position)})):null;
  const mmStats=window.__MMDBG||null;
  const _old=(window.__MINIMAP&&window.__MINIMAP.getStats)?window.__MINIMAP.getStats():(window.__MM&&window.__MM.getStats?window.__MM.getStats():null);
  return {regs, boxes, sample, myTeam:P?P.team:null, bots:bots?bots.length:null, byTeam, alive, withPos, mmStats};
});
console.log('PROBE', JSON.stringify(probe));
const out = await pg.evaluate(()=>{
  const rows=[]; const seen=new Set();
  const vis = el => { const cs=getComputedStyle(el); return cs.display!=='none'&&cs.visibility!=='hidden'&&parseFloat(cs.opacity)>0.05; };
  document.querySelectorAll('body *').forEach(el=>{
    if(!vis(el)) return;
    const r=el.getBoundingClientRect();
    if(r.width<14||r.height<14) return;
    if(r.width>=innerWidth-2&&r.height>=innerHeight-2) return; // container full-screen
    const cs=getComputedStyle(el);
    const bg=cs.backgroundColor, bd=cs.borderTopWidth;
    const hasBg = bg && bg!=='rgba(0, 0, 0, 0)' && bg!=='transparent';
    const hasBorder = parseFloat(bd)>0;
    const txt=(el.textContent||'').trim();
    if(!hasBg && !hasBorder && !(el.children.length===0 && txt)) return;
    const id=el.id?'#'+el.id:'';
    const cl=(typeof el.className==='string'&&el.className)?'.'+el.className.trim().split(/\s+/).slice(0,2).join('.'):'';
    const sel=id+cl||el.tagName.toLowerCase();
    const key=sel+'|'+Math.round(r.left)+','+Math.round(r.top)+','+Math.round(r.width)+','+Math.round(r.height);
    if(seen.has(key)) return; seen.add(key);
    rows.push({sel, x:+r.left.toFixed(1), y:+r.top.toFixed(1), w:+r.width.toFixed(1), h:+r.height.toFixed(1), z:cs.zIndex, bg, txt:(el.children.length===0?txt:'').slice(0,30)});
  });
  return {vw:innerWidth, vh:innerHeight, rows};
});
fs.writeFileSync(`/tmp/${TAG}.json`, JSON.stringify(out));
console.log('ROWS', out.rows.length, 'VIEWPORT', out.vw+'x'+out.vh);
await pg.screenshot({path:`/downloads/${TAG}.png`});
await b.close(); srv.close();

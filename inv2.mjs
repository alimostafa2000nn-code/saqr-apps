import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const W=+(process.argv[2]||915), H=+(process.argv[3]||412), PORT=+(process.argv[4]||8870), TAG=process.argv[5]||'inv2';
const srv = http.createServer((q,r)=>{let u=q.url.split('?')[0];let p=path.join('www',u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end();}else{r.writeHead(200);r.end(d);}});}).listen(PORT);
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
try{
const pg = await b.newPage();
pg.on('error', e=>console.error('CRASH', e&&e.message));
await pg.setViewport({width:W,height:H,hasTouch:true,isMobile:true,deviceScaleFactor:2});
await pg.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({step:0,done:true}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true}));}catch(e){}});
await pg.goto(`http://localhost:${PORT}/?touch`,{waitUntil:'domcontentloaded',timeout:90000});
await pg.waitForFunction("window.__START_MATCH",{timeout:90000});
await pg.evaluate(()=>{__MENU.setPlayer({name:'علي'});__MENU.setCfg({map:'map_classic_falcon',bots:4});__MENU.startMatch();});
await new Promise(r=>setTimeout(r,14000));
const out = await pg.evaluate(()=>{
  const rows=[]; const seen=new Set();
  document.querySelectorAll('body *').forEach(el=>{
    const cs=getComputedStyle(el);
    if(cs.display==='none'||cs.visibility==='hidden'||parseFloat(cs.opacity)<0.05) return;
    const r=el.getBoundingClientRect();
    if(r.width<14||r.height<14) return;
    if(r.width>=innerWidth-2&&r.height>=innerHeight-2) return;
    const id=el.id?'#'+el.id:'';
    const cl=(typeof el.className==='string'&&el.className)?'.'+el.className.trim().split(/\s+/).slice(0,2).join('.'):'';
    const own=(el.closest('[id]')||{}).id||'';
    const sel=id+cl||el.tagName.toLowerCase();
    const txt=(el.children.length===0?(el.textContent||'').trim():'').slice(0,26);
    const key=sel+'|'+Math.round(r.left)+','+Math.round(r.top)+','+Math.round(r.width)+','+Math.round(r.height);
    if(seen.has(key))return; seen.add(key);
    rows.push({sel,own,x:+r.left.toFixed(0),y:+r.top.toFixed(0),w:+r.width.toFixed(0),h:+r.height.toFixed(0),txt,z:cs.zIndex});
  });
  const inter=(a,c)=>{const x=Math.max(a.x,c.x),y=Math.max(a.y,c.y),x2=Math.min(a.x+a.w,c.x+c.w),y2=Math.min(a.y+a.h,c.y+c.h);return Math.max(0,x2-x)*Math.max(0,y2-y);};
  const ov=[];
  for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){
    const a=rows[i],c=rows[j]; const ar=inter(a,c); if(ar<300) continue;
    const small=Math.min(a.w*a.h,c.w*c.h); if(ar>=0.9*small) continue;
    ov.push({a:a.sel,ao:a.own,b:c.sel,bo:c.own,px:Math.round(ar)});
  }
  return {vw:innerWidth,vh:innerHeight,rows,ov};
});
fs.writeFileSync(`/tmp/${TAG}.json`, JSON.stringify(out));
console.log('N', out.rows.length, 'OV', out.ov.length);
await pg.screenshot({path:`/downloads/${TAG}.png`});
} finally { await b.close(); srv.close(); }

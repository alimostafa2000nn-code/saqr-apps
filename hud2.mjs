import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const W=+(process.argv[2]||915), H=+(process.argv[3]||412), PORT=+(process.argv[4]||8896), TAG=process.argv[5]||'inv3', WHEEL=process.argv[6]==='wheel';
const srv = http.createServer((q,r)=>{let u=q.url.split('?')[0];let p=path.join('www',u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end();}else{r.writeHead(200);r.end(d);}});}).listen(PORT);
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
try{
const pg = await b.newPage(); pg.on('error',e=>console.error('CRASH',e&&e.message));
await pg.setViewport({width:W,height:H,hasTouch:true,isMobile:true,deviceScaleFactor:2});
await pg.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({step:0,done:true}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true}));}catch(e){}});
await pg.goto(`http://localhost:${PORT}/?touch`,{waitUntil:'domcontentloaded',timeout:90000});
await pg.waitForFunction("window.__START_MATCH && window.__LI",{timeout:90000});
await pg.evaluate(()=>{__MENU.setPlayer({name:'علي'});__MENU.setCfg({map:'map_classic_falcon',bots:4});__MENU.startMatch();});
// wait until loading overlay gone and match live
await new Promise(r=>setTimeout(r,14000));
// اقفل شاشة «اشتري قبل ما تنزل» لو ظهرت
try{
  const closed = await pg.evaluate(()=>{
    const b=document.querySelector('[data-closebuy]');
    if(b){ b.click(); return 'clicked'; }
    const el=document.getElementById('eco-buy');
    if(el&&el.classList.contains('on')){ el.classList.remove('on'); return 'class'; }
    return false;
  });
  console.log('SHOP_CLOSED',closed);
}catch(e){}
let gate='none';
for(let i=0;i<26;i++){
  gate=await pg.evaluate(()=>{const j=document.getElementById('ph-a-jump'),am=document.getElementById('ph-ammo');
    const vis=e=>e&&e.getBoundingClientRect().width>0&&getComputedStyle(e).display!=='none';
    return (vis(j)&&vis(am))?'hud':'no';});
  if(gate==='hud') break;
  await new Promise(r=>setTimeout(r,1500));
}
console.log('GATE',gate);
for(let i=0;i<4;i++){
  const hid=await pg.evaluate(()=>{const el=document.getElementById('eco-buy');
    if(!el||!el.classList.contains('on')) return 'gone';
    try{window.__ECO&&window.__ECO.hideBuy&&window.__ECO.hideBuy();}catch(e){}
    const b=document.querySelector('[data-closebuy]'); if(b) b.click();
    return el.classList.contains('on')?'still':'hid';});
  if(hid==='gone'||hid==='hid'){ await new Promise(r=>setTimeout(r,1200)); break; }
  await new Promise(r=>setTimeout(r,1500));
}
console.log('BUYHID', await pg.evaluate(()=>{const el=document.getElementById('eco-buy');return el?getComputedStyle(el).display:'none'}));
await pg.evaluate(()=>{try{__WPN.takeWeapon('akm');__WPN.takeWeapon('m416');}catch(e){}});
await new Promise(r=>setTimeout(r,900));
const out = await pg.evaluate(()=>{
  const sb=document.getElementById('eco-buy'); if(sb) sb.classList.remove('on');
  if(sb) sb.style.display='none';
  const rows=[]; const seen=new Set(); const nodes=[];
  document.querySelectorAll('body *').forEach(el=>{
    const cs=getComputedStyle(el);
    if(cs.display==='none'||cs.visibility==='hidden'||parseFloat(cs.opacity)<0.05) return;
    const r=el.getBoundingClientRect();
    if(r.width<12||r.height<12) return;
    if(r.width>=innerWidth-2&&r.height>=innerHeight-2) return;
    const id=el.id?'#'+el.id:'';
    const cl=(typeof el.className==='string'&&el.className)?'.'+el.className.trim().split(/\s+/).slice(0,2).join('.'):'';
    const own=(el.closest('[id]')||{}).id||'';
    const sel=id+cl||el.tagName.toLowerCase();
    const txt=(el.children.length===0?(el.textContent||'').trim():'').slice(0,26);
    const key=sel+'|'+Math.round(r.left)+','+Math.round(r.top)+','+Math.round(r.width)+','+Math.round(r.height);
    if(seen.has(key))return; seen.add(key);
    rows.push({sel,own,x:+r.left.toFixed(0),y:+r.top.toFixed(0),w:+r.width.toFixed(0),h:+r.height.toFixed(0),txt}); nodes.push(el);
  });
  const inter=(a,c)=>{const x=Math.max(a.x,c.x),y=Math.max(a.y,c.y),x2=Math.min(a.x+a.w,c.x+c.w),y2=Math.min(a.y+a.h,c.y+c.h);return Math.max(0,x2-x)*Math.max(0,y2-y);};
  const ov=[];
  for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){
    const a=rows[i],c=rows[j]; const ar=inter(a,c); if(ar<250) continue;
    const small=Math.min(a.w*a.h,c.w*c.h); if(ar>=0.9*small) continue;
    if(a.own===c.own && a.own) continue;
    if(nodes[i].contains(nodes[j])||nodes[j].contains(nodes[i])) continue; // ancestor/child
    ov.push({a:a.sel,ao:a.own,b:c.sel,bo:c.own,px:Math.round(ar)});
  }
  const btn=[...document.querySelectorAll('#sq-btns > div')].map(b=>{const rg=document.createRange();rg.selectNodeContents(b);const tw=rg.getBoundingClientRect().width;const cs=getComputedStyle(b);const inner=b.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);return {t:(b.textContent||'').trim(),text:Math.round(tw),inner:Math.round(inner),cut:tw>inner+1,w:Math.round(b.getBoundingClientRect().width)};});
  const clip=[];
  ['#ph-hp','#ph-hptx','#sq-hp','#sq-rows','#sq-squad','#ph-ammo','#ph-mag','#wpnfm','#eco-chip','#modehud'].forEach(sl=>{
    const e=document.querySelector(sl); if(!e) return;
    if(e.scrollHeight>e.clientHeight+1||e.scrollWidth>e.clientWidth+1) clip.push({s:sl,sw:e.scrollWidth,cw:e.clientWidth,sh:e.scrollHeight,ch:e.clientHeight});
  });
  return {vw:innerWidth,vh:innerHeight,rows,ov,btn,clip};
});
fs.writeFileSync(`/tmp/${TAG}.json`, JSON.stringify(out));
const ld=await pg.evaluate(()=>{const l=document.getElementById('load');return l?(getComputedStyle(l).display+'/'+getComputedStyle(l).opacity):'gone';});console.log(TAG,'N',out.rows.length,'OV',out.ov.length,'CLIP',JSON.stringify(out.clip),'LOADER',ld);
await pg.evaluate(()=>{const z=document.getElementById('ph-zone');if(z&&!z.classList.contains('on')){const t=z.querySelector('.zt');if(t)t.textContent='المنطقة الزرقاء بتقرب · ٧٠٣م · ٢٥ث';z.classList.add('on');}});
await new Promise(r=>setTimeout(r,250));
const zbox=await pg.evaluate(()=>{const z=document.getElementById('ph-zone');const t=document.getElementById('ph-time');const w2=document.getElementById('ph-w2');const c=document.getElementById('ph-comp');const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();return {x:+r.left.toFixed(1),y:+r.top.toFixed(1),w:+r.width.toFixed(1),h:+r.height.toFixed(1),t:(e.textContent||'').trim().slice(0,40)};};return {zone:R(z),time:R(t),w2:R(w2),comp:R(c)};});
console.log('BOX',JSON.stringify(zbox));
await pg.screenshot({path:`/downloads/${TAG}.png`});
if(WHEEL){
  const w = await pg.evaluate(()=>{
    try{__LI.addItem('bandage',3);__LI.addItem('firstaid',1);__LI.addItem('medkit',1);}catch(e){}
    const n=__LI.wheelOpen(true);
    const r=document.getElementById('li-wheel').getBoundingClientRect();
    const h=document.querySelector('#li-wheel .hub').getBoundingClientRect();
    const sl=[...document.querySelectorAll('#li-wheel .sl')].map(e=>e.getBoundingClientRect());
    const x0=Math.min(...sl.map(s=>s.left)),y0=Math.min(...sl.map(s=>s.top)),x1=Math.max(...sl.map(s=>s.right)),y1=Math.max(...sl.map(s=>s.bottom));
    return {slots:n,box:{x:+r.left.toFixed(1),y:+r.top.toFixed(1),w:+r.width.toFixed(1),h:+r.height.toFixed(1)},hub:{w:+h.width.toFixed(1),h:+h.height.toFixed(1)},slotBox:{w:+(x1-x0).toFixed(1),h:+(y1-y0).toFixed(1)},pct:+(100*r.width/innerWidth).toFixed(1)};
  });
  console.log('WHEEL',JSON.stringify(w));
  await new Promise(r=>setTimeout(r,400));
  await pg.screenshot({path:`/downloads/${TAG}-wheel.png`});
}
} finally { await b.close(); srv.close(); }

import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const [PORT,TAG,MODE]=process.argv.slice(2);
const ROOT='www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(+PORT);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:915,height:412,isMobile:true,hasTouch:true});
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,120)));
await pg.goto(`http://localhost:${PORT}/?touch`,{waitUntil:'domcontentloaded',timeout:120000});
await sleep(2500);
await pg.evaluate(()=>{try{localStorage.setItem('maydan_tutorial_v1','{"done":true,"at":0}');localStorage.setItem('maydan_firstrun_v1','{"done":true,"step":99}')}catch(e){}});
await pg.reload({waitUntil:'domcontentloaded'});
await sleep(5000);
await pg.evaluate(()=>{try{if(window.__TUT)__TUT.skip();if(window.__FR)__FR.skip();__MENU.setPlayer({name:'علي'});}catch(e){}});
await sleep(900);

const SNAP=()=>{
  const vis=el=>{const r=el.getBoundingClientRect();const s=getComputedStyle(el);return r.width>4&&r.height>4&&s.display!=='none'&&s.visibility!=='hidden'&&+s.opacity>0.05;};
  const roots=[...document.body.children].filter(vis).map(el=>el.id||el.tagName);
  const xs=[...document.querySelectorAll('.x,.xclose,[data-bm="close"]')].filter(vis).map(el=>{const r=el.getBoundingClientRect();return{t:(el.textContent||'').trim().slice(0,8),w:Math.round(r.width),h:Math.round(r.height),x:Math.round(r.x),y:Math.round(r.y),bars:el.querySelectorAll('i').length};});
  const words=[...document.querySelectorAll('#ph .ab-lb,#ph-eye .eye-lb,#ph-bigmap .bm-lb')].filter(vis).length;
  return {roots,xs,labelWords:words};
};
const snap=()=>pg.evaluate(SNAP);
const clickText=txt=>pg.evaluate(t=>{
  const vis=el=>{const r=el.getBoundingClientRect();const s=getComputedStyle(el);return r.width>4&&r.height>4&&s.display!=='none'&&s.visibility!=='hidden';};
  const el=[...document.querySelectorAll('#mm .b, #mm button, button, [role=button]')].filter(vis).find(e=>(e.textContent||'').trim()===t);
  if(!el)return 'noel'; el.click(); return 'ok';
},txt);
const clickX=(sel)=>pg.evaluate((s)=>{
  const vis=el=>{const r=el.getBoundingClientRect();const s=getComputedStyle(el);return r.width>4&&r.height>4&&s.display!=='none'&&s.visibility!=='hidden'&&+s.opacity>0.05;};
  const el=[...document.querySelectorAll(s)].filter(vis)[0];
  if(!el)return 'noX'; el.click(); return 'clickedX';
},sel);

const base=await snap();
console.log('LOBBY',JSON.stringify(base));
await pg.screenshot({path:`/downloads/${TAG}-lobby.png`});

for(const [i,name] of ['الإعدادات','الشخصيات','الجديد في النسخة'].entries()){
  const c=await clickText(name); await sleep(900);
  const a=await snap();
  console.log('OPEN',JSON.stringify({name,click:c,roots:a.roots,xs:a.xs}));
  await pg.screenshot({path:`/downloads/${TAG}-${i}.png`});
  const sel=['#mset .x','#mcs .x','#mm .xclose'][i];
  const cx=await clickX(sel); await sleep(800);
  const a2=await snap();
  console.log('CLOSED',JSON.stringify({name,act:cx,rootsAfter:a2.roots}));
}
await b.close();srv.close();

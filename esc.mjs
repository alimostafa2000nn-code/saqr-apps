import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const [W,H,PORT,TAG]=process.argv.slice(2);
const ROOT='www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(+PORT);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:+W,height:+H,isMobile:true,hasTouch:true});
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,120)));
await pg.goto(`http://localhost:${PORT}/?touch`,{waitUntil:'domcontentloaded',timeout:120000});
await sleep(3000);
await pg.evaluate(()=>{try{localStorage.setItem('maydan_tutorial_v1','{"done":true,"at":0}');localStorage.setItem('maydan_firstrun_v1','{"done":true,"step":99}')}catch(e){}});
await pg.reload({waitUntil:'domcontentloaded'});
await sleep(6000);
await pg.evaluate(()=>{try{if(window.__TUT)__TUT.skip();if(window.__FR)__FR.skip();__MENU.setPlayer({name:'علي'});}catch(e){}});
await sleep(1500);

const audit=()=>{
  const vis=el=>{const r=el.getBoundingClientRect();const s=getComputedStyle(el);return r.width>2&&r.height>2&&s.display!=='none'&&s.visibility!=='hidden'&&+s.opacity>0.05;};
  const roots=[...document.body.children].filter(vis).map(el=>{const r=el.getBoundingClientRect();return{id:el.id||el.tagName,cls:(el.className||'').toString().slice(0,18),z:+getComputedStyle(el).zIndex||0,x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),h:Math.round(r.height)};});
  const ctrls=[...document.querySelectorAll('button,[role="button"],[data-close],[data-bm],[data-eco],[data-li],a[href]')].filter(vis).map(el=>{const r=el.getBoundingClientRect();return{t:(el.textContent||'').trim().slice(0,18),id:el.id,cls:(el.className||'').toString().slice(0,16),x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),h:Math.round(r.height)};});
  const closers=ctrls.filter(c=>/إغلاق|رجوع|تم|إلغاء|×|✕|close|back/i.test(c.t+' '+c.id+' '+c.cls));
  return{roots,n:ctrls.length,ctrls,closers};
};

const lobby=await pg.evaluate(audit);
console.log('LOBBYROOTS',JSON.stringify(lobby.roots.map(r=>r.id)));
console.log('LOBBYCTRLS',JSON.stringify(lobby.ctrls.map(c=>c.t+'|'+c.id+'|'+c.w+'x'+c.h)));

const want=/إعدادات|الشخصيات|آخر مباراة|شارك|الجديد|الأداء|لوبي/i;
const targets=lobby.ctrls.map((c,i)=>({...c,i})).filter(c=>want.test(c.t));
console.log('TARGETS',JSON.stringify(targets.map(t=>t.t)));

for(const t of targets){
  // open
  const ok=await pg.evaluate(txt=>{
    const vis=el=>{const r=el.getBoundingClientRect();const s=getComputedStyle(el);return r.width>2&&r.height>2&&s.display!=='none'&&s.visibility!=='hidden'&&+s.opacity>0.05;};
    const el=[...document.querySelectorAll('button,[role="button"],a[href]')].filter(vis).find(e=>(e.textContent||'').trim()===txt);
    if(!el)return false; el.click(); return true;
  },t.t);
  await sleep(900);
  const a=await pg.evaluate(audit);
  const name=t.t.replace(/[^\u0621-\u064Aa-zA-Z0-9]+/g,'_').slice(0,20);
  await pg.screenshot({path:`/downloads/${TAG}-${name}.png`});
  console.log('SCREEN',JSON.stringify({btn:t.t,opened:ok,roots:a.roots.map(r=>r.id+':'+r.z),n:a.n,closers:a.closers}));
  // try closing with the first closer
  let closed=null;
  if(a.closers.length){
    closed=await pg.evaluate(txt=>{
      const vis=el=>{const r=el.getBoundingClientRect();const s=getComputedStyle(el);return r.width>2&&r.height>2&&s.display!=='none'&&s.visibility!=='hidden'&&+s.opacity>0.05;};
      const el=[...document.querySelectorAll('button,[role="button"],[data-close],a[href]')].filter(vis).find(e=>/إغلاق|رجوع|تم|إلغاء|×|✕/i.test((e.textContent||'').trim()));
      if(!el)return 'noel'; el.click(); return 'clicked:'+(el.textContent||'').trim().slice(0,12);
    },t.t);
    await sleep(800);
    const back=await pg.evaluate(audit);
    console.log('CLOSETEST',JSON.stringify({btn:t.t,action:closed,rootsAfter:back.roots.map(r=>r.id)}));
  } else {
    // no visible closer: try history back to see if it does anything
    const hl=await pg.evaluate(()=>history.length);
    await pg.goBack({waitUntil:'domcontentloaded'}).catch(()=>{});
    await sleep(700);
    const url=pg.url();
    console.log('NO_CLOSER',JSON.stringify({btn:t.t,histLen:hl,urlAfterBack:url}));
    await pg.goto(`http://localhost:${PORT}/?touch`,{waitUntil:'domcontentloaded'});
    await sleep(5000);
  }
}
await b.close();srv.close();

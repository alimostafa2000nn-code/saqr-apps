import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const [PORT,TAG]=process.argv.slice(2);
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
await sleep(1000);

const snap=()=>{
  const vis=el=>{const r=el.getBoundingClientRect();const s=getComputedStyle(el);return r.width>4&&r.height>4&&s.display!=='none'&&s.visibility!=='hidden'&&+s.opacity>0.05;};
  const roots=[...document.body.children].filter(vis).map(el=>el.id||el.tagName);
  const ctrls=[];
  for(const el of document.querySelectorAll('*')){
    if(!vis(el)) continue;
    const r=el.getBoundingClientRect();
    const t=(el.textContent||'').trim().replace(/\s+/g,' ');
    const isBtn=el.tagName==='BUTTON'||el.getAttribute('role')==='button'||/^(b|b gh|btn|row ct)$/.test((el.className||'').toString())||el.hasAttribute('data-close')||el.hasAttribute('data-bm')||el.hasAttribute('data-eco');
    if(!isBtn) continue;
    ctrls.push({tag:el.tagName,id:el.id,cls:(el.className||'').toString().slice(0,16),w:Math.round(r.width),h:Math.round(r.height),x:Math.round(r.x),y:Math.round(r.y),t:t.slice(0,16)});
  }
  return {roots,ctrls};
};
const clickText=txt=>pg.evaluate(t=>{
  const vis=el=>{const r=el.getBoundingClientRect();const s=getComputedStyle(el);return r.width>4&&r.height>4&&s.display!=='none'&&s.visibility!=='hidden';};
  const all=[...document.querySelectorAll('#mm .b, #mm button, button, [role=button]')].filter(vis);
  const el=all.find(e=>(e.textContent||'').trim()===t);
  if(!el) return 'noel'; el.click(); return 'ok';
},txt);

const base=await snap();
console.log('BASEROOTS',JSON.stringify(base.roots));
const screens=['الإعدادات','الشخصيات','آخر مباراة','الجديد في النسخة','تعديل'];
for(const s of screens){
  const before=await snap();
  const r=await clickText(s);
  await sleep(900);
  const after=await snap();
  const newRoots=after.roots.filter(x=>!before.roots.includes(x));
  const tag=`${TAG}-${screens.indexOf(s)}`;
  await pg.screenshot({path:`/downloads/${tag}.png`});
  const closers=after.ctrls.filter(c=>/إغلاق|رجوع|تم|إلغاء|×|✕|close|back/i.test(c.t+' '+c.id+' '+c.cls));
  console.log('SCR',JSON.stringify({name:s,click:r,newRoots,roots:after.roots,n:after.ctrls.length,closers,ctrls:after.ctrls.map(c=>c.cls+'|'+c.t+'|'+c.w+'x'+c.h).slice(0,26)}));
  if(closers.length){
    const cl=await pg.evaluate(()=>{
      const vis=el=>{const r=el.getBoundingClientRect();const s=getComputedStyle(el);return r.width>4&&r.height>4&&s.display!=='none'&&s.visibility!=='hidden';};
      const el=[...document.querySelectorAll('button,[role=button],.b,.btn,[data-close]')].filter(vis).find(e=>/^(إغلاق|رجوع|تم|إلغاء|×|✕)$/.test((e.textContent||'').trim()));
      if(!el)return 'noel'; el.click(); return 'clicked:'+(el.textContent||'').trim();
    });
    await sleep(800);
    const a2=await snap();
    console.log('CLOSE',JSON.stringify({name:s,act:cl,rootsAfter:a2.roots}));
  } else {
    const hl=await pg.evaluate(()=>history.length);
    console.log('NOCLOSE',JSON.stringify({name:s,histLen:hl}));
    // try MENU close / back api
    const api=await pg.evaluate(()=>{try{__MENU.close();return 'menu.close'}catch(e){return 'err'}});
    await sleep(600);
    const a3=await snap();
    console.log('MENUCLOSE',JSON.stringify({name:s,api,rootsAfter:a3.roots}));
    if(JSON.stringify(a3.roots)===JSON.stringify(after.roots)){
      await pg.reload({waitUntil:'domcontentloaded'});await sleep(4500);
      await pg.evaluate(()=>{try{if(window.__TUT)__TUT.skip();__MENU.setPlayer({name:'علي'});}catch(e){}});await sleep(800);
    }
  }
}
await b.close();srv.close();

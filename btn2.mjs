import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT='www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(8788);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:1200,height:540});
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,160)));
await pg.goto('http://localhost:8788/?touch',{waitUntil:'domcontentloaded',timeout:120000});
await sleep(5200);
await pg.evaluate(()=>{try{localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:0}))}catch(e){};if(window.__TUT&&__TUT.skip)__TUT.skip();const d=document.getElementById('tut');if(d){d.classList.remove('on');d.style.display='none';}});
const probe=async(w,h,fsPx,tag)=>{
  await pg.setViewport({width:w,height:h});
  const out=await pg.evaluate((fs)=>{
    try{
      if(fs)document.documentElement.style.fontSize=fs+'px'; else document.documentElement.style.fontSize='';
      __SET.close(); __SET.open();
      const d=document.getElementById('tut'); if(d){d.classList.remove('on');d.style.display='none';}
      const btns=[...document.querySelectorAll('#mset button')];
      const lb=btns.find(x=>x.textContent.indexOf('حرّك')>=0);
      if(!lb)return 'not found';
      const r=lb.getBoundingClientRect(), cs=getComputedStyle(lb);
      const rng=document.createRange(); rng.selectNodeContents(lb); const tr=rng.getBoundingClientRect();
      return JSON.stringify({btnH:+r.height.toFixed(1),txtH:+tr.height.toFixed(1),topGap:+(tr.top-r.top).toFixed(1),botGap:+(r.bottom-tr.bottom).toFixed(1),pad:cs.padding,font:cs.fontSize,lh:cs.lineHeight,sh:lb.scrollHeight,ch:lb.clientHeight});
    }catch(e){return 'ERR '+e.message}
  },fsPx);
  console.log(tag,out);
  if(tag==='740x360')await pg.screenshot({path:'/downloads/btn_740.png'});
  if(tag==='740x360+fs20')await pg.screenshot({path:'/downloads/btn_740_big.png'});
};
await probe(740,360,null,'740x360');
await probe(740,360,20,'740x360+fs20');
await probe(640,320,20,'640x320+fs20');
await probe(1200,540,null,'1200x540');
await b.close();srv.close();

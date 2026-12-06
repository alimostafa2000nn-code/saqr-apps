import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT='www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(8787);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,160)));
const probe=async(w,h,fs)=>{
  await pg.setViewport({width:w,height:h});
  await pg.goto('http://localhost:8787/?touch',{waitUntil:'domcontentloaded',timeout:120000});
  await sleep(5200);
  return await pg.evaluate((fsPx)=>{
    try{
      try{localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:0}))}catch(e){}
      if(window.__TUT&&__TUT.skip)__TUT.skip();
      const d0=document.getElementById('tut'); if(d0){d0.classList.remove('on');d0.style.display='none';}
      if(fsPx) document.documentElement.style.fontSize=fsPx+'px';
      __SET.open();
      const d=document.getElementById('tut'); if(d){d.classList.remove('on');d.style.display='none';}
      const btns=[...document.querySelectorAll('#mset button')];
      const lb=btns.find(x=>x.textContent.indexOf('حرّك')>=0);
      if(!lb) return 'not found';
      const r=lb.getBoundingClientRect(); const cs=getComputedStyle(lb);
      const rr=lb.getBoundingClientRect();
      // قياس ارتفاع النص الحقيقي
      const rng=document.createRange(); rng.selectNodeContents(lb); const tr=rng.getBoundingClientRect();
      return JSON.stringify({btn:{w:+r.width.toFixed(1),h:+r.height.toFixed(1),top:+r.top.toFixed(1),bot:+r.bottom.toFixed(1)},
        text:{top:+tr.top.toFixed(1),bot:+tr.bottom.toFixed(1),h:+tr.height.toFixed(1)},
        pad:cs.padding, font:cs.fontSize, lh:cs.lineHeight,
        clipTop:+(tr.top-r.top).toFixed(1), clipBot:+(r.bottom-tr.bottom).toFixed(1),
        overflow:lb.scrollHeight>lb.clientHeight+1, sh:lb.scrollHeight, ch:lb.clientHeight});
    }catch(e){return 'ERR '+e.message}
  },fs);
};
for(const [w,h,f] of [[740,360,null],[740,360,20],[640,320,20],[1200,540,null]]){
  const out=await probe(w,h,f);
  console.log(w+'x'+h+' fs='+f,out);
  if(w===740&&h===360&&!f){await pg.screenshot({path:'/downloads/btn_740.png'});}
  if(w===740&&h===360&&f===20){await pg.screenshot({path:'/downloads/btn_740_big.png'});}
}
await b.close();srv.close();

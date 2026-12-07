import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const [PORT]=process.argv.slice(2);const ROOT='www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(+PORT);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:915,height:412,isMobile:true,hasTouch:true});
await pg.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_tutorial_v1','{"done":true,"at":0}');localStorage.setItem('maydan_firstrun_v1','{"done":true,"step":99}')}catch(e){}});
await pg.goto(`http://localhost:${PORT}/?touch`,{waitUntil:'domcontentloaded',timeout:120000});
await sleep(3500);
await pg.evaluate(()=>{try{if(window.__TUT)__TUT.skip();__MENU.setPlayer({name:'علي'});__MENU.startMatch();}catch(e){}});
for(let i=0;i<40;i++){const ok=await pg.evaluate(()=>{const j=document.getElementById('ph-a-jump');return !!(j&&j.getBoundingClientRect().width>4);});if(ok)break;await sleep(1000);}
await pg.evaluate(()=>{try{__ECO&&__ECO.hideBuy&&__ECO.hideBuy();}catch(e){}});
await sleep(1500);
const out=await pg.evaluate(()=>{
  const ar=/[\u0621-\u064a]/;
  const res=[];
  const walk=el=>{
    for(const c of el.children){
      const own=[...c.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent.trim()).join(' ');
      const r=c.getBoundingClientRect();
      if(own&&ar.test(own)&&r.width>4) res.push([c.tagName,c.id||'',(c.className||'').toString().slice(0,18),Math.round(r.x)+','+Math.round(r.y),own.slice(0,26)].join('|'));
      if(c.children.length) walk(c);
    }
  };
  const ph=document.getElementById('ph'); if(ph) walk(ph);
  return res.slice(0,40);
});
console.log('TEXTS'); out.forEach(l=>console.log('  '+l));
await b.close();srv.close();

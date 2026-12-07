import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const W=+(process.argv[2]||740), H=+(process.argv[3]||360), PORT=+(process.argv[4]||9401), TAG=process.argv[5]||'kf';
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
const info=await pg.evaluate(()=>{ try {
  const P=window.__PLAYER&&window.__PLAYER.P;
  const out={p:[+P.x.toFixed(2),+P.z.toFixed(2)], dom:[], marks:[], near:[]};
  try{ out.dom=document.elementsFromPoint(350,210).slice(0,5).map(e=>e.id||e.className||e.tagName); }catch(e){}
  const sc=(window.__DBG&&window.__DBG.scene)||null;
  if(sc){
    sc.traverse(o=>{
      if(o.isInstancedMesh && o.renderOrder>=900){
        out.marks.push({name:o.name||'', ro:o.renderOrder, count:o.count, geo:o.geometry&&o.geometry.type,
          col:o.material&&o.material.color&&o.material.color.getHexString(),
          op:o.material&&o.material.opacity, dt:o.material&&o.material.depthTest,
          p:o.position?[+o.position.x.toFixed(2),+o.position.y.toFixed(2),+o.position.z.toFixed(2)]:null});
      }
    });
    // أي ميش بسيط قريب من اللاعب (من matrixWorld بدون THREE)
    sc.traverse(o=>{
      if(!o.isMesh||o.isInstancedMesh)return;
      const e=o.matrixWorld&&o.matrixWorld.elements; if(!e)return;
      const x=e[12], y=e[13], z=e[14];
      const d=Math.hypot(x-P.x, z-P.z);
      if(d<3.4 && out.near.length<12) out.near.push({name:o.name||'', geo:o.geometry&&o.geometry.type, d:+d.toFixed(2),
        y:+y.toFixed(2), col:o.material&&o.material.color&&o.material.color.getHexString(), ro:o.renderOrder, vis:o.visible});
    });
  }
  return out; } catch(err) { return {err:String(err&&err.message||err)}; } });
console.log('SCENE',JSON.stringify(info));
await new Promise(r=>setTimeout(r,300));
await pg.screenshot({path:`/downloads/${TAG}-hud.png`});
await b.close(); srv.close(); process.exit(0);

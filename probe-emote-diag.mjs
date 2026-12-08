// probe-emote-diag.mjs — بيقيس هل الإيموت بيلعب فعلًا على موديل اللاعب
import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=9200+Math.floor(Math.random()*60), root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:150000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=915,412']});
const SNAP=`(()=>{ const pm=window.__PMODEL&&window.__PMODEL(); const out={pm:!!pm};
  if(!pm) return out;
  out.vis=pm.visible; out.pos=[+pm.position.x.toFixed(2),+pm.position.y.toFixed(2),+pm.position.z.toFixed(2)];
  out.heldGun=!!(pm.userData&&pm.userData.heldGun); out.heldGunVis=(pm.userData&&pm.userData.heldGun)?!!pm.userData.heldGun.visible:null;
  out.udKeys=Object.keys(pm.userData||{}).slice(0,12);
  const P=window.__PLAYER.P; out.P=[Math.round(P.x),Math.round(P.z)];
  const bones=[]; pm.traverse(o=>{ if(o.isBone) bones.push(o); });
  out.nBones=bones.length;
  out.bones=bones.filter(o=>/arm|leg|thigh|shoulder|fore|hand/i.test(o.name)).slice(0,6).map(o=>({n:o.name,q:[+o.quaternion.x.toFixed(3),+o.quaternion.y.toFixed(3),+o.quaternion.z.toFixed(3),+o.quaternion.w.toFixed(3)]}));
  out.clips=(window.__EMOTECLIPS||[]).slice(0,8);
  return out; })()`;
try{
  const p=await b.newPage(); await p.setViewport({width:915,height:412,hasTouch:true,isMobile:true});
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));localStorage.setItem('maydan_view','tps');}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:50000});
  await p.waitForFunction('window.__START_MATCH',{timeout:50000,polling:300});
  await p.evaluate(async()=>{ try{window.__GFXSET&&window.__GFXSET('low')}catch(e){} try{await window.__START_MATCH('map_classic_falcon',{players:1,bots:8});}catch(e){} });
  await p.waitForFunction('window.__CHARS!==null',{timeout:90000,polling:400});
  await p.evaluate(()=>{ try{ window.__VIEW.set('tps'); }catch(e){} });
  await sleep(1200);
  console.log('BEFORE', JSON.stringify(await p.evaluate(SNAP)));
  const click=await p.evaluate(()=>{ const it=[...document.querySelectorAll('#sq-emote .it')]; if(!it[1]) return 'nobtn'; it[1].click(); return it[1].textContent; });
  console.log('CLICKED', click);
  await sleep(120); console.log('T120', JSON.stringify(await p.evaluate(SNAP)));
  await sleep(400); console.log('T520', JSON.stringify(await p.evaluate(SNAP)));
  await sleep(800); console.log('T1320', JSON.stringify(await p.evaluate(SNAP)));
  const err=await p.evaluate(()=>({charsErr:window.__CHARSERR||null, cons:window.__CONSOLELOG||null}));
  console.log('ERRS', JSON.stringify(err));
} finally { await b.close(); srv.close(); }

import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=9014, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:180000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=915,412']});
const cap=(p, mode)=>p.evaluate((mode)=>new Promise(res=>{ requestAnimationFrame(()=>{ try{
  const ws=window.__WS,ren=window.__REN,cam=window.__CAMOBJ; const P=window.__PLAYER.P;
  try{ren.setPixelRatio(1);}catch(e){} ren.setSize(1280,720,false);
  cam.aspect=1280/720; cam.updateProjectionMatrix();
  if(mode==='building'){ cam.fov=70; cam.position.set(P.x+9,1.65,P.z+9); cam.lookAt(P.x-6,4.5,P.z-6); }
  else if(mode==='tps'){ cam.fov=62; cam.position.set(P.x-3.4,1.9,P.z+3.4); cam.lookAt(P.x,1.15,P.z); }
  cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
  ren.render(ws,cam);
  res({d:ren.domElement.toDataURL('image/jpeg',0.86), ads:!!P.ads});
}catch(e){ res({err:String(e).slice(0,120)}); } }); }), mode);
try{
  const p=await b.newPage(); await p.setViewport({width:915,height:412,hasTouch:true,isMobile:true});
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));localStorage.setItem('maydan_view','fps');}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:50000});
  await p.waitForFunction('window.__START_MATCH',{timeout:50000,polling:300});
  await p.evaluate(async()=>{ try{window.__GFXSET&&window.__GFXSET('low')}catch(e){} try{await window.__START_MATCH('map_classic_falcon',{});}catch(e){} });
  console.log('STARTED'); await sleep(3500);
  // 1) ADS no optic
  await p.evaluate(()=>{ try{window.__ATTACH.set(window.__WID||window.W&&W.id,'optic',null);}catch(e){} try{window.__PLAYER.P.ads=1;}catch(e){} });
  await sleep(700);
  let r=await cap(p,'fps'); if(r.d){fs.writeFileSync('/downloads/k1-ads.jpg',Buffer.from(r.d.split(',')[1],'base64')); console.log('K1',r.d.length,'ads',r.ads);} else console.log('K1 ERR',r.err);
  // HUD version (page screenshot) for reticle
  try{ const s=await p.screenshot({type:'jpeg',quality:85,encoding:'base64'}); fs.writeFileSync('/downloads/k1-ads-hud.jpg',Buffer.from(s,'base64')); console.log('K1HUD',s.length); }catch(e){ console.log('K1HUD ERR',String(e).slice(0,60)); }
  // 2) ADS red_dot
  await p.evaluate(()=>{ try{ const id=(window.__W&&window.__W.id)||window.__WID; window.__ATTACH.set(id,'optic','red_dot'); }catch(e){} });
  await sleep(900);
  r=await cap(p,'fps'); if(r.d){fs.writeFileSync('/downloads/k2-reddot.jpg',Buffer.from(r.d.split(',')[1],'base64')); console.log('K2',r.d.length);} else console.log('K2 ERR',r.err);
  try{ const s=await p.screenshot({type:'jpeg',quality:85,encoding:'base64'}); fs.writeFileSync('/downloads/k2-reddot-hud.jpg',Buffer.from(s,'base64')); console.log('K2HUD',s.length); }catch(e){ console.log('K2HUD ERR',String(e).slice(0,60)); }
  // 3) HIP
  await p.evaluate(()=>{ try{ window.__ATTACH.set((window.__W&&window.__W.id),'optic',null); window.__PLAYER.P.ads=0; }catch(e){} });
  await sleep(800);
  r=await cap(p,'fps'); if(r.d){fs.writeFileSync('/downloads/k3-hip.jpg',Buffer.from(r.d.split(',')[1],'base64')); console.log('K3',r.d.length);} else console.log('K3 ERR',r.err);
  // 4) building ground level
  r=await cap(p,'building'); if(r.d){fs.writeFileSync('/downloads/k4-building.jpg',Buffer.from(r.d.split(',')[1],'base64')); console.log('K4',r.d.length);} else console.log('K4 ERR',r.err);
  // 5) TPS body in sun
  r=await cap(p,'tps'); if(r.d){fs.writeFileSync('/downloads/k5-tps.jpg',Buffer.from(r.d.split(',')[1],'base64')); console.log('K5',r.d.length);} else console.log('K5 ERR',r.err);
}catch(e){ console.log('FATAL',String(e).slice(0,120)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

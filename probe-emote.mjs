// probe-emote.mjs <outPrefix> <emote1,emote2,...> [delayMs] [optsJSON]
// ياخد لقطة كاملة للجسم لكل إيموت من كاميرا برة اللاعب. الستامب فيه الـHEAD والإيموت.
import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const OUT=process.argv[2]||'/downloads/em';
const LIST=(process.argv[3]||'dance_robot,dance_hiphop,dance_floss,dance_clap,dance_victory').split(',').filter(Boolean);
const DELAY=+(process.argv[4]||300);
const OPTS=process.argv[5]||'{"players":1,"bots":8}';
const STAMP=process.env.STAMP||'no-stamp';
const PORT=9200+Math.floor(Math.random()*60), root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:150000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=915,412']});
try{
  const p=await b.newPage(); await p.setViewport({width:915,height:412,hasTouch:true,isMobile:true});
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));localStorage.setItem('maydan_view','tps');}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:50000});
  await p.waitForFunction('window.__START_MATCH',{timeout:50000,polling:300});
  await p.evaluate(async(OPTSJ)=>{ try{window.__GFXSET&&window.__GFXSET('low')}catch(e){} try{await window.__START_MATCH('map_classic_falcon',OPTSJ);}catch(e){} }, JSON.parse(OPTS));
  console.log('STARTED');
  await p.waitForFunction('window.__CHARS!==null',{timeout:90000,polling:400});
  await p.evaluate(()=>{ try{ window.__VIEW.set('tps'); }catch(e){} });
  await sleep(1500);
  const meta=await p.evaluate(()=>({map:(window.__MAPINFO?window.__MAPINFO():null), view:(window.__VIEW?window.__VIEW.get():null),
    pmodel:!!(window.__PMODEL&&window.__PMODEL()), ui:!!document.getElementById('sq-emote'),
    labels:[...document.querySelectorAll('#sq-emote .it')].map(e=>e.textContent)}));
  console.log('META', JSON.stringify(meta));
  for(const id of LIST){
    const r=await p.evaluate((id)=>{
      const items=[...document.querySelectorAll('#sq-emote .it')];
      const order=['dance_robot','dance_hiphop','dance_floss','dance_clap','dance_victory'];
      const i=order.indexOf(id);
      const btn=items[i]; if(!btn) return {err:'no button '+i};
      btn.click();
      return {clicked:btn.textContent, idx:i, n:items.length};
    }, id);
    await sleep(DELAY);
    const shot=await p.evaluate((S)=>new Promise(res=>{ requestAnimationFrame(()=>{ try{
      const ws=window.__WS,ren=window.__REN,cam=window.__CAMOBJ,P=window.__PLAYER.P,bx=(window.__BOXES||[]);
      try{ren.setPixelRatio(1);}catch(e){} ren.setSize(1280,720,false);
      cam.aspect=1280/720; cam.fov=45;
      // اتجاه بأقل عوائق حوالين اللاعب
      let best={score:1e9,ang:0};
      for(let i=0;i<64;i++){
        const a=i*Math.PI*2/64, ux=Math.cos(a), uz=Math.sin(a); let score=0;
        for(const o of bx){
          const dx=o.x-P.x, dz=o.z-P.z, d=Math.hypot(dx,dz);
          if(d<0.5||d>6) continue;
          const along=dx*ux+dz*uz; if(along<=0) continue;
          const lat=Math.abs(-dx*uz+dz*ux), half=(Math.max(o.w,o.d)/2)+0.5;
          if(lat<half) score += 10/d;
        }
        if(score<best.score) best={score,ang:a};
      }
      const ux=Math.cos(best.ang), uz=Math.sin(best.ang), D=3.8;
      cam.position.set(P.x+ux*D, 1.35, P.z+uz*D);
      cam.lookAt(P.x, 0.95, P.z);
      cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
      ren.render(ws,cam);
      let url=ren.domElement.toDataURL('image/jpeg',0.9);
      const c2=document.createElement('canvas'); c2.width=1280; c2.height=720;
      const g=c2.getContext('2d'); g.drawImage(ren.domElement,0,0,1280,720);
      g.font='bold 21px monospace'; g.textBaseline='bottom';
      g.fillStyle='rgba(0,0,0,0.7)'; g.fillRect(10,662,g.measureText(S).width+18,36);
      g.fillStyle='#00ff88'; g.fillText(S,18,694);
      url=c2.toDataURL('image/jpeg',0.9);
      res({d:url, cur:(window.__PM?window.__PM().cur:null), gunVis:(function(){const pm=window.__PMODEL&&window.__PMODEL(); const gg=pm&&pm.userData&&pm.userData.heldGun; return gg?!!gg.visible:null})(), clear:+best.score.toFixed(2), cam:[+cam.position.x.toFixed(1),+cam.position.z.toFixed(1)], pos:[Math.round(P.x),Math.round(P.z)]});
    }catch(e){ res({err:String(e).slice(0,160)}); } }); }), STAMP+' | '+id);
    if(shot.err){ console.log('ERR', id, shot.err); continue; }
    const f=OUT+'-'+id.replace('dance_','')+'.jpg';
    fs.writeFileSync(f, Buffer.from(shot.d.split(',')[1],'base64'));
    console.log('OK', id, JSON.stringify(r), 'cur='+shot.cur, 'gunVis='+shot.gunVis, 'clear='+shot.clear, 'cam='+JSON.stringify(shot.cam), 'pos='+JSON.stringify(shot.pos), f);
  }
  // لقطة "بعد": بعد ما آخر إيموت يخلص، السلاح لازم يرجع
  await sleep(4200);
  const after=await p.evaluate((S)=>new Promise(res=>{ requestAnimationFrame(()=>{ try{
    const ws=window.__WS,ren=window.__REN,cam=window.__CAMOBJ,P=window.__PLAYER.P;
    try{ren.setPixelRatio(1);}catch(e){} ren.setSize(1280,720,false);
    cam.aspect=1280/720; cam.fov=45;
    const ux=0.7, uz=0.7, D=3.8;
    cam.position.set(P.x+ux*D, 1.35, P.z+uz*D); cam.lookAt(P.x, 0.95, P.z);
    cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
    ren.render(ws,cam);
    const c2=document.createElement('canvas'); c2.width=1280; c2.height=720;
    const g=c2.getContext('2d'); g.drawImage(ren.domElement,0,0,1280,720);
    g.font='bold 21px monospace'; g.textBaseline='bottom';
    g.fillStyle='rgba(0,0,0,0.7)'; g.fillRect(10,662,g.measureText(S).width+18,36);
    g.fillStyle='#00ff88'; g.fillText(S,18,694);
    res({d:c2.toDataURL('image/jpeg',0.9), cur:(window.__PM?window.__PM().cur:null), gunVis:(function(){const pm=window.__PMODEL&&window.__PMODEL(); const gg=pm&&pm.userData&&pm.userData.heldGun; return gg?!!gg.visible:null})()});
  }catch(e){ res({err:String(e).slice(0,160)}); } }); }), STAMP+' | after-emote');
  if(!after.err){ fs.writeFileSync(OUT+'-after.jpg', Buffer.from(after.d.split(',')[1],'base64')); console.log('OK after', 'cur='+after.cur, 'gunVis='+after.gunVis, OUT+'-after.jpg'); }
} finally { await b.close(); srv.close(); }

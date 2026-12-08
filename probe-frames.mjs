import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const MODE=process.argv[2]||'wide', OUT=process.argv[3]||('/downloads/fr-'+MODE+'.jpg');
const OPTS=process.argv[4]||'{}';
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
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));localStorage.setItem('maydan_view','fps');}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:50000});
  await p.waitForFunction('window.__START_MATCH',{timeout:50000,polling:300});
  await p.evaluate(async(OPTSJ)=>{ try{window.__GFXSET&&window.__GFXSET('low')}catch(e){} try{await window.__START_MATCH('map_classic_falcon',OPTSJ);}catch(e){} }, JSON.parse(OPTS));
  console.log('STARTED'); await sleep(3000);
  const info=await p.evaluate((MODE)=>{
    let out={};
    try{ const id=(window.__GUNINFO&&window.__GUNINFO.id)||null; out.wid=id;
      if(MODE==='ads'){ try{ window.__ATTACH.set(id,'optic',null); }catch(e){} window.__PLAYER.P.ads=1; }
      else if(MODE==='reddot'){ try{ window.__ATTACH.set(id,'optic','red_dot'); }catch(e){} window.__PLAYER.P.ads=1; }
      else { window.__PLAYER.P.ads=0; }
      if(MODE==='tps'){ try{ window.__VIEW.set('tps'); }catch(e){} }
      else { try{ window.__VIEW.set('fps'); }catch(e){} }
      out.ads=window.__PLAYER.P.ads;
      const P=window.__PLAYER.P; out.pos=[Math.round(P.x),Math.round(P.z)]; out.chars=!!window.__CHARS; out.charsErr=window.__CHARSERR||null; out.mapinfo=(window.__MAPINFO?window.__MAPINFO():null); out.nrmfix=(window.__NRMFIX||null); out.bots=(window.__BOTS?window.__BOTS.length:null); out.view=(window.__VIEW?window.__VIEW.get():null);
      const names=[]; window.__WS.traverse(o=>{ if(o.name && names.length<80) names.push(o.name); });
      out.names=names;
    }catch(e){ out.err=String(e).slice(0,120); }
    return out;
  }, MODE);
  console.log('STATE', JSON.stringify(info));
  if(MODE==='tps'||MODE==='ads'||MODE==='reddot'){
    const t0=Date.now();
    await p.waitForFunction('window.__CHARS!==null',{timeout:90000,polling:400});
    const ce=await p.evaluate(()=>window.__CHARSERR||null);
    console.log('CHARS_READY after', Date.now()-t0, 'ms charsErr=', JSON.stringify(ce));
    if(ce) console.log('CHARSERR_TEXT', String(ce).slice(0,300));
  }
  if(MODE==='wide'){
    const spot=await p.evaluate(()=>{
      const P=window.__PLAYER.P, bx=(window.__BOXES||[]);
      let best={score:-1e9,ang:0};
      for(let i=0;i<48;i++){
        const a=i*Math.PI*2/48, ux=Math.cos(a), uz=Math.sin(a); let score=0;
        for(const o of bx){
          const dx=o.x-P.x, dz=o.z-P.z, d=Math.hypot(dx,dz);
          if(d<1||d>140) continue;
          const along=dx*ux+dz*uz; if(along<=0) continue;
          const lat=Math.abs(-dx*uz+dz*ux), half=(Math.max(o.w,o.d)/2)+1.5;
          if(lat<half && o.h>2.5) score += Math.min(6, half/d*60);
        }
        if(-score>best.score) best={score:-score,ang:a};
      }
      const ux=Math.cos(best.ang), uz=Math.sin(best.ang);
      P.x=ux*150; P.z=uz*150;
      return {dir:[+ux.toFixed(2),+uz.toFixed(2)], clear:Math.round(best.score), spot:[Math.round(P.x),Math.round(P.z)]};
    });
    console.log('SPOT', JSON.stringify(spot));
    await sleep(1500);
  }
  await sleep(1200);
  const d=await p.evaluate((MODE)=>new Promise(res=>{ requestAnimationFrame(()=>{ try{
    const ws=window.__WS,ren=window.__REN,cam=window.__CAMOBJ; const P=window.__PLAYER.P;
    try{ren.setPixelRatio(1);}catch(e){} ren.setSize(1280,720,false);
    cam.aspect=1280/720;
    const extra={};
    if(MODE==='wide'){
      cam.fov=74;
      const px=P.x, pz=P.z, r=Math.hypot(px,pz)||1, ux=px/r, uz=pz/r;
      cam.position.set(px, cam.position.y, pz);
      cam.lookAt(px+ux*500, cam.position.y+9, pz+uz*500);
      extra.eyeY=+cam.position.y.toFixed(2); extra.dir=[+ux.toFixed(2),+uz.toFixed(2)];
    } else if(MODE==='street'){
      cam.fov=72;
      const bx=(window.__BOXES||[]);
      let best={score:-1e9,ang:0};
      for(let i=0;i<64;i++){
        const a=i*Math.PI*2/64, ux=Math.cos(a), uz=Math.sin(a); let score=0;
        for(const o of bx){
          const dx=o.x-P.x, dz=o.z-P.z, d=Math.hypot(dx,dz);
          if(d<1||d>45) continue;
          const along=dx*ux+dz*uz; if(along<=0) continue;
          const lat=Math.abs(-dx*uz+dz*ux), half=(Math.max(o.w,o.d)/2);
          if(lat<half+0.6) score += Math.min(8, 60/d);
        }
        if(-score>best.score) best={score:-score,ang:a};
      }
      const ux=Math.cos(best.ang), uz=Math.sin(best.ang);
      cam.position.set(P.x, cam.position.y, P.z);
      cam.lookAt(P.x+ux*30, cam.position.y-1.5, P.z+uz*30);
      extra.clear=Math.round(best.score); extra.dir=[+ux.toFixed(2),+uz.toFixed(2)]; extra.eyeY=+cam.position.y.toFixed(2);
    } else if(MODE==='wall'){
      cam.fov=68;
      const all=(window.__BOXES||[]);
      // town centre, so "outward" points away from the settlement
      let cx=0,cz=0; for(const o of all){cx+=o.x;cz+=o.z;} cx/=Math.max(1,all.length); cz/=Math.max(1,all.length);
      const bx=all.filter(o=>o&&o.h>=2.2&&Math.max(o.w,o.d)>=4.5&&/paint|plaster|mud|brick|stucco/i.test(String(o.k||'')));
      const near=bx.map(o=>({o,d:Math.hypot(o.x-P.x,o.z-P.z)})).sort((a,b)=>a.d-b.d).slice(0,10);
      extra.nBoxes=all.length; extra.nHouse=bx.length;
      extra.cands=near.slice(0,5).map(e=>({d:Math.round(e.d),k:e.o.k,w:+e.o.w.toFixed(1),dd:+e.o.d.toFixed(1),h:+e.o.h.toFixed(1)}));
      if(near.length){
        const o=near[0].o;
        let ox=o.x-cx, oz=o.z-cz; const L=Math.hypot(ox,oz)||1; ox/=L; oz/=L;
        const off=(Math.max(o.w,o.d)/2)+7;
        cam.position.set(o.x+ox*off, 2.4, o.z+oz*off);
        cam.lookAt(o.x, 2.5, o.z);
        extra.target=o.k+' w'+o.w.toFixed(1)+' d'+o.d.toFixed(1)+' h'+o.h.toFixed(1)+' @'+Math.round(o.x)+','+Math.round(o.z);
        extra.cam=[+cam.position.x.toFixed(1),+cam.position.z.toFixed(1)];
      } else {
        cam.position.set(P.x+9, 2.4, P.z+9); cam.lookAt(P.x, 2.4, P.z);
      }
    } else if(MODE==='tps'){
      cam.fov=62; cam.position.set(P.x-3.4,1.9,P.z+3.4); cam.lookAt(P.x,1.15,P.z);
      extra.chars=!!window.__CHARS; extra.charsErr=window.__CHARSERR||null;
    } else {
      // ads: same framing as probe-one
    }
    cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
    ren.render(ws,cam);
    res({d:ren.domElement.toDataURL('image/jpeg',0.88), ads:!!P.ads, extra});
  }catch(e){ res({err:String(e).slice(0,160)}); } }); }), MODE);
  if(d.d){ fs.writeFileSync(OUT, Buffer.from(d.d.split(',')[1],'base64')); console.log('OK',MODE,OUT,d.d.length,'ads',d.ads, JSON.stringify(d.extra||{}).slice(0,600)); }
  else console.log('ERR',JSON.stringify(d).slice(0,200));
}catch(e){ console.log('FATAL',String(e).slice(0,140)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }

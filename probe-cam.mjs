// probe-cam.mjs <A|D|D0> <out.jpg> [variant] [optsJSON]
// كاميرا الخرايط الرسمية (A/D) + قاعدة الشمس (الهدف عند نقطة النظر) + ستامب + عدّ 404
import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const MODE=process.argv[2]||'D', OUT=process.argv[3]||('/downloads/cam-'+MODE+'.jpg');
const VARIANT=+(process.argv[4]||4);
const OPTS=process.argv[5]||'{"players":1,"bots":8}';
const STAMP=process.env.STAMP||'no-stamp';
const CAMS={
  A:{pos:[27.5,1.7,-28.1], tgt:[49.0,1.9,-6.8], fov:64},
  D:{pos:[7.5,1.7,-46.0],  tgt:[7.5,1.9,-80.6], fov:64},
  D0:{pos:[7.5,1.7,-50.6], tgt:[7.5,1.9,-80.6], fov:64},
};
const PORT=9200+Math.floor(Math.random()*60), root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
let miss=0, missList=[];
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){miss++; if(missList.length<6) missList.push(u); r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:150000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=915,412']});
try{
  const p=await b.newPage(); await p.setViewport({width:915,height:412,hasTouch:true,isMobile:true});
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));localStorage.setItem('maydan_view','fps');}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:50000});
  await p.waitForFunction('window.__START_MATCH',{timeout:50000,polling:300});
  const opts=Object.assign(JSON.parse(OPTS),{variant:VARIANT,__map:process.env.MAP||'map_classic_falcon'});
  await p.evaluate(async(O)=>{ try{window.__GFXSET&&window.__GFXSET('high')}catch(e){} try{await window.__START_MATCH(O.__map||'map_classic_falcon',O);}catch(e){} }, opts);
  await p.waitForFunction('window.__CHARS!==null',{timeout:90000,polling:400});
  await sleep(+(process.env.SETTLE||2500));
  if (process.env.GRADE !== undefined && process.env.GRADE !== '') {
    const gv = await p.evaluate((g)=>(window.__VP?window.__VP({grade:+g}):null), process.env.GRADE);
    console.log('VP', JSON.stringify(gv));
    await sleep(600);
  }
  const C=CAMS[MODE]||CAMS.D;
  const shot=await p.evaluate((C,S)=>new Promise(res=>{ requestAnimationFrame(()=>{ try{
    const ws=window.__WS,ren=window.__REN,cam=window.__CAMOBJ;
    try{ren.setPixelRatio(1);}catch(e){} ren.setSize(1280,720,false);
    cam.aspect=1280/720; cam.fov=C.fov;
    cam.position.set(C.pos[0],C.pos[1],C.pos[2]);
    cam.lookAt(C.tgt[0],C.tgt[1],C.tgt[2]);
    cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
    // قاعدة الشمس: الهدف عند نقطة النظر على الأرض، والاتجاه ٢٥ درجة
    let sun=null; ws.traverse(o=>{ if(o.isDirectionalLight && !sun) sun=o; });
    if(sun){ const n=[0.748,0.4224,0.512];
      try{ sun.target.position.set(C.tgt[0],0,C.tgt[2]); sun.target.updateMatrixWorld(true); }catch(e){}
      sun.position.set(C.tgt[0]+n[0]*100, n[1]*100, C.tgt[2]+n[2]*100);
      sun.updateMatrixWorld(true);
    }
    ren.render(ws,cam);
    const c2=document.createElement('canvas'); c2.width=1280; c2.height=720;
    const g=c2.getContext('2d'); g.drawImage(ren.domElement,0,0,1280,720);
    g.font='bold 21px monospace'; g.textBaseline='bottom';
    g.fillStyle='rgba(0,0,0,0.7)'; g.fillRect(10,622,g.measureText(S).width+18,34);
    g.fillStyle='#00ff88'; g.fillText(S,18,652);
    const mi=(window.__MAPINFO?window.__MAPINFO():null); const nb=(window.__BOTS?window.__BOTS().length:0);
      const c3=document.createElement('canvas'); c3.width=1280; c3.height=720; const g3=c3.getContext('2d'); g3.drawImage(c2,0,0);
      const real=' | var'+(mi?mi.variant:'?')+' | bots'+nb+' | scale'+(mi?mi.scale:'?');
      g3.font='bold 21px monospace'; g3.textBaseline='bottom';
      g3.fillStyle='rgba(0,0,0,0.7)'; g3.fillRect(10,660,g3.measureText(S+real).width+18,34);
      g3.fillStyle='#00ff88'; g3.fillText(S+real,18,690);
      res({d:c3.toDataURL('image/jpeg',0.92), real, sun:!!sun, mapinfo:(window.__MAPINFO?window.__MAPINFO():null), bots:(window.__BOTS?window.__BOTS.length:null)});
  }catch(e){ res({err:String(e).slice(0,200)}); } }); }), C, STAMP+' | cam '+MODE+' | grade='+(process.env.GRADE===undefined?'default':process.env.GRADE));
  if(shot.err) console.log('ERR', shot.err);
  else { fs.writeFileSync(OUT, Buffer.from(shot.d.split(',')[1],'base64'));
    console.log('OK cam', MODE, 'stamp='+shot.real, 'sun='+shot.sun, 'mapinfo='+JSON.stringify(shot.mapinfo), 'bots='+shot.bots, OUT); }
  console.log('HTTP_404', miss, missList.join(','));
} finally { await b.close(); srv.close(); }

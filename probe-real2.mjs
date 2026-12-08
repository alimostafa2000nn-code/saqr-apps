// probe-real.mjs — اللعبة الحقيقية: www/index.html، بداية ماتش من غير أي حقن، ولقطة زي ما اللاعب شايفها
import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const OUT=process.argv[2]||'/downloads/real.png';
const CARD=process.env.CARD||'';   // اسم كارت الخريطة: واو / الساحة
const PORT=9200+Math.floor(Math.random()*60), root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:150000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=1280,720']});
try{
  const p=await b.newPage(); await p.setViewport({width:1280,height:720});
  p.on('pageerror',e=>console.log('PAGEERR',String(e).slice(0,160)));
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:50000});
  await sleep(4000);
  // ١) إيه اللي على الشاشة؟
  const dump=await p.evaluate(()=>{ const out=[];
    document.querySelectorAll('button,[role=button],.btn,.card,.mode,.it,div,span').forEach(el=>{
      const t=(el.textContent||'').trim(); if(!t||t.length>24) return;
      const r=el.getBoundingClientRect(); if(r.width<8||r.height<8) return;
      out.push({tag:el.tagName, id:el.id||'', cls:(el.className||'').toString().slice(0,24), t});
    });
    const seen=new Set(); return out.filter(o=>{const k=o.tag+o.cls+o.t; if(seen.has(k))return false; seen.add(k); return true;}).slice(0,40);
  });
  console.log('DOM', JSON.stringify(dump));
  // ٢) اضغط أي حاجة شكلها بداية
  const clicked=[];
  for(const re of [/^(لعب|ابدأ|بدء|start|العب)/i, /سولو|تدريب|solo|فريق|باتل|معركة/i, /جاهز|تأكيد|اختيار/i]){
    const hit=await p.evaluate((res)=>{
      const rx=new RegExp(res,'i');
      for(const el of document.querySelectorAll('button,[role=button],.btn,.card,.mode,.it,div')){
        const t=(el.textContent||'').trim(); if(!t||t.length>24||!rx.test(t)) continue;
        const r=el.getBoundingClientRect(); if(r.width<20||r.height<16) continue;
        el.click(); return t;
      } return null;
    }, re.source);
    if(hit){ clicked.push(hit); await sleep(2500); }
  }
  console.log('CLICKED', JSON.stringify(clicked));
  if(CARD){
    const picked=await p.evaluate((id)=>{
      const el=document.querySelector('[data-map="'+id+'"]');
      if(el){ el.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})); el.dispatchEvent(new PointerEvent('pointerup',{bubbles:true})); return 'pointerdown '+id; }
      return null;
    }, CARD);
    console.log('CARD', JSON.stringify(picked)); await sleep(2000);
  }
  // نافذة الاسم: نكتب اسم ونضغط ابدأ التدريب (ده المسار الحقيقي)
  await sleep(1500);
  const named=await p.evaluate(()=>{
    const inp=document.querySelector('input');
    if(inp){ inp.focus(); inp.value='علي'; inp.dispatchEvent(new Event('input',{bubbles:true})); }
    let hit=null;
    document.querySelectorAll('button,[role=button],.btn,div,span').forEach(el=>{
      const t=(el.textContent||'').trim();
      if(hit) return;
      if(t==='ابدأ التدريب'||t==='ابدأ اللعب'||t==='ابدأ'){ hit=el; }
    });
    if(hit){ hit.click(); return hit.tagName+':'+hit.className+':'+hit.textContent.trim(); }
    return null;
  });
  console.log('NAMED', JSON.stringify(named));
  for(let i=0;i<8;i++){
    const t=await p.evaluate(()=>{
      const want=['جاهز','ابدأ التدريب','تمام','تخطي','التالي','موافق'];
      let hit=null;
      document.querySelectorAll('button,[role=button],.btn,div').forEach(el=>{
        const t=(el.textContent||'').trim(); const r=el.getBoundingClientRect();
        if(r.width<40||r.height<20) return;
        if(want.includes(t)) hit=el;   // آخر واحد في ترتيب الـDOM = الأعمق/الأعلى
      });
      if(hit){ hit.click(); return hit.tagName+':'+hit.textContent.trim(); } return null;
    });
    if(!t) break; console.log('STEP', i, t); await sleep(1800);
  }
  // اقفل التعليم لو ظهر
  const skip=await p.evaluate(()=>{ for(const el of document.querySelectorAll('div,button,span')){
      const t=(el.textContent||'').trim(); if(/تخطي التعليم|تخطى|تخطي/.test(t)&&t.length<20){ const r=el.getBoundingClientRect(); if(r.width>30){ el.click(); return t; } } } return null; });
  if(skip) console.log('SKIP', skip);
  // انزل لتحت واضغط أي زر بدء ظاهر
  const bottom=await p.evaluate(()=>{ window.scrollTo(0,document.body.scrollHeight);
    const cands=[]; document.querySelectorAll('button,[role=button],.btn,div').forEach(el=>{
      const t=(el.textContent||'').trim(); const r=el.getBoundingClientRect();
      if(r.width>60&&r.height>24&&/^(ابدأ|جاهز|ابدأ اللعب|ابدأ التدريب)$/.test(t)) cands.push({t, y:Math.round(r.top)});
    }); return cands; });
  console.log('BOTTOM', JSON.stringify(bottom));
  const go=await p.evaluate(()=>{ let hit=null; document.querySelectorAll('button,[role=button],.btn,div').forEach(el=>{
      const t=(el.textContent||'').trim(); const r=el.getBoundingClientRect();
      if(r.width>60&&r.height>24&&/^(ابدأ|جاهز|ابدأ اللعب|ابدأ التدريب)$/.test(t)) hit=el; });
    if(hit){ hit.click(); return hit.textContent.trim(); } return null; });
  if(go) console.log('GO', go);
  await sleep(7000);
  const st=await p.evaluate(()=>({started:!!window.__PLAYER, match:!!window.__WS, mapinfo:(window.__MAPINFO?window.__MAPINFO():null),
    view:(window.__VIEW?window.__VIEW.get():null), bots:(window.__BOTS?window.__BOTS().length:null),
    url:location.href, canvas:(function(){const c=document.querySelector('canvas'); return c?[c.width,c.height]:null})()}));
  console.log('STATE', JSON.stringify(st));
  await p.screenshot({path:OUT});
  console.log('SHOT', OUT);
} finally { await b.close(); srv.close(); }

// Touch controls: left stick moves, right half drags to look, editable round buttons.
// Button positions/sizes are per-device and saved in localStorage.
const KEY='maydan_btns_v2';
const DEF=[
  /* أرقام ببجي الحقيقية (علي ٩:٣٠، من فريم ١٢٨٠×٥٩٠): x% , y% من الشاشة، والقطر % من أصغر ضلع.
     دي القيم الابتدائية بس — اللاعب يغيّرها من محرّر الأزرار وبتتحفظ في localStorage. */
  {id:'fire',  t:'نار',   x:.78, y:.68, s:.18, act:'fire'},
  {id:'ads',   t:'تصويب', x:.72, y:.78, s:.10, act:'ads'},
  {id:'reload',t:'تعمير', x:.57, y:.92, s:.10, act:'reload'},
  {id:'swap',  t:'بدّل',  x:.56, y:.72, s:.15, act:'swap'},
];
const MIN_PX=40;   // أصغر حجم مسموح للزر (علي ٩:٣٠)
const ICON = {
  fire: '<svg viewBox="0 0 24 24" width="62%" height="62%"><path d="M3 10.2h10.4l5.6 1.8-5.6 1.8H3z" fill="#fff" transform="rotate(-38 12 12)"/></svg>',
  ads: '<svg viewBox="0 0 24 24" width="70%" height="70%"><circle cx="12" cy="12" r="6.4" stroke="#fff" stroke-width="2.2" fill="none"/><path d="M12 2.4v4M12 17.6v4M2.4 12h4M17.6 12h4" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="12" r="1.5" fill="#fff"/></svg>',
  reload: '<svg viewBox="0 0 24 24" width="70%" height="70%"><path d="M19.5 12a7.5 7.5 0 1 1-2.6-5.7" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M19.8 3.6v4.6h-4.6" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  swap: '<svg viewBox="0 0 24 24" width="70%" height="70%"><path d="M4 8.5h13" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><path d="M13.5 5 17 8.5 13.5 12" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 15.5H7" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><path d="M10.5 12 7 15.5 10.5 19" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
function loadLayout(){
  let saved={};
  try{saved=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){saved={}}
  return DEF.map(b=>Object.assign({},b,saved[b.id]||{}));
}
function saveLayout(list){
  const o={};for(const b of list)o[b.id]={x:b.x,y:b.y,s:b.s,op:b.op};
  try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}
}
// الحساسية (بند ٢٢١) واليد الشمال (بند ٢٢٥) جايين من settings.js عن طريق window.__SENS وكلاس lefty
// على <html>، عشان الملف ده مايستوردش settings.js (مافيش دورة استيراد).
function sens(){
  const s=(typeof window!=='undefined'&&window.__SENS)||{};
  return {g:+s.g||1,s:+s.s||1};
}
function isLefty(){try{return document.documentElement.classList.contains('lefty')}catch(e){return false}}
export function initTouch(P,keys,shoot,reload,onSwitch){
  if(!('ontouchstart' in window)&&!/Android|iPhone/i.test(navigator.userAgent)&&!location.search.includes('touch'))return;
  const root=document.createElement('div');root.id='tc';
  root.style.cssText='position:fixed;inset:0;touch-action:none;z-index:5';
  document.body.appendChild(root);
  const layout=loadLayout();
  let editing=false;

  // movement stick (fixed)
  const base=document.createElement('div'),knob=document.createElement('div');
  // قرار ٨:١٠: العصا دايرة ١٣٠px مركزها (٩٠،٧٧٠) على ٤١٢x٩١٥
  base.style.cssText='position:absolute;border-radius:50%;background:#ffffff12;border:2px solid #ffffff33';
  knob.style.cssText='position:absolute;border-radius:50%;background:#ffffff2e;border:2px solid #ffffff55';
  root.appendChild(base);root.appendChild(knob);

  const els={};
  // بند ٢٢٥: اليد الشمال بتعكس مكان كل زر (والعصا) على المحور الأفقي، والنص بيفضل مقروء.
  const place=(b,el)=>{
    const m=Math.min(innerWidth,innerHeight);
    const sz=Math.max(MIN_PX, b.s*m);
    if(b.op!=null) el.style.opacity=String(b.op);
    el.style.width=el.style.height=sz+'px';
    if(b.lt){
      el.style.left=(b.lt[0]*innerWidth-sz/2)+'px'; el.style.top=(b.lt[1]*innerHeight-sz/2)+'px';
      el.style.right=''; el.style.bottom='';
    } else if(b.br){
      const rr=b.br[0]*m/100, bb=b.br[1]*m/100;
      if(isLefty()){el.style.left=rr+'px';el.style.right=''}else{el.style.right=rr+'px';el.style.left=''}
      el.style.bottom=bb+'px'; el.style.top='';
      return;
    }
    const x=isLefty()?1-b.x:b.x;
    el.style.left=(x*innerWidth-sz/2)+'px';
    el.style.top=(b.y*innerHeight-sz/2)+'px';
    el.style.right=''; el.style.bottom='';
  };
  /* العصا: مركزها ١٨٪ أفقي و٧٨٪ رأسي، قطرها ٢٢٪ من أصغر ضلع (ببجي) */
  const STICK={x:.18,y:.78,d:.22};
  const placeStick=()=>{
    const m=Math.min(innerWidth,innerHeight);
    const d=Math.max(MIN_PX, STICK.d*m), k=d*0.68;
    const l=isLefty();
    const cx=(l?1-STICK.x:STICK.x)*innerWidth, cy=STICK.y*innerHeight;
    base.style.width=base.style.height=d+'px';
    base.style.left=(cx-d/2)+'px'; base.style.top=(cy-d/2)+'px';
    base.style.right=''; base.style.bottom='';
    knob.style.width=knob.style.height=k+'px';
    knob.style.left=(cx-k/2)+'px'; knob.style.top=(cy-k/2)+'px';
    knob.style.right=''; knob.style.bottom='';
  };
  placeStick();
  for(const b of layout){
    const el=document.createElement('div');
    el.innerHTML=ICON[b.id]||b.t;
    el.dataset.id=b.id;
    el.style.cssText='position:absolute;border-radius:50%;display:flex;align-items:center;justify-content:center;'+
      'color:#fff;font:bold 4vmin sans-serif;user-select:none;text-shadow:0 1px 2px #0008;transition:transform .07s ease;'+
      'background:'+(b.act==='fire'?'#d9402088':'#ffffff20')+';border:2px solid '+(b.act==='fire'?'#ff6a4a99':'#ffffff55');
    root.appendChild(el);els[b.id]=el;place(b,el);
  }
  // الزرار العايم ⚙ اتشال من فوق اللعب (كان بيزحم جنب الميني ماب) وبقى صف في الإعدادات.
  // وقت التعديل بس بيظهر زر «خلصت» في نفس الركن، وبيشتغل باللمس والكليك الاتنين.
  const done=document.createElement('div');
  done.textContent='✓';
  done.style.cssText='position:absolute;right:2vmin;top:2vmin;width:11vmin;height:11vmin;border-radius:50%;'+
    'display:none;align-items:center;justify-content:center;background:#0a84ffcc;border:2px solid #ffffff88;'+
    'color:#fff;font:bold 5vmin sans-serif;z-index:60';
  root.appendChild(done);

  const byId=id=>layout.find(b=>b.id===id);
  const hit=(t)=>{
    for(const b of layout){
      const el=els[b.id],r=el.getBoundingClientRect();
      if(t.clientX>=r.left&&t.clientX<=r.right&&t.clientY>=r.top&&t.clientY<=r.bottom)return b;
    }
    return null;
  };
  const doAct=b=>{
    if(b.act==='fire'){P.firing=1;shoot()}
    else if(b.act==='ads'){P.ads=P.ads?0:1}
    else if(b.act==='reload')reload();
    else if(b.act==='swap'&&onSwitch)onSwitch();
  };

  // بند ٢٣٢: رد فعل بصري على كل ضغطة (الزر بيصغر شوية وبيرجع).
  const press=b=>{
    const e=els[b.id];if(!e)return;
    e.style.transform='scale(.9)';
    clearTimeout(e._pt);
    e._pt=setTimeout(()=>{e.style.transform=''},110);
  };
  let mid=null,lid=null,mo,lp,fid=null,drag=null,cid=null,cp=null;
  root.addEventListener('touchstart',e=>{e.preventDefault();
    for(const t of e.changedTouches){
      if(editing){
        const b=hit(t);
        if(b){sel=b.id;syncBar();drag={b,t0:{x:t.clientX,y:t.clientY},orig:{x:b.x,y:b.y}};continue}
      }
      const b=hit(t);
      if(b&&b.act==='cam'){press(b);cid=t.identifier;cp={x:t.clientX,y:t.clientY};continue}
      if(b){press(b);if(b.act==='fire'){fid=t.identifier;P.firing=1;shoot();els[b.id].style.background='#ff4a2acc'}
        else doAct(b);continue}
      if(t.clientX<innerWidth*.42&&mid===null){mid=t.identifier;mo={x:t.clientX,y:t.clientY}}
      else if(lid===null){lid=t.identifier;lp={x:t.clientX,y:t.clientY}}
    }},{passive:false});
  root.addEventListener('touchmove',e=>{e.preventDefault();
    const SS=sens();
    for(const t of e.changedTouches){
      if(drag){
        const b=drag.b;
        if(b.br)delete b.br; // لما اللاعب يسحب الزرار، يتحول لإحداثيات حرّة
        b.x=drag.orig.x+(t.clientX-drag.t0.x)/innerWidth;
        b.y=drag.orig.y+(t.clientY-drag.t0.y)/innerHeight;
        b.x=Math.max(.05,Math.min(.95,b.x));b.y=Math.max(.05,Math.min(.95,b.y));
        place(b,els[b.id]);continue;
      }
      if(t.identifier===mid){const dx=(t.clientX-mo.x)/50,dy=(t.clientY-mo.y)/50;
        keys.KeyD=dx>.3;keys.KeyA=dx<-.3;keys.KeyS=dy>.3;keys.KeyW=dy<-.3;
        const l=Math.min(1,Math.hypot(dx,dy)),a=Math.atan2(dy,dx);
        knob.style.transform=`translate(${Math.cos(a)*l*30}px,${Math.sin(a)*l*30}px)`}
      else if(t.identifier===cid){const k=P.ads?.0025*SS.s:.005*SS.g;
        P.yaw-=(t.clientX-cp.x)*k;
        P.pitch=Math.max(-1.4,Math.min(1.4,P.pitch-(t.clientY-cp.y)*k));
        cp={x:t.clientX,y:t.clientY}}
      else if(t.identifier===lid){const k=P.ads?.0025*SS.s:.005*SS.g;
        P.yaw-=(t.clientX-lp.x)*k;
        P.pitch=Math.max(-1.4,Math.min(1.4,P.pitch-(t.clientY-lp.y)*k));
        lp={x:t.clientX,y:t.clientY}}
    }},{passive:false});
  const end=e=>{for(const t of e.changedTouches){
    if(drag){saveLayout(layout);drag=null}
    if(t.identifier===mid){mid=null;keys.KeyW=keys.KeyA=keys.KeyS=keys.KeyD=0;knob.style.transform=''}
    if(t.identifier===lid)lid=null;
    if(t.identifier===cid){cid=null;cp=null}
    if(t.identifier===fid){fid=null;P.firing=0;for(const b of layout)if(b.act==='fire')
      els[b.id].style.background='#d9402088'}}};
  // شبكة أمان (عطل «بتحرك خطوة وبعدين بتقف»): بعد كل نهاية لمسة بنشوف الإصبع اللي ماسك الحركة
  // لسه موجود في اللمسات الشغالة ولا لأ. لو مش موجود (touchcancel بإصبع تاني، أو الـWebView قطع
  // الحدث) بنصفّر الحركة بدل ما mid يفضل ماسك للأبد والجزء الشمال من الشاشة يبقى ميت والضرب شغال.
  const endSafe=e=>{
    end(e);
    const live=e.touches||[];
    let hasMid=false,hasLid=false,hasCid=false,hasFid=false;
    for(const t of live){
      if(t.identifier===mid)hasMid=true;
      if(t.identifier===lid)hasLid=true;
      if(t.identifier===cid)hasCid=true;
      if(t.identifier===fid)hasFid=true;
    }
    if(mid!==null&&!hasMid){mid=null;keys.KeyW=keys.KeyA=keys.KeyS=keys.KeyD=0;knob.style.transform=''}
    if(lid!==null&&!hasLid)lid=null;
    if(cid!==null&&!hasCid){cid=null;cp=null}
    if(fid!==null&&!hasFid){fid=null;P.firing=0}
  };
  // لو التطبيق خرج من الشاشة أو الصفحة اتخفت والإصبع لسه مرفوع: نصفّر كل حاجة
  const clearAll=()=>{
    mid=null;lid=null;cid=null;fid=null;cp=null;lp=null;drag=null;
    keys.KeyW=keys.KeyA=keys.KeyS=keys.KeyD=0;
    P.firing=0;
    knob.style.transform='';
  };
  addEventListener('blur',clearAll);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)clearAll()});
  root.addEventListener('touchend',endSafe);root.addEventListener('touchcancel',endSafe);

  /* ---- لوحة محرّر الأزرار: حجم + شفافية + إعادة ضبط (علي ٩:٣٠) ---- */
  let sel = layout[0] ? layout[0].id : null;
  const bar = document.createElement('div');
  bar.id = 'tc-edit';
  bar.style.cssText = 'position:absolute;left:50%;transform:translateX(-50%);bottom:1.5vmin;display:none;align-items:center;gap:8px;' +
    'padding:6px 10px;border-radius:12px;background:#0b0e14ee;border:1px solid #ffffff33;z-index:70;font:700 12px Cairo,sans-serif;color:#fff';
  const mkLbl = t => { const d = document.createElement('div'); d.textContent = t; d.style.cssText = 'opacity:.85'; return d; };
  const mkRange = (min, max, fn) => { const i = document.createElement('input'); i.type = 'range'; i.min = min; i.max = max;
    i.style.cssText = 'width:110px'; i.addEventListener('input', () => fn(+i.value)); return i; };
  const sizeR = mkRange(10, 40, v => { const b = byId(sel); if (!b) return; b.s = v / 100; place(b, els[b.id]); });
  const opR = mkRange(30, 100, v => { const b = byId(sel); if (!b) return; b.op = v / 100; els[b.id].style.opacity = String(b.op); });
  const resetB = document.createElement('div');
  resetB.textContent = 'إعادة ضبط';
  resetB.style.cssText = 'padding:5px 10px;border-radius:9px;background:#d8b45a;color:#111;font:800 12px Cairo,sans-serif';
  resetB.addEventListener('pointerdown', () => {
    for (const d of DEF) { const b = byId(d.id); if (!b) continue; b.x = d.x; b.y = d.y; b.s = d.s; b.op = 1; place(b, els[b.id]); }
    saveLayout(layout); syncBar();
  });
  bar.appendChild(mkLbl('الحجم')); bar.appendChild(sizeR);
  bar.appendChild(mkLbl('شفافية')); bar.appendChild(opR);
  bar.appendChild(resetB);
  root.appendChild(bar);
  const syncBar = () => {
    const b = byId(sel);
    if (b) { sizeR.value = String(Math.round((b.s || .15) * 100)); opR.value = String(Math.round((b.op == null ? 1 : b.op) * 100)); }
    for (const x of layout) { const e = els[x.id]; if (e) e.style.outline = (editing && x.id === sel) ? '2px solid #ffd93d' : 'none'; }
  };

  const setEdit=on=>{
    editing=!!on;
    root.style.background=editing?'#00000022':'';
    done.style.display=editing?'flex':'none';
    bar.style.display=editing?'flex':'none';
    for(const b of layout)els[b.id].style.opacity=editing?String(b.op==null?.85:b.op):String(b.op==null?1:b.op);
    syncBar();
    if(!editing)saveLayout(layout);
  };
  const stopEdit=e=>{e.preventDefault();e.stopPropagation();setEdit(false)};
  done.addEventListener('touchstart',stopEdit,{passive:false});
  done.addEventListener('click',stopEdit);
  window.__LAYOUT={toggle:()=>setEdit(!editing),set:setEdit,isEditing:()=>editing};

  addEventListener('resize',()=>{for(const b of layout)place(b,els[b.id])});
  addEventListener('saqr:layout',()=>{placeStick();for(const b of layout)place(b,els[b.id])});
  window.__BTN=()=>({editing,sel,layout:layout.map(b=>({id:b.id,x:+b.x.toFixed(3),y:+b.y.toFixed(3),s:b.s,op:b.op==null?1:b.op}))});
}

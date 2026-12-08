// Touch controls: left stick moves, right half drags to look, editable round buttons.
// Button positions/sizes are per-device and saved in localStorage.
// حالة السلاح (W) عشان الأزرار تظهر وتختفي حسب اللي في إيدك — قراءة بس، مفيش أي كتابة هنا.
import { W as WPN } from './modules/weapons.js';
const KEY='maydan_btns_v2';
/* أرقام ببجي موبايل (نسبة من الشاشة، من فريمات مرجع): x,y = مركز الزر كنسبة،
   s = القطر كنسبة من أصغر ضلع. المصدر: جدول المرجع — أي تعديل هنا بس. */
const PUBG = {
  stick: { x: .129, y: .717, s: .155 },   // جويستيك ٠–٢٠٪ × ٦١–٩٧٪
  fire:  { x: .852, y: .750, s: .118 },   // نار ٩٠–١٠٠٪ × ٦٢–٧٩٪
  ads:   { x: .952, y: .525, s: .043 },   // تصويب ٩٢–٩٩٪ × ٤٧–٥٨٪
  reload:{ x: .064, y: .512, s: .113 },   // جوه بلوك الذخيرة/السلاح ٥٥–٧٥٪ × ٨٣–٩٦٪
  swap:  { x: .915, y: .955, s: .075 },
};
const DEF=[
  {id:'stick', t:'العصا',  x:PUBG.stick.x,  y:PUBG.stick.y,  s:PUBG.stick.s,  act:'stick'},
  {id:'fire',  t:'نار',    x:PUBG.fire.x,   y:PUBG.fire.y,   s:PUBG.fire.s,   act:'fire'},
  {id:'ads',   t:'تصويب',  x:PUBG.ads.x,    y:PUBG.ads.y,    s:PUBG.ads.s,    act:'ads'},
  {id:'reload',t:'تعمير', x:PUBG.reload.x, y:PUBG.reload.y, s:PUBG.reload.s, act:'reload'},
  {id:'swap',  t:'بدّل',  x:PUBG.swap.x,   y:PUBG.swap.y,   s:PUBG.swap.s,   act:'swap'},
];
/* ===== نظام أيقونات واحد =====
   كل أيقونات الـHUD بتمر من هنا: سُمك خط موحّد ٢٫٢، حجم ٧٠٪ جوه الزر، وحد أسود
   (نسخة من نفس المسار بلون أسود وأتخن ١٫٢px ورا الأبيض) عشان تبان على أي خلفية. */
const ICON_STROKE = 2.2, ICON_OUTLINE = 1.2, ICON_PCT = '70%';
/* ألوان شيت المرجع ٦×: أبيض بارد للأيقونات، وأبيض دافي للرصاصة بس. */
const ICON_WHITE = '#ffffff', ICON_BULLET = '#ffffff';
function iconFix(html, pct) {
  if (typeof html !== 'string' || html.indexOf('<svg') < 0) return html;
  const m = html.match(/^\s*<svg([^>]*)>([\s\S]*)<\/svg>\s*$/);
  if (!m) return html;
  const size = pct ? (Math.round(pct * 1000) / 10) + '%' : ICON_PCT;
  const attrs = m[1].replace(/\s(width|height)="[^"]*"/g, '');
  const base = m[2].replace(/stroke-width="[0-9.]+"/g, 'stroke-width="' + ICON_STROKE + '"');
  const inner = base.replace(/#fff|#cdd4d4|#c8c6b8|currentColor/gi, ICON_WHITE);
  const blk = base.replace(/#fff|#cdd4d4|#c8c6b8|currentColor/gi, '#000')
    .replace(/stroke-width="[0-9.]+"/g, 'stroke-width="' + (ICON_STROKE + ICON_OUTLINE).toFixed(1) + '"')
    .replace(/fill="#000"/g, 'fill="#000" stroke="#000" stroke-width="1.6"');
  return '<svg' + attrs + ' width="' + size + '" height="' + size + '">' +
    '<g stroke-linejoin="round" stroke-linecap="round">' + blk + '</g>' +
    '<g stroke-linejoin="round" stroke-linecap="round">' + inner + '</g></svg>';
}
const ICON = {
  fire: '<svg viewBox="0 0 24 24" width="56%" height="56%"><path d="M12 2.4c2.2 2 3.4 4.6 3.4 7.4v9.2c0 1.5-1.2 2.6-2.6 2.6h-1.6c-1.4 0-2.6-1.1-2.6-2.6V9.8c0-2.8 1.2-5.4 3.4-7.4Z" fill="#C8C6B8"/><path d="M10.4 21.6h3.2" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".7"/></svg>',
  ads: '<svg viewBox="0 0 24 24" width="70%" height="70%"><circle cx="12" cy="12" r="6.4" stroke="#fff" stroke-width="2.2" fill="none"/><path d="M12 2.4v4M12 17.6v4M2.4 12h4M17.6 12h4" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="12" r="1.5" fill="#fff"/></svg>',
  reload: '<svg viewBox="0 0 24 24" width="70%" height="70%"><path d="M19.5 12a7.5 7.5 0 1 1-2.6-5.7" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M19.8 3.6v4.6h-4.6" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  swap: '<svg viewBox="0 0 24 24" width="70%" height="70%"><path d="M4 8.5h13" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><path d="M13.5 5 17 8.5 13.5 12" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 15.5H7" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><path d="M10.5 12 7 15.5 10.5 19" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
/* الأيقونة÷الدايرة من شيت المرجع ٦×. اللي مش مذكور بيفضل ٧٠٪. */
const ICON_PCT_BY={fire:.583,reload:.576,ads:.818};
function loadLayout(){
  let saved={};
  try{saved=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){saved={}}
  /* ترحيل: المقاسات بقت نسبة من عرض الشاشة بدل أصغر ضلع. اللي متسجل بنظام قديم
     بيتضرب في (العرض/أصغر ضلع) مرة واحدة بس — ليّاوت اللاعب مايتضيّعش ومفيش reset. */
  if(saved.__v!==2){
    const k=innerWidth/Math.min(innerWidth,innerHeight);
    for(const id in saved){const e=saved[id];if(e&&typeof e.s==='number')e.s*=k;}
    saved.__v=2;
    try{localStorage.setItem(KEY,JSON.stringify(saved))}catch(e){}
  }
  return DEF.map(b=>{
    const o=Object.assign({},b,saved[b.id]||{});
    // لو اللاعب سحب الزرار قبل كده، إحداثياته المحفوظة هي الحكم — مش تثبيت الركن (br/lt)
    if(saved[b.id]&&saved[b.id].x!=null&&saved[b.id].y!=null){delete o.br;delete o.lt}
    return o;
  });
}
function saveLayout(list){
  const o={__v:2};for(const b of list)o[b.id]={x:b.x,y:b.y,s:b.s,o:(b.o==null?1:b.o)};
  try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}
}
// الحساسية (بند ٢٢١) واليد الشمال (بند ٢٢٥) جايين من settings.js عن طريق window.__SENS وكلاس lefty
// على <html>، عشان الملف ده مايستوردش settings.js (مافيش دورة استيراد).
// حساسية منفصلة زي ببجي: كاميرا ثالث/أول شخص، تصويب، وعدسات ٢/٤/٦/٨.
// المفتاح بيتختار من حالة اللاعب: عدسة مركّبة → مفتاح العدسة، تصويب → ads، غير كده → حسب المنظور.
function opticSensKey(){
  try{
    const w=window.__WPN&&window.__WPN.state&&window.__WPN.state();
    const id=w&&w.id; if(!id)return null;
    const a=window.__ATT&&window.__ATT(id); const o=a&&a.optic; if(!o)return null;
    const m=String(o).match(/([2468])/); return m?('x'+m[1]):null;
  }catch(e){return null}
}
function sens(P){
  const s=(typeof window!=='undefined'&&window.__SENS)||{};
  const n=(v,d)=>{const x=+v;return isFinite(x)&&x>=.4&&x<=2?x:d};
  const o={tpp:n(s.tpp,n(s.g,1)),fpp:n(s.fpp,1),ads:n(s.ads,n(s.s,1)),
           x2:n(s.x2,1),x4:n(s.x4,1),x6:n(s.x6,1),x8:n(s.x8,1)};
  let key='tpp';
  if(P&&P.ads){const k=opticSensKey();key=(k&&o[k])?k:'ads';}
  else if(P&&P.view==='fps')key='fpp';
  o.key=key;o.mul=o[key];
  return o;
}
function isLefty(){try{return document.documentElement.classList.contains('lefty')}catch(e){return false}}
// ٨ ديسمبر: أرقام الحركة بتتقرأ من player.js (MOVE) مش مكررة هنا — لو اتغيّرت هناك بتتغيّر هنا معاها.
function moveCfg(){
  const m=(typeof window!=='undefined'&&window.__MOVE)||{};
  return { dead:isFinite(m.stickDead)?m.stickDead:.12, sprint:isFinite(m.stickSprint)?m.stickSprint:.88 };
}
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
  base.style.cssText='position:absolute;border-radius:50%;'+
    'background:#ffffff12;border:2px solid #ffffff33';
  knob.style.cssText='position:absolute;border-radius:50%;'+
    'background:#ffffff2e;border:2px solid #ffffff55';
  root.appendChild(base);root.appendChild(knob);

  const els={};
  // بند ٢٢٥: اليد الشمال بتعكس مكان كل زر (والعصا) على المحور الأفقي، والنص بيفضل مقروء.
  const place=(b,el)=>{
    if(b.ext){placeExt(b,el);return}
    const m=innerWidth;   // شيت المرجع: القطر نسبة من عرض الشاشة
    const sz=Math.max(40,Math.round(b.s*m));   // قرار: ممنوع زر يبقى أصغر من ٤٠px (مش قابل للمس)
    b.s=sz/m;
    el.style.width=el.style.height=sz+'px';
    el.style.borderWidth=Math.max(1,Math.round(sz*.017))+'px';   // حلقة الدايرة ١٫٧٪ من قطرها
    el.style.opacity=String(b.o==null?1:b.o);
    if(b.id==='stick'){
      const cx=(isLefty()?1-b.x:b.x)*innerWidth, cy=b.y*innerHeight;
      el.style.left=(cx-sz/2)+'px'; el.style.top=(cy-sz/2)+'px';
      el.style.right=''; el.style.bottom='';
      const ks=Math.round(sz*.685);
      knob.style.width=knob.style.height=ks+'px';
      knob.style.left=(cx-ks/2)+'px'; knob.style.top=(cy-ks/2)+'px';
      knob.style.right=''; knob.style.bottom='';
      return;
    }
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
  const stickCfg=()=>layout.find(b=>b.id==='stick')||{id:'stick',x:.18,y:.78,s:.22};
  const placeStick=()=>{place(stickCfg(),base)};
  placeStick();
  for(const b of layout){
    if(b.id==='stick'){els.stick=base;continue}
    if(b.ext)continue;
    const el=document.createElement('div');
    el.innerHTML=iconFix(ICON[b.id], ICON_PCT_BY[b.id])||b.t;
    el.dataset.id=b.id;
    el.style.cssText='position:absolute;border-radius:50%;display:flex;align-items:center;justify-content:center;'+
      'color:#fff;font:bold 4vmin sans-serif;user-select:none;text-shadow:0 1px 2px #0008;transition:transform .07s ease;'+
      'background:'+(b.act==='fire'?'#00000080':'#00000080')+';border:2.5px solid #000000e6';
    root.appendChild(el);els[b.id]=el;place(b,el);
  }
  /* ===== هالة لمس أوسع من الشكل =====
     الزر الصغير (تصويب/تعمير/بدّل) كان لازم يتضرب بالظبط جوه الدايرة. الهالة دايرة شفافة
     حواليها ٢٠٪ أكبر وبتستقبل اللمس، والحدث بيطلع للزر نفسه بالبَبلَة. الشكل المرئي ما اتغيّرش. */
  for(const id of ['ads','reload','swap']){
    const el=els[id]; if(!el) continue;
    const halo=document.createElement('i');
    halo.style.cssText='position:absolute;inset:-20%;border-radius:50%;background:transparent;pointer-events:auto';
    el.appendChild(halo);
  }
  /* ===== ظهور حسب السياق =====
     التعمير ما يبانش لو مش شايل سلاح، والتبديل ما يبانش غير لما يبقى معاك سلاحين.
     ده منطق مش مقاس: بيقرا W.slots كل ٣٠٠ms. */
  const ctxTick=()=>{
    try{
      const held=!!(WPN.slots&&WPN.slots[WPN.slot]);
      const two=!!(WPN.slots&&WPN.slots[0]&&WPN.slots[1]);
      const r=els.reload,s2=els.swap;
      if(r) r.style.display=held?'flex':'none';
      if(s2) s2.style.display=two?'flex':'none';
    }catch(e){}
  };
  ctxTick();
  setInterval(ctxTick,300);
  // الزرار العايم ⚙ اتشال من فوق اللعب (كان بيزحم جنب الميني ماب) وبقى صف في الإعدادات.
  // وقت التعديل بس بيظهر زر «خلصت» في نفس الركن، وبيشتغل باللمس والكليك الاتنين.
  const done=document.createElement('div');
  done.textContent='✓';
  done.style.cssText='position:absolute;right:2vmin;top:2vmin;width:11vmin;height:11vmin;border-radius:50%;'+
    'display:none;align-items:center;justify-content:center;background:#0a84ffcc;border:2px solid #ffffff88;'+
    'color:#fff;font:bold 5vmin sans-serif;z-index:60';
  root.appendChild(done);

  // ===== شريط تعديل الأزرار: حجم + شفافية + إعادة ضبط =====
  let sel=null;
  const bar=document.createElement('div');
  bar.style.cssText='position:absolute;left:0.6vw;bottom:0.6vh;display:none;'+
    'align-items:center;gap:1.6vmin;padding:1.4vmin 2vmin;border-radius:3vmin;background:#0b1220e6;'+
    'border:1px solid #ffffff3a;z-index:62;direction:rtl;font:bold 3.2vmin Cairo,system-ui,sans-serif;color:#fff';
  const nm=document.createElement('span'); nm.textContent='اختار زر'; nm.style.minWidth='14vmin';
  const mkBtn=(txt,fn)=>{const b=document.createElement('div');b.textContent=txt;
    b.style.cssText='padding:1vmin 2vmin;border-radius:2vmin;background:#ffffff1f;border:1px solid #ffffff44';
    const go=e=>{if(e){e.preventDefault();e.stopPropagation()}fn()};
    b.addEventListener('touchstart',go,{passive:false}); b.addEventListener('click',go); return b;};
  const sDown=mkBtn('أصغر',()=>{if(!sel)return;sel.s=Math.max(40/minSize(),sel.s*.9);place(sel,els[sel.id]);saveLayout(layout)});
  const sUp=mkBtn('أكبر',()=>{if(!sel)return;sel.s=Math.min(400/minSize(),sel.s*1.1);place(sel,els[sel.id]);saveLayout(layout)});
  const op=document.createElement('input'); op.type='range'; op.min='30'; op.max='100'; op.step='5'; op.value='100';
  op.style.cssText='width:26vmin;accent-color:#d8b45a';
  const onOp=e=>{if(!sel)return;sel.o=(+op.value)/100;els[sel.id].style.opacity=String(sel.o);saveLayout(layout)};
  op.addEventListener('input',onOp); op.addEventListener('change',onOp);
  const rst=mkBtn('إعادة ضبط',()=>{
    try{localStorage.removeItem(KEY)}catch(e){}
    DEF.forEach((d,i)=>{const b=layout[i];for(const k of ['x','y','s','lt','br','o']){if(k in d)b[k]=d[k];else delete b[k]}});
    for(const b of layout)place(b,els[b.id]);
    saveLayout(layout); if(sel){nm.textContent=sel.t||sel.id;op.value=String(Math.round((sel.o==null?1:sel.o)*100))}
  });
  bar.appendChild(nm); bar.appendChild(sDown); bar.appendChild(sUp); bar.appendChild(op); bar.appendChild(rst);
  root.appendChild(bar);
  const minSize=()=>Math.min(innerWidth,innerHeight);
  const select=b=>{
    if(!b)return; arm(b); sel=b;
    for(const x of layout){const e2=els[x.id];if(e2)e2.style.boxShadow=(x===b)?'0 0 0 3px #d8b45a, 0 0 12px #d8b45a88':'';}
    nm.textContent=b.t||b.id;
    op.value=String(Math.round((b.o==null?1:b.o)*100));
  };

  const arm=b=>{
    if(!b||!b.ext||b.touched)return;
    const r=els[b.id].getBoundingClientRect();
    b.auto=false; b.touched=true;
    b.w0=Math.max(9,r.width); b.h0=Math.max(9,r.height);
    b.x=(r.x+r.width/2)/innerWidth; b.y=(r.y+r.height/2)/innerHeight;
    b.s=Math.max(40,Math.min(r.width,r.height))/innerWidth;
    if(b.o==null)b.o=1;
  };
  const seedXY=b=>{
    if(b.x!=null&&b.y!=null)return;
    const r=els[b.id].getBoundingClientRect();
    b.x=(r.x+r.width/2)/innerWidth;
    b.y=(r.y+r.height/2)/innerHeight;
  };
  // ===== عناصر hud.js تدخل المحرّر كمان (كانت CSS ثابت) =====
  const EXT=[
    ['jump','#ph-a-jump'],['crouch','#ph-a-crouch'],['use','#ph-a-use'],
    ['med','#ph-a-med'],['grenade','#ph-a-grenade'],['bag','#ph-a-inventory'],
    ['map','#ph-map'],['slots','#ph-slots'],['ammo','#ph-ammo'],['hp','#sq-hp'],
    ['time','#ph-time'],['comp','#ph-comp'],['kf','#ph-kf'],['bigmap','#ph-bigmap'],['prone','#ph-a-prone'],
    ['autorun','#ph-autorun'],['firemode','#wpnfm'],['hpname','#ph-hpname'],
  ];
  const scanExt=()=>{
    for(const [id,sel] of EXT){
      const e=document.querySelector(sel); if(!e)continue;
      els[id]=e;
      if(!layout.find(b=>b.id===id)){
        const r=e.getBoundingClientRect(); if(r.width<6)continue;
        const m=Math.min(innerWidth,innerHeight);
        const sv=(()=>{try{return (JSON.parse(localStorage.getItem(KEY)||'{}'))[id]||{}}catch(e){return {}}})();
        const hasSaved=(sv&&sv.x!=null&&sv.y!=null);
        layout.push(Object.assign({id, t:id, ext:true, x:(r.x+r.width/2)/innerWidth, y:(r.y+r.height/2)/innerHeight,
          s:Math.max(40,Math.min(r.width,r.height))/m, o:1, w0:r.width, h0:r.height}, sv,
          hasSaved?{touched:true}:{auto:true}));
      }
    }
  };
  scanExt();
  // عناصر hud.js بتتولد بعد أول ماتش — بنعيد المسح كل ثانية أول ٢٠ ثانية عشان تلحق تدخل المحرّر
  let extTries=0;
  const extTimer=setInterval(()=>{scanExt();for(const b of layout)if(b.ext&&els[b.id])place(b,els[b.id]);if(++extTries>20)clearInterval(extTimer)},1000);
  const placeExt=(b,el)=>{
    if(b.auto&&!b.touched)return;   // لسه مااتعدلش في المحرّر — سيب الـCSS بتاعه زي ما هو
    const m=Math.min(innerWidth,innerHeight);
    const sz=Math.max(40,Math.round(b.s*m));
    const ratio=(b.w0&&b.h0)?(b.h0/b.w0):1;
    const w=sz, h=Math.max(9,Math.round(sz*ratio));
    const cx=(isLefty()?1-b.x:b.x)*innerWidth, cy=b.y*innerHeight;
    el.style.setProperty('position','fixed','important');
    el.style.setProperty('left',(cx-w/2)+'px','important');
    el.style.setProperty('top',(cy-h/2)+'px','important');
    el.style.setProperty('right','auto','important');
    el.style.setProperty('bottom','auto','important');
    el.style.setProperty('width',w+'px','important');
    el.style.setProperty('height',h+'px','important');
    el.style.setProperty('opacity',String(b.o==null?1:b.o),'important');
    b.s=sz/m;
  };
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
  let mid=null,lid=null,mo,lp,fid=null,drag=null,cid=null,cp=null,lastStickTap=0;
  const inStick=t=>{const r=base.getBoundingClientRect();return t.clientX>=r.left&&t.clientX<=r.right&&t.clientY>=r.top&&t.clientY<=r.bottom};
  /* الزحلقة: الزرار بتاع player.js هو الوحيد (مفيش زرار تاني)، وإحنا بنمنع النداء
     إلا لو اللاعب جاري (سرعة فوق الحد الأدنى) وواقف مش قاعد ولا منبطح. */
  const slideBlock = e => {
    try {
      const b = e.target && e.target.closest && e.target.closest('[data-act="slide"], #pl-aux .ab');
      if (!b) return;
      const running = (P && (P.v > .3 || P.sprint || P.autoRun));
      const standing = P && !P.crouch && !P.prone && P.grounded && !P.dead;
      if (!running || !standing) { e.preventDefault(); e.stopPropagation(); if (e.stopImmediatePropagation) e.stopImmediatePropagation(); }
    } catch (er) {}
  };
  window.addEventListener('pointerdown', slideBlock, true);
  window.addEventListener('touchstart', slideBlock, { capture: true, passive: false });
  window.addEventListener('click', slideBlock, true);
  root.addEventListener('touchstart',e=>{e.preventDefault();
    for(const t of e.changedTouches){
      if(editing){
        const b=hit(t);
        if(b){select(b);seedXY(b);drag={b,t0:{x:t.clientX,y:t.clientY},orig:{x:b.x,y:b.y}};continue}
      }
      /* ٨ ديسمبر: لمسة على العصا نفسها كانت بتضيع — hit() كانت بتلقط زرار العصا وتعمل continue،
         فالإصبع اللي بيتحط على العصا (زي أي لاعب على الموبايل) مكانش بيحرك اللاعب خالص.
         ودبل تابات على العصا = قفل الجري التلقائي (زي زرار الجري في ببجي). */
      if(inStick(t)){
        if(mid===null){ mid=t.identifier; mo={x:t.clientX,y:t.clientY};
          const nw=Date.now();
          if(nw-(lastStickTap||0)<300){ if(P.autoRun){P.autoRun=0}else{P.autoRun=1; P.stick=1; P.sx=0; P.sz=-1} }
          lastStickTap=nw;
        }
        continue;
      }
      const b=hit(t);
      if(b&&b.act==='cam'){press(b);cid=t.identifier;cp={x:t.clientX,y:t.clientY};continue}
      if(b){press(b);if(b.act==='fire'){fid=t.identifier;P.firing=1;shoot();els[b.id].style.background='#ff4a2acc'}
        else doAct(b);continue}
      if(t.clientX<innerWidth*.42&&mid===null){mid=t.identifier;mo={x:t.clientX,y:t.clientY}}
      else if(lid===null){lid=t.identifier;lp={x:t.clientX,y:t.clientY}}
    }},{passive:false});
  root.addEventListener('touchmove',e=>{e.preventDefault();
    const SS=sens(P);
    for(const t of e.changedTouches){
      if(drag){
        const b=drag.b;
        if(b.br)delete b.br; if(b.lt)delete b.lt; // لما اللاعب يسحب الزرار، يتحول لإحداثيات حرّة
        b.x=drag.orig.x+(t.clientX-drag.t0.x)/innerWidth;
        b.y=drag.orig.y+(t.clientY-drag.t0.y)/innerHeight;
        b.x=Math.max(.05,Math.min(.95,b.x));b.y=Math.max(.05,Math.min(.95,b.y));
        place(b,els[b.id]);continue;
      }
      if(t.identifier===mid){
        /* ٨ ديسمبر: العصا بقت تناظرية. قبل كده كانت Boolean بعتبة ١٥px من مركز العصا
           (٣٣٪ من نصف قطرها) والسرعة ثابتة مهما كان المقدار — يعني مفيش تحكم ناعم خالص.
           دلوقتي: مقدار ٠..١ نسبة لنصف القطر، منطقة ميتة ١٢٪، والسرعة من player.js (MOVE). */
        const CFG=moveCfg();
        const R=Math.max(20,(base.getBoundingClientRect().width||90)/2);
        const ux=(t.clientX-mo.x)/R, uy=(t.clientY-mo.y)/R;
        const mag=Math.min(1,Math.hypot(ux,uy));
        const a=mag>CFG.dead?Math.min(1,(mag-CFG.dead)/(1-CFG.dead)):0;
        P.stick=a; P.autoRun=0;
        if(a>0){ const l=Math.hypot(ux,uy)||1; P.sx=ux/l; P.sz=uy/l; } else { P.sx=0; P.sz=0; }
        // الاتجاه لسه بيتكتب في keys — أنظمة تانية (قتال/خطوات/بوتات) بتقرأ منه
        keys.KeyD=ux>.25;keys.KeyA=ux<-.25;keys.KeyS=uy>.25;keys.KeyW=uy<-.25;
        const l=mag,an=Math.atan2(uy,ux);
        knob.style.transform=`translate(${Math.cos(an)*l*30}px,${Math.sin(an)*l*30}px)`}
      else if(t.identifier===cid){const k=P.ads?.0018*SS.mul:.0035*SS.mul;
        P.yaw-=(t.clientX-cp.x)*k;
        P.pitch=Math.max(-1.4,Math.min(1.4,P.pitch-(t.clientY-cp.y)*k));
        cp={x:t.clientX,y:t.clientY}}
      else if(t.identifier===lid){const k=P.ads?.0018*SS.mul:.0035*SS.mul;
        P.yaw-=(t.clientX-lp.x)*k;
        P.pitch=Math.max(-1.4,Math.min(1.4,P.pitch-(t.clientY-lp.y)*k));
        lp={x:t.clientX,y:t.clientY}}
    }},{passive:false});
  const end=e=>{for(const t of e.changedTouches){
    if(drag){saveLayout(layout);drag=null}
    if(t.identifier===mid){mid=null;keys.KeyW=keys.KeyA=keys.KeyS=keys.KeyD=0;P.stick=0;P.sx=0;P.sz=0;knob.style.transform=''}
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
    if(mid!==null&&!hasMid){mid=null;keys.KeyW=keys.KeyA=keys.KeyS=keys.KeyD=0;P.stick=0;P.sx=0;P.sz=0;knob.style.transform=''}
    if(lid!==null&&!hasLid)lid=null;
    if(cid!==null&&!hasCid){cid=null;cp=null}
    if(fid!==null&&!hasFid){fid=null;P.firing=0}
  };
  // لو التطبيق خرج من الشاشة أو الصفحة اتخفت والإصبع لسه مرفوع: نصفّر كل حاجة
  const clearAll=()=>{
    mid=null;lid=null;cid=null;fid=null;cp=null;lp=null;drag=null;
    keys.KeyW=keys.KeyA=keys.KeyS=keys.KeyD=0;
    P.stick=0;P.sx=0;P.sz=0;
    P.firing=0;
    knob.style.transform='';
  };
  addEventListener('blur',clearAll);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)clearAll()});
  root.addEventListener('touchend',endSafe);root.addEventListener('touchcancel',endSafe);

  const setEdit=on=>{
    if(on){scanExt(); for(const b of layout)if(b.ext&&els[b.id]&&b.x==null)place(b,els[b.id]);}
    editing=!!on;
    try{document.body.classList.toggle('btnedit',editing)}catch(e){}
    root.style.background=editing?'#00000022':'';
    done.style.display=editing?'flex':'none';
    bar.style.display=editing?'flex':'none';
    for(const b of layout){
      const el2=els[b.id]; if(!el2)continue;
      el2.style.opacity=editing?String(Math.max(.35,b.o==null?1:b.o)):String(b.o==null?1:b.o);
      el2.style.outline=editing?'1px dashed #ffffffa6':'';
      el2.style.outlineOffset=editing?'2px':'';
      if(!editing)el2.style.boxShadow='';
    }
    if(editing)select(layout[0]);
    if(!editing)saveLayout(layout);
  };
  // سحب بالماوس (للتجربة على الديسكتوب) — اللمس شغال من الـtouchstart فوق
  let mdrag=null;
  document.addEventListener('pointerdown',e=>{
    if(!editing||e.pointerType==='touch')return;
    const b=hit({clientX:e.clientX,clientY:e.clientY});
    if(!b)return; select(b); seedXY(b); mdrag={b,x0:e.clientX,y0:e.clientY,ox:b.x,oy:b.y}; e.preventDefault();
  });
  addEventListener('pointermove',e=>{
    if(!mdrag)return;
    const b=mdrag.b;
    if(b.br)delete b.br; if(b.lt)delete b.lt;
    b.x=Math.max(.05,Math.min(.95,mdrag.ox+(e.clientX-mdrag.x0)/innerWidth));
    b.y=Math.max(.05,Math.min(.95,mdrag.oy+(e.clientY-mdrag.y0)/innerHeight));
    place(b,els[b.id]);
  });
  addEventListener('pointerup',()=>{if(mdrag){mdrag=null;saveLayout(layout)}});
  const stopEdit=e=>{e.preventDefault();e.stopPropagation();setEdit(false)};
  done.addEventListener('touchstart',stopEdit,{passive:false});
  done.addEventListener('click',stopEdit);
  for(const b of layout)if(b.ext&&els[b.id])place(b,els[b.id]);
  window.__LAYOUT={toggle:()=>setEdit(!editing),set:setEdit,isEditing:()=>editing,apply:()=>{for(const b of layout)if(els[b.id])place(b,els[b.id])}};

  // صف «تعديل الأزرار» جوّه الإعدادات (ببجي: تخصيص/تخطيط الأزرار)
  const ensureEditRow=()=>{
    const t=document.getElementById('mset'); if(!t)return;
    const body=t.querySelector('.body')||t;
    if(body.querySelector('#btn-edit-entry'))return;
    const bt=document.createElement('button');
    bt.id='btn-edit-entry'; bt.type='button'; bt.textContent='تعديل الأزرار';
    bt.style.cssText='margin:4px 0 0;display:block;width:100%;min-height:46px;border-radius:14px;'+
      'border:1px solid #ffffff33;background:#ffffff14;color:#fff;font-family:inherit;font-size:16px;'+
      'touch-action:manipulation;user-select:none';
    const go=e=>{if(e){e.preventDefault();e.stopPropagation()}setEdit(true)};
    bt.addEventListener('click',go);
    bt.addEventListener('touchstart',go,{passive:false});
    body.insertBefore(bt, body.firstChild);   // فوق القايمة عشان يبان من غير سكرول
  };
  try{
    ensureEditRow();
    if(typeof MutationObserver!=='undefined'&&document.body)
      new MutationObserver(()=>{if(document.getElementById('mset'))ensureEditRow()}).observe(document.body,{childList:true,subtree:true});
  }catch(e){}

  addEventListener('resize',()=>{for(const b of layout)place(b,els[b.id])});
  addEventListener('saqr:layout',()=>{placeStick();for(const b of layout)place(b,els[b.id])});
  window.__BTN=()=>({editing,layout:layout.map(b=>({id:b.id,x:+b.x.toFixed(3),y:+b.y.toFixed(3),s:b.s}))});
}

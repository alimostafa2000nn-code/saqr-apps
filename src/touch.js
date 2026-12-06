// Touch controls: left stick moves, right half drags to look, editable round buttons.
// Button positions/sizes are per-device and saved in localStorage.
const KEY='maydan_btns_v2';
const DEF=[
  {id:'fire',  t:'نار',   x:.709, y:.85,  s:.27, act:'fire'},
  {id:'ads',   t:'تصويب', x:.53,  y:.91,  s:.13, act:'ads'},
  {id:'reload',t:'تعمير', x:.07,  y:.54,  s:.09, act:'reload'},
  {id:'swap',  t:'تبديل', x:.07,  y:.42,  s:.09, act:'swap'},
  {id:'cam',   t:'نظر',  x:.07,  y:.30,  s:.09, act:'cam'},
];
function loadLayout(){
  let saved={};
  try{saved=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){saved={}}
  return DEF.map(b=>Object.assign({},b,saved[b.id]||{}));
}
function saveLayout(list){
  const o={};for(const b of list)o[b.id]={x:b.x,y:b.y,s:b.s};
  try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}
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
  base.style.cssText='position:absolute;left:4vmin;bottom:6vmin;width:26vmin;height:26vmin;border-radius:50%;'+
    'background:#ffffff18;border:2px solid #ffffff40';
  knob.style.cssText='position:absolute;left:9vmin;bottom:11vmin;width:16vmin;height:16vmin;border-radius:50%;'+
    'background:#ffffff30;border:2px solid #ffffff55';
  root.appendChild(base);root.appendChild(knob);

  const els={};
  const place=(b,el)=>{
    const m=Math.min(innerWidth,innerHeight);
    el.style.width=el.style.height=(b.s*m)+'px';
    el.style.left=(b.x*innerWidth-b.s*m/2)+'px';
    el.style.top=(b.y*innerHeight-b.s*m/2)+'px';
  };
  for(const b of layout){
    const el=document.createElement('div');
    el.textContent=b.t;
    el.dataset.id=b.id;
    el.style.cssText='position:absolute;border-radius:50%;display:flex;align-items:center;justify-content:center;'+
      'color:#fff;font:bold 4vmin sans-serif;user-select:none;text-shadow:0 1px 2px #0008;'+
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

  let mid=null,lid=null,mo,lp,fid=null,drag=null,cid=null,cp=null;
  root.addEventListener('touchstart',e=>{e.preventDefault();
    for(const t of e.changedTouches){
      if(editing){
        const b=hit(t);
        if(b){drag={b,t0:{x:t.clientX,y:t.clientY},orig:{x:b.x,y:b.y}};continue}
      }
      const b=hit(t);
      if(b&&b.act==='cam'){cid=t.identifier;cp={x:t.clientX,y:t.clientY};continue}
      if(b){if(b.act==='fire'){fid=t.identifier;P.firing=1;shoot();els[b.id].style.background='#ff4a2acc'}
        else doAct(b);continue}
      if(t.clientX<innerWidth*.42&&mid===null){mid=t.identifier;mo={x:t.clientX,y:t.clientY}}
      else if(lid===null){lid=t.identifier;lp={x:t.clientX,y:t.clientY}}
    }},{passive:false});
  root.addEventListener('touchmove',e=>{e.preventDefault();
    for(const t of e.changedTouches){
      if(drag){
        const b=drag.b;
        b.x=drag.orig.x+(t.clientX-drag.t0.x)/innerWidth;
        b.y=drag.orig.y+(t.clientY-drag.t0.y)/innerHeight;
        b.x=Math.max(.05,Math.min(.95,b.x));b.y=Math.max(.05,Math.min(.95,b.y));
        place(b,els[b.id]);continue;
      }
      if(t.identifier===mid){const dx=(t.clientX-mo.x)/50,dy=(t.clientY-mo.y)/50;
        keys.KeyD=dx>.3;keys.KeyA=dx<-.3;keys.KeyS=dy>.3;keys.KeyW=dy<-.3;
        const l=Math.min(1,Math.hypot(dx,dy)),a=Math.atan2(dy,dx);
        knob.style.transform=`translate(${Math.cos(a)*l*30}px,${Math.sin(a)*l*30}px)`}
      else if(t.identifier===cid){const k=P.ads?.0025:.005;
        P.yaw-=(t.clientX-cp.x)*k;
        P.pitch=Math.max(-1.4,Math.min(1.4,P.pitch-(t.clientY-cp.y)*k));
        cp={x:t.clientX,y:t.clientY}}
      else if(t.identifier===lid){const k=P.ads?.0025:.005;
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
  root.addEventListener('touchend',end);root.addEventListener('touchcancel',end);

  const setEdit=on=>{
    editing=!!on;
    root.style.background=editing?'#00000022':'';
    done.style.display=editing?'flex':'none';
    for(const b of layout)els[b.id].style.opacity=editing?'.85':'1';
    if(!editing)saveLayout(layout);
  };
  const stopEdit=e=>{e.preventDefault();e.stopPropagation();setEdit(false)};
  done.addEventListener('touchstart',stopEdit,{passive:false});
  done.addEventListener('click',stopEdit);
  window.__LAYOUT={toggle:()=>setEdit(!editing),set:setEdit,isEditing:()=>editing};

  addEventListener('resize',()=>{for(const b of layout)place(b,els[b.id])});
  window.__BTN=()=>({editing,layout:layout.map(b=>({id:b.id,x:+b.x.toFixed(3),y:+b.y.toFixed(3),s:b.s}))});
}

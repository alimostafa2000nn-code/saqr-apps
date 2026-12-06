// Touch controls: left stick = move, right half drag = look,
// buttons: fire (hold) / ADS / reload / switch weapon.
export function initTouch(P,keys,shoot,reload,onSwitch){
 if(!('ontouchstart' in window)&&!/Android|iPhone/i.test(navigator.userAgent)&&!location.search.includes('touch'))return;
 const d=document.createElement('div');d.id='tc';
 d.style.cssText='position:fixed;inset:0;touch-action:none;z-index:5';
 document.body.appendChild(d);
 const mk=(t,css)=>{const b=document.createElement('div');b.textContent=t;
  b.style.cssText='position:absolute;border-radius:50%;background:#fff3;border:2px solid #fff8;color:#fff;'+
   'display:flex;align-items:center;justify-content:center;font:bold 18px sans-serif;user-select:none;'+css;
  d.appendChild(b);return b};
 const base=mk('','left:4vmin;bottom:6vmin;width:26vmin;height:26vmin'),
       knob=mk('','left:9vmin;bottom:11vmin;width:16vmin;height:16vmin;background:#fff5'),
       fire=mk('نار','right:5vmin;bottom:10vmin;width:20vmin;height:20vmin;background:#f444'),
       ads=mk('تصويب','right:27vmin;bottom:6vmin;width:15vmin;height:15vmin'),
       rl=mk('تعمير','right:5vmin;bottom:33vmin;width:13vmin;height:13vmin'),
       sw=mk('تبديل','right:20vmin;bottom:34vmin;width:13vmin;height:13vmin');
 let mid=null,lid=null,mo,lp,fid=null;
 const inb=(el,t)=>{const r=el.getBoundingClientRect();
  return t.clientX>=r.left&&t.clientX<=r.right&&t.clientY>=r.top&&t.clientY<=r.bottom};
 d.addEventListener('touchstart',e=>{e.preventDefault();
  for(const t of e.changedTouches){
   if(inb(fire,t)){fid=t.identifier;P.firing=1;shoot();fire.style.background='#f22'}
   else if(inb(ads,t)){P.ads=P.ads?0:1;ads.style.background=P.ads?'#08f8':'#fff3'}
   else if(inb(rl,t)){reload()}
   else if(inb(sw,t)){if(onSwitch)onSwitch()}
   else if(t.clientX<innerWidth*.4&&mid===null){mid=t.identifier;mo={x:t.clientX,y:t.clientY}}
   else if(lid===null){lid=t.identifier;lp={x:t.clientX,y:t.clientY}}
  }},{passive:false});
 d.addEventListener('touchmove',e=>{e.preventDefault();
  for(const t of e.changedTouches){
   if(t.identifier===mid){const dx=(t.clientX-mo.x)/50,dy=(t.clientY-mo.y)/50;
    keys.KeyD=dx>.3;keys.KeyA=dx<-.3;keys.KeyS=dy>.3;keys.KeyW=dy<-.3;
    const l=Math.min(1,Math.hypot(dx,dy)),a=Math.atan2(dy,dx);
    knob.style.transform=`translate(${Math.cos(a)*l*30}px,${Math.sin(a)*l*30}px)`}
   else if(t.identifier===lid){const k=P.ads?.0025:.005;
    P.yaw-=(t.clientX-lp.x)*k;
    P.pitch=Math.max(-1.4,Math.min(1.4,P.pitch-(t.clientY-lp.y)*k));
    lp={x:t.clientX,y:t.clientY}}
  }},{passive:false});
 const end=e=>{for(const t of e.changedTouches){
  if(t.identifier===mid){mid=null;keys.KeyW=keys.KeyA=keys.KeyS=keys.KeyD=0;knob.style.transform=''}
  if(t.identifier===lid)lid=null;
  if(t.identifier===fid){fid=null;P.firing=0;fire.style.background='#f444'}}};
 d.addEventListener('touchend',end);d.addEventListener('touchcancel',end);
}

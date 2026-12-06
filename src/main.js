import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {initTouch} from './touch.js';
import {WEAPONS, AMMO, LOOT, ammoFor} from './data.js';

const AD=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const cv=document.getElementById('c');
const R=new THREE.WebGLRenderer({canvas:cv,antialias:false});
R.setSize(innerWidth,innerHeight);R.shadowMap.enabled=false;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x9ec8ee);scene.fog=new THREE.Fog(0x9ec8ee,90,360);
const cam=new THREE.PerspectiveCamera(70,innerWidth/innerHeight,.05,600);scene.add(cam);
scene.add(new THREE.HemisphereLight(0xffffff,0xc2a878,1.1));
const sun=new THREE.DirectionalLight(0xfff0d8,2);sun.position.set(40,80,30);scene.add(sun);
const MAT={sand:0xd8bd86,paving:0xb9b0a0,stone:0xc9b48a,mud_brick:0xb5936a,default:0xb8a27a};
const mcol=m=>MAT[m]||MAT.default;let BND=125;
const boxes=[];
function addBox(o,col,solid=true){const [w,h,d]=o.size;
 const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:col}));
 m.position.set(o.position[0],o.position[1]+h/2,o.position[2]);m.rotation.y=(o.rotation_y||0)*Math.PI/180;scene.add(m);
 if(solid)boxes.push({x:o.position[0],z:o.position[2],w,d,r:(o.rotation_y||0)*Math.PI/180,h})}
function addPalm(t){const tr=new THREE.Mesh(new THREE.CylinderGeometry(.2,.3,t.height_m,6),new THREE.MeshLambertMaterial({color:0x7a5a3a}));
 tr.position.set(t.position[0],t.height_m/2,t.position[2]);scene.add(tr);
 const c=new THREE.Mesh(new THREE.SphereGeometry(t.canopy_m*.6,8,6),new THREE.MeshLambertMaterial({color:0x4f7a3a}));
 c.position.set(t.position[0],t.height_m,t.position[2]);c.scale.y=.45;scene.add(c)}

// ---------------- player + weapon state ----------------
const P={x:0,z:0,y:1.7,yaw:0,pitch:0,ads:0,fire:0,firing:0};
const keys={};let mix=0;
const W={id:null,def:null,mag:0,slots:[null,null],mags:[0,0],slot:0,reloading:0,reloadEnd:0,reloadDur:0,
         next:0,reserve:{},model:null,prim:null,token:0};
const loadEl=document.getElementById('load');
const hl=document.getElementById('hp'),am=document.getElementById('ammo'),
      wn=document.getElementById('wname'),tipEl=document.getElementById('tip');
let tipT=0;
function toast(s,ms=1400){if(!tipEl)return;tipEl.textContent=s;tipEl.style.opacity=1;tipT=performance.now()+ms}
function giveAmmo(t,n){if(!t)return;W.reserve[t]=(W.reserve[t]||0)+n}

// ---------------- viewmodel ----------------
const gun=new THREE.Group();const gm=new THREE.MeshLambertMaterial({color:0x2b2f33});
const add=(w,h,d,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),gm);m.position.set(x,y,z);gun.add(m)};
add(.05,.09,.45,0,0,-.1);add(.03,.03,.5,0,.02,-.55);add(.03,.05,.04,0,.075,-.7);add(.03,.04,.03,0,.075,.1);add(.04,.14,.06,0,-.1,.05);
const prim=new THREE.Group();while(gun.children.length)prim.add(gun.children[0]);
gun.add(prim);W.prim=prim;
let REAR=new THREE.Vector3(0,.075,.1),FRONT=new THREE.Vector3(0,.075,-.7);
let dir=new THREE.Vector3(),q=new THREE.Quaternion(),eA=new THREE.Euler(),pA=new THREE.Vector3();
const sH=.32,sA=.46;                       // viewmodel scale: hip / ADS
const pH=new THREE.Vector3(.23,-.185,-.40);
let eH=new THREE.Euler(.45,.46,-.18);
function aim(){                            // rear sight onto the crosshair axis
  dir.copy(FRONT).sub(REAR).normalize();
  q.setFromUnitVectors(dir,new THREE.Vector3(0,0,-1));
  eA.setFromQuaternion(q);
  pA.set(0,0,-.28).sub(REAR.clone().multiplyScalar(sA).applyQuaternion(q));
  eH=new THREE.Euler(eA.x+.03,eA.y+.12,eA.z-.03);
}
aim();cam.add(gun);
const WC={wpn_grip_rubber:0x1c1c1c,wpn_gunmetal:0x3a3d40,wpn_polymer_black:0x222426,
 wpn_steel_blued:0x2c3a4a,wpn_steel_polished:0x9aa0a6,wpn_wood_light_worn:0xa9824f,wpn_wood_walnut_dark:0x5a3a22};
let MAN=null;const gl=new GLTFLoader();
async function setWeapon(id){
  if(!MAN)MAN=await (await fetch('assets/wpn/manifest.json')).json();
  const md=MAN[id];const def=WEAPONS[id]||{ar:id,ammo:'5.56',dmg:30,rpm:600,mag:30,reload:2};
  const tk=++W.token;
  if(!md){W.id=id;W.def=def;updateHUD();return 'nomanifest'}
  const g=await new Promise(r=>gl.load('assets/wpn/'+md.file,x=>r(x.scene),undefined,()=>r(null)));
  if(tk!==W.token)return 'stale';
  if(!g){W.id=id;W.def=def;updateHUD();return 'noglb'}
  while(gun.children.length)gun.remove(gun.children[0]);
  g.traverse(o=>{if(o.isMesh){const n=(o.material&&o.material.name)||'';
    o.material=new THREE.MeshLambertMaterial({color:WC[n]||0x3a3d40});o.frustumCulled=false}});
  gun.add(g);W.model=g;
  if(md.rear_sight_point)REAR=new THREE.Vector3().fromArray(md.rear_sight_point);
  if(md.front_sight_point)FRONT=new THREE.Vector3().fromArray(md.front_sight_point);
  aim();
  W.id=id;W.def=def;
  updateHUD();return 'ok '+id;
}

// ---------------- hud ----------------
function updateHUD(){
  const d=W.def;
  hl.textContent='\u202D'+AD(100)+'\u202C ❤';
  if(!d){am.textContent='';if(wn)wn.textContent='';return}
  const res=d.ammo?(W.reserve[d.ammo]||0):0;
  am.textContent='\u202D'+AD(W.mag)+' / '+AD(res)+'\u202C';
  if(wn)wn.textContent=d.ar+(d.ammo?(' · '+AMMO[d.ammo].ar):'');
}

// ---------------- map ----------------
let SPAWN=[0,0];
async function loadMap(id){
  const j=await (await fetch('assets/maps/'+id+'.json')).json();
  BND=j.bounds.max[0];
  for(const g of j.ground){const m=new THREE.Mesh(new THREE.BoxGeometry(g.size[0],g.size[1],g.size[2]),
    new THREE.MeshLambertMaterial({color:mcol(g.material)}));
    m.position.set(g.position[0],g.position[1]-g.size[1]/2-(g.id==='ground_main'?.02:-.01),g.position[2]);scene.add(m)}
  for(const o of j.buildings)addBox(o,mcol(o.material));
  for(const o of j.walls)addBox(o,mcol(o.material));
  for(const o of j.cover)addBox(o,0x8a7a5a);
  for(const t of j.trees)addPalm(t);
  const sp=j.spawns.team_a[0];
  SPAWN=[sp.position[0],sp.position[2]];
  P.x=SPAWN[0];P.z=SPAWN[1];P.yaw=(sp.rotation_y||0)*Math.PI/180-Math.PI/2;
  bots.forEach((b,i)=>b.m.position.set(P.x+8+i*5,1,P.z+(i%2?-14:14)));
  spawnMapLoot(j);
  return {b:j.buildings.length,w:j.walls.length,c:j.cover.length,t:j.trees.length,loot:loot.length,name:j.meta.name_ar};
}

// ---------------- bots ----------------
const bots=[];
for(let i=0;i<6;i++){
  const m=new THREE.Mesh(new THREE.CapsuleGeometry(.3,1.1,4,8),new THREE.MeshLambertMaterial({color:0x4a5a3a}));
  const a=i*1.05,r=22+i*3;m.position.set(Math.sin(a)*r,1,-Math.cos(a)*r);scene.add(m);
  bots.push({m,hp:100});
}
const ray=new THREE.Raycaster();

// ---------------- loot ----------------
const loot=[];const lootGeo=new THREE.BoxGeometry(.34,.34,.34);
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function addLoot(kind,id,x,z,tier){
  const col=kind==='ammo'?(AMMO[id]||{color:0xc9a227}).color:(tier==='epic'?0x9b59d0:tier==='rare'?0x3d8ee0:0x9a9a9a);
  const m=new THREE.Mesh(lootGeo,new THREE.MeshLambertMaterial({color:col}));
  m.position.set(x,.34,z);scene.add(m);
  loot.push({m,kind,id,tier,spin:Math.random()*6.28});
  return loot[loot.length-1];
}
function removeLoot(it){scene.remove(it.m);const i=loot.indexOf(it);if(i>=0)loot.splice(i,1)}
function spawnMapLoot(j){
  for(const it of loot.slice())removeLoot(it);
  for(const lp of j.loot_points||[]){
    const tier=lp.tier||'common',h=hash(lp.id),list=LOOT[tier]||LOOT.common;
    if(h%10<7) addLoot('weapon',list[h%list.length],lp.position[0],lp.position[2],tier);
    else {const wid=list[(h>>3)%list.length];addLoot('ammo',ammoFor(wid)||'5.56',lp.position[0],lp.position[2],tier)}
  }
}
const AMMO_PICK={common:30,rare:45,epic:60};
function takeWeapon(id){
  let i=W.slots.indexOf(null);
  if(i<0){i=W.slot;const old=W.slots[i];
    if(old)addLoot('weapon',old,P.x,P.z,'common')}
  W.slots[i]=id;W.mags[i]=(WEAPONS[id]||{mag:30}).mag;equip(i,true);
}
async function equip(i,fresh){
  if(!W.slots[i])return;
  if(i!==W.slot){W.mags[W.slot]=W.mag;W.reloading=0}
  W.slot=i;
  const id=W.slots[i];
  await setWeapon(id);
  if(W.slots[W.slot]!==id)return;               // switched again while loading
  W.mag=W.mags[i];
  updateHUD();
  toast((WEAPONS[id]||{ar:id}).ar);
}
function switchSlot(){const o=1-W.slot;if(W.slots[o]){equip(o)}else toast('مكان فاضي')}
function pickup(){
  for(const it of loot.slice()){
    const dx=it.m.position.x-P.x,dz=it.m.position.z-P.z;
    if(dx*dx+dz*dz>1.9*1.9)continue;
    if(it.kind==='ammo'){
      const n=AMMO_PICK[it.tier]||30;giveAmmo(it.id,n);
      toast('+'+AD(n)+' '+AMMO[it.id].ar);removeLoot(it);updateHUD();
    }else{
      if(W.slots.indexOf(null)<0)continue;          // both slots full: leave it
      takeWeapon(it.id);removeLoot(it);
    }
  }
}

// ---------------- shooting ----------------
function reload(){
  if(!W.def||W.reloading)return;
  const a=W.def.ammo;if(!a)return;
  if(W.mag>=W.def.mag)return;
  if((W.reserve[a]||0)<=0){toast('مفيش ذخيرة');return}
  W.reloading=1;W.reloadDur=W.def.reload;W.reloadEnd=performance.now()+W.reloadDur*1000;
  toast('تعمير');
}
function finishReload(){
  const a=W.def.ammo,need=W.def.mag-W.mag,have=W.reserve[a]||0,take=Math.min(need,have);
  W.mag+=take;W.reserve[a]=have-take;W.reloading=0;updateHUD();
}
function shoot(){
  const now=performance.now();
  if(!W.def)return;
  if(W.reloading)return;
  if(W.mag<=0){reload();return}
  if(now<W.next)return;
  const d=W.def;
  W.next=now+60000/d.rpm;
  W.mag--;
  const pellets=d.pellets||1;
  const spread=P.ads?.0035:.018;
  const origin=cam.getWorldPosition(new THREE.Vector3());
  const base=cam.getWorldDirection(new THREE.Vector3());
  const live=bots.filter(b=>b.m.visible).map(b=>b.m);
  for(let i=0;i<pellets;i++){
    const v=base.clone();
    v.x+=(Math.random()-.5)*spread*2;v.y+=(Math.random()-.5)*spread*2;v.normalize();
    // fixed 15% aim assist: nudge toward the closest bot inside 3 degrees
    let best=null,bestDot=Math.cos(3*Math.PI/180);
    for(const m of live){const to=m.position.clone().sub(origin).normalize();
      const dt=to.dot(base);if(dt>bestDot){bestDot=dt;best=m}}
    if(best){const to=best.position.clone().sub(origin).normalize();v.lerp(to,.15).normalize()}
    ray.set(origin,v);
    const h=ray.intersectObjects(live)[0];
    if(h){const b=bots.find(b=>b.m===h.object);b.hp-=d.dmg;
      if(b.hp<=0){b.m.visible=false;toast('إصابة قاتلة')}}
  }
  P.pitch=Math.min(1.4,P.pitch+(P.ads?.006:.012));
  P.yaw+=(Math.random()-.5)*.003;
  updateHUD();
}

// ---------------- movement ----------------
function step(dt){
  const now=performance.now();
  if(W.reloading&&now>=W.reloadEnd)finishReload();
  const sp=4.5*(P.ads?.6:1);
  const f=(keys.KeyW?1:0)-(keys.KeyS?1:0),r=(keys.KeyD?1:0)-(keys.KeyA?1:0);
  const nx=P.x+(Math.sin(P.yaw)*-f+Math.cos(P.yaw)*r)*sp*dt,
        nz=P.z+(Math.cos(P.yaw)*-f-Math.sin(P.yaw)*r)*sp*dt;
  const hit=(x,z)=>Math.abs(x)>BND-1||Math.abs(z)>BND-1||boxes.some(b=>{
    const dx=x-b.x,dz=z-b.z,c=Math.cos(b.r),s=Math.sin(b.r);
    const lx=dx*c-dz*s,lz=dx*s+dz*c;return Math.abs(lx)<b.w/2+.35&&Math.abs(lz)<b.d/2+.35});
  if(!hit(nx,P.z))P.x=nx;
  if(!hit(P.x,nz))P.z=nz;
  if(P.firing)shoot();
  pickup();
  for(const it of loot){it.spin+=dt*1.6;it.m.rotation.y=it.spin;it.m.position.y=.34+Math.sin(it.spin)*.06}
  mix+=((P.ads?1:0)-mix)*Math.min(1,dt*11);
  const t=mix;
  gun.position.lerpVectors(pH,pA,t);
  gun.rotation.set(eH.x+(eA.x-eH.x)*t,eH.y+(eA.y-eH.y)*t,eH.z+(eA.z-eH.z)*t);
  gun.scale.setScalar(sH+(sA-sH)*t);
  if(W.reloading){const k=1-Math.max(0,(W.reloadEnd-now)/(W.reloadDur*1000||1));
    gun.position.y-=.09*Math.sin(k*Math.PI);gun.rotation.z+=.35*Math.sin(k*Math.PI)}
  cam.fov=70-t*10;cam.updateProjectionMatrix();
  cam.position.set(P.x,P.y,P.z);cam.rotation.set(P.pitch,P.yaw,0,'YXZ');
  if(tipT&&now>tipT&&tipEl){tipEl.style.opacity=0;tipT=0}
}

// ---------------- input ----------------
addEventListener('keydown',e=>{keys[e.code]=1;
  if(e.code==='KeyR')reload();
  if(e.code==='KeyQ'||e.code==='Digit1'||e.code==='Digit2')switchSlot()});
addEventListener('keyup',e=>keys[e.code]=0);
cv.addEventListener('click',()=>cv.requestPointerLock&&cv.requestPointerLock());
addEventListener('mousemove',e=>{if(document.pointerLockElement){
  const k=P.ads?.0016:.0022;
  P.yaw-=e.movementX*k;P.pitch=Math.max(-1.4,Math.min(1.4,P.pitch-e.movementY*k))}});
addEventListener('mousedown',e=>{if(e.button==0)P.firing=1;if(e.button==2)P.ads=1});
addEventListener('mouseup',e=>{if(e.button==0)P.firing=0;if(e.button==2)P.ads=0});
addEventListener('contextmenu',e=>e.preventDefault());

function fit(){const d=Math.min(devicePixelRatio||1,1.5);R.setPixelRatio(d);
  R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
addEventListener('resize',fit);addEventListener('orientationchange',()=>setTimeout(fit,250));fit();
initTouch(P,keys,shoot,reload,switchSlot);

let last=performance.now();
function loop(n){const dt=Math.min(.05,(n-last)/1000);last=n;step(dt);R.render(scene,cam);requestAnimationFrame(loop)}

const BOOT={map:null,wpn:null,err:null};
(async()=>{try{
  giveAmmo('5.56',90);giveAmmo('7.62',60);giveAmmo('9mm',60);giveAmmo('45',30);giveAmmo('12g',12);
  BOOT.map=await loadMap('map_arena_yard');
  W.slots[0]='m416';W.mags[0]=WEAPONS.m416.mag;
  await equip(0,true);
  BOOT.wpn=W.id;
  document.title='ready';
  if(loadEl)loadEl.style.display='none';
}catch(e){BOOT.err=String((e&&e.message)||e);document.title='err:'+BOOT.err;
  if(loadEl){loadEl.style.display='flex';loadEl.textContent='مشكلة في التحميل:\n'+BOOT.err}}})();
window.onerror=(m)=>{if(loadEl&&loadEl.style.display!=='none'){loadEl.textContent='خطأ: '+m}};

window.__T={loadMap,setWeapon,P,W,loot,
  dbg:()=>{gun.updateMatrixWorld(true);const p=v=>{const w=new THREE.Vector3().fromArray(v).applyMatrix4(gun.matrixWorld).project(cam);return [+w.x.toFixed(3),+w.y.toFixed(3)]};
    const md=MAN&&MAN[W.id];
    return {id:W.id,pos:gun.position.toArray().map(x=>+x.toFixed(2)),rot:[+gun.rotation.x.toFixed(2),+gun.rotation.y.toFixed(2),+gun.rotation.z.toFixed(2)],
      scale:+gun.scale.x.toFixed(2),rear:p(md.rear_sight_point),front:p(md.front_sight_point),muzzle:p(md.muzzle_point),
      stock:[0,0,md.bbox.max[2]]}},step:(n,dt)=>{for(let i=0;i<n;i++)step(dt);R.render(scene,cam)},
  proj:()=>{const v=a=>{const w=a.clone().applyMatrix4(gun.matrixWorld).project(cam);return [w.x,w.y]};
    gun.updateMatrixWorld(true);return {rear:v(REAR),front:v(FRONT)}},
  shoot,reload,switchSlot,takeWeapon,giveAmmo,pickup,
  state:()=>({id:W.id,mag:W.mag,mags:W.mags.slice(),reserve:W.reserve,slots:W.slots.slice(),slot:W.slot,loot:loot.length,
    pos:[+P.x.toFixed(2),+P.z.toFixed(2)],reloading:!!W.reloading})};
window.__T.loadGLB=(u,x,z)=>new Promise(r=>new GLTFLoader().load(u,g=>{g.scene.position.set(x,0,z);scene.add(g.scene);r(g.scene.children.length)}));
window.__BOOT=()=>BOOT;
requestAnimationFrame(loop);

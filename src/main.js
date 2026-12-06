import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {initTouch} from './touch.js';
const AD=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const cv=document.getElementById('c');const R=new THREE.WebGLRenderer({canvas:cv,antialias:false});
const W0=innerWidth,H0=innerHeight;R.setSize(W0,H0);R.shadowMap.enabled=false;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x9ec8ee);scene.fog=new THREE.Fog(0x9ec8ee,90,360);
const cam=new THREE.PerspectiveCamera(70,W0/H0,.05,600);scene.add(cam);
scene.add(new THREE.HemisphereLight(0xffffff,0xc2a878,1.1));const sun=new THREE.DirectionalLight(0xfff0d8,2);sun.position.set(40,80,30);scene.add(sun);
const boxes=[];const MAT={sand:0xd8bd86,paving:0xb9b0a0,stone:0xc9b48a,mud_brick:0xb5936a,default:0xb8a27a};
const mcol=m=>MAT[m]||MAT.default;let BND=125;
function addBox(o,col,solid=true){const [w,h,d]=o.size;const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:col}));
 m.position.set(o.position[0],o.position[1]+h/2,o.position[2]);m.rotation.y=(o.rotation_y||0)*Math.PI/180;scene.add(m);
 if(solid)boxes.push({x:o.position[0],z:o.position[2],w,d,r:(o.rotation_y||0)*Math.PI/180,h})}
function addPalm(t){const tr=new THREE.Mesh(new THREE.CylinderGeometry(.2,.3,t.height_m,6),new THREE.MeshLambertMaterial({color:0x7a5a3a}));tr.position.set(t.position[0],t.height_m/2,t.position[2]);scene.add(tr);
 const c=new THREE.Mesh(new THREE.SphereGeometry(t.canopy_m*.6,8,6),new THREE.MeshLambertMaterial({color:0x4f7a3a}));c.position.set(t.position[0],t.height_m,t.position[2]);c.scale.y=.45;scene.add(c)}
let SPAWN=[0,0],LOOT=[];
async function loadMap(id){const j=await (await fetch('assets/maps/'+id+'.json')).json();BND=j.bounds.max[0];
 for(const g of j.ground){const m=new THREE.Mesh(new THREE.BoxGeometry(g.size[0],g.size[1],g.size[2]),new THREE.MeshLambertMaterial({color:mcol(g.material)}));m.position.set(g.position[0],g.position[1]-g.size[1]/2-(g.id==='ground_main'?.02:-.01),g.position[2]);scene.add(m)}
 for(const o of j.buildings)addBox(o,mcol(o.material));for(const o of j.walls)addBox(o,mcol(o.material));
 for(const o of j.cover)addBox(o,0x8a7a5a);for(const t of j.trees)addPalm(t);
 const sp=j.spawns.team_a[0];SPAWN=[sp.position[0],sp.position[2]];P.x=SPAWN[0];P.z=SPAWN[1];P.yaw=(sp.rotation_y||0)*Math.PI/180-Math.PI/2;
 bots.forEach((b,i)=>b.m.position.set(P.x+8+i*5,1,P.z+(i%2?-14:14)));
 return {b:j.buildings.length,w:j.walls.length,c:j.cover.length,t:j.trees.length,name:j.meta.name_ar}}
// weapon (primitive), sights along -Z
const gun=new THREE.Group();const gm=new THREE.MeshLambertMaterial({color:0x2b2f33});
const add=(w,h,d,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),gm);m.position.set(x,y,z);gun.add(m)};
add(.05,.09,.45,0,0,-.1);add(.03,.03,.5,0,.02,-.55);add(.03,.05,.04,0,.075,-.7);add(.03,.04,.03,0,.075,.1);add(.04,.14,.06,0,-.1,.05);
let REAR=new THREE.Vector3(0,.075,.1),FRONT=new THREE.Vector3(0,.075,-.7);
let dir=FRONT.clone().sub(REAR).normalize();let q=new THREE.Quaternion().setFromUnitVectors(dir,new THREE.Vector3(0,0,-1));
const sH=.55,sA=.75;let eA=new THREE.Euler().setFromQuaternion(q);
let pA=new THREE.Vector3(0,0,-.28).sub(REAR.clone().multiplyScalar(sA).applyQuaternion(q));
let pH=new THREE.Vector3(.2,-.2,-.5);let eH=new THREE.Euler(eA.x+.03,eA.y+.12,eA.z-.03);
cam.add(gun);
const WC={wpn_grip_rubber:0x1c1c1c,wpn_gunmetal:0x3a3d40,wpn_polymer_black:0x222426,wpn_steel_blued:0x2c3a4a,wpn_steel_polished:0x9aa0a6,wpn_wood_light_worn:0xa9824f,wpn_wood_walnut_dark:0x5a3a22};
let MAN=null;const gl=new GLTFLoader();
async function setWeapon(id){if(!MAN)MAN=await (await fetch('assets/wpn/manifest.json')).json();const md=MAN[id];if(!md)return 'nomanifest';
 const g=await new Promise(r=>gl.load('assets/wpn/wpn_'+id+'.glb',x=>r(x.scene),undefined,()=>r(null)));if(!g)return 'noglb';
 while(gun.children.length)gun.remove(gun.children[0]);
 g.traverse(o=>{if(o.isMesh){const n=(o.material&&o.material.name)||'';o.material=new THREE.MeshLambertMaterial({color:WC[n]||0x3a3d40});o.frustumCulled=false}});gun.add(g);
 REAR=new THREE.Vector3().fromArray(md.rear_sight_point);FRONT=new THREE.Vector3().fromArray(md.front_sight_point);
 dir=FRONT.clone().sub(REAR).normalize();q=new THREE.Quaternion().setFromUnitVectors(dir,new THREE.Vector3(0,0,-1));eA=new THREE.Euler().setFromQuaternion(q);
 pA=new THREE.Vector3(0,0,-.28).sub(REAR.clone().multiplyScalar(sA).applyQuaternion(q));
 pH=new THREE.Vector3(.2,-.2,-.5);eH=new THREE.Euler(eA.x+.03,eA.y+.12,eA.z-.03);return 'ok '+id}
const P={x:0,z:0,y:1.7,yaw:0,pitch:0,ads:0,mag:30,fire:0};const keys={};let mix=0;
addEventListener('keydown',e=>keys[e.code]=1);addEventListener('keyup',e=>keys[e.code]=0);
const hl=document.getElementById('hp'),am=document.getElementById('ammo');
const bots=[];for(let i=0;i<6;i++){const m=new THREE.Mesh(new THREE.CapsuleGeometry(.3,1.1,4,8),new THREE.MeshLambertMaterial({color:0x4a5a3a}));
 const a=i*1.05,r=22+i*3;m.position.set(Math.sin(a)*r,1,-Math.cos(a)*r);scene.add(m);bots.push({m,hp:100})}
const ray=new THREE.Raycaster();
function shoot(){if(P.mag<=0)return;P.mag--;ray.set(cam.getWorldPosition(new THREE.Vector3()),cam.getWorldDirection(new THREE.Vector3()));
 const h=ray.intersectObjects(bots.map(b=>b.m))[0];if(h){const b=bots.find(b=>b.m===h.object);b.hp-=34;if(b.hp<=0)b.m.visible=false}}
function step(dt){const sp=4.5*(P.ads?.6:1);let f=(keys.KeyW?1:0)-(keys.KeyS?1:0),r=(keys.KeyD?1:0)-(keys.KeyA?1:0);
 const nx=P.x+(Math.sin(P.yaw)*-f+Math.cos(P.yaw)*r)*sp*dt,nz=P.z+(Math.cos(P.yaw)*-f-Math.sin(P.yaw)*r)*sp*dt;
 const hit=(x,z)=>Math.abs(x)>BND-1||Math.abs(z)>BND-1||boxes.some(b=>{const dx=x-b.x,dz=z-b.z,c=Math.cos(b.r),s=Math.sin(b.r);const lx=dx*c-dz*s,lz=dx*s+dz*c;return Math.abs(lx)<b.w/2+.35&&Math.abs(lz)<b.d/2+.35});
 if(!hit(nx,P.z))P.x=nx;if(!hit(P.x,nz))P.z=nz;
 mix+=((P.ads?1:0)-mix)*Math.min(1,dt*11);const t=mix;
 gun.position.lerpVectors(pH,pA,t);gun.rotation.set(eH.x+(eA.x-eH.x)*t,eH.y+(eA.y-eH.y)*t,eH.z+(eA.z-eH.z)*t);gun.scale.setScalar(sH+(sA-sH)*t);
 cam.fov=70-t*10;cam.updateProjectionMatrix();
 cam.position.set(P.x,P.y,P.z);cam.rotation.set(P.pitch,P.yaw,0,'YXZ');
 hl.textContent='\u202D'+AD(100)+'\u202C ❤';am.textContent='\u202D'+AD(P.mag)+' / '+AD(90)+'\u202C'}
let last=performance.now();function loop(n){const dt=Math.min(.05,(n-last)/1000);last=n;step(dt);R.render(scene,cam);requestAnimationFrame(loop)}
cv.addEventListener('click',()=>cv.requestPointerLock&&cv.requestPointerLock());
addEventListener('mousemove',e=>{if(document.pointerLockElement){P.yaw-=e.movementX*.0022;P.pitch=Math.max(-1.4,Math.min(1.4,P.pitch-e.movementY*.0022))}});
addEventListener('mousedown',e=>{if(e.button==0)shoot();if(e.button==2)P.ads=1});addEventListener('mouseup',e=>{if(e.button==2)P.ads=0});
addEventListener('contextmenu',e=>e.preventDefault());
window.__T={loadMap,setWeapon,P,step:(n,dt)=>{for(let i=0;i<n;i++)step(dt);R.render(scene,cam)},proj:()=>{const v=a=>{const w=a.clone().applyMatrix4(gun.matrixWorld).project(cam);return [w.x,w.y]};gun.updateMatrixWorld(true);return {rear:v(REAR),front:v(FRONT)}}};
initTouch(P,keys,shoot,()=>{P.mag=30});
function fit(){const d=Math.min(devicePixelRatio||1,1.5);R.setPixelRatio(d);R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
addEventListener('resize',fit);addEventListener('orientationchange',()=>setTimeout(fit,250));fit();
const BOOT={map:null,wpn:null,err:null};
(async()=>{try{BOOT.map=await loadMap('map_arena_yard');BOOT.wpn=await setWeapon('m416');document.title='ready'}catch(e){BOOT.err=String((e&&e.message)||e);document.title='err:'+BOOT.err}})();
window.__BOOT=()=>BOOT;
window.__T.loadGLB=(u,x,z)=>new Promise(r=>new GLTFLoader().load(u,g=>{g.scene.position.set(x,0,z);scene.add(g.scene);r(g.scene.children.length)}));
requestAnimationFrame(loop);

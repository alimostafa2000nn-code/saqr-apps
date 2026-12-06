import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {initTouch} from './touch.js';
const AD=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const cv=document.getElementById('c');const R=new THREE.WebGLRenderer({canvas:cv,antialias:false});
const W0=innerWidth,H0=innerHeight;R.setSize(W0,H0);R.shadowMap.enabled=false;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x9ec8ee);scene.fog=new THREE.Fog(0x9ec8ee,60,260);
const cam=new THREE.PerspectiveCamera(70,W0/H0,.05,400);scene.add(cam);
scene.add(new THREE.HemisphereLight(0xffffff,0xc2a878,1.1));const sun=new THREE.DirectionalLight(0xfff0d8,2);sun.position.set(40,80,30);scene.add(sun);
const g=new THREE.Mesh(new THREE.PlaneGeometry(600,600),new THREE.MeshLambertMaterial({color:0xd8bd86}));g.rotation.x=-Math.PI/2;scene.add(g);
const boxes=[];let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
for(let i=0;i<40;i++){const w=4+rnd()*8,h=3+rnd()*5,d=4+rnd()*8,x=(rnd()-.5)*160,z=(rnd()-.5)*160;if(Math.hypot(x,z)<8)continue;
 const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:0xb8a27a+((rnd()*30)|0)*257}));m.position.set(x,h/2,z);scene.add(m);boxes.push({x,z,w,d})}
// weapon (primitive), sights along -Z
const gun=new THREE.Group();const gm=new THREE.MeshLambertMaterial({color:0x2b2f33});
const add=(w,h,d,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),gm);m.position.set(x,y,z);gun.add(m)};
add(.05,.09,.45,0,0,-.1);add(.03,.03,.5,0,.02,-.55);add(.03,.05,.04,0,.075,-.7);add(.03,.04,.03,0,.075,.1);add(.04,.14,.06,0,-.1,.05);
const REAR=new THREE.Vector3(0,.075,.1),FRONT=new THREE.Vector3(0,.075,-.7);
const dir=FRONT.clone().sub(REAR).normalize();const q=new THREE.Quaternion().setFromUnitVectors(dir,new THREE.Vector3(0,0,-1));
const sH=.55,sA=.75;const eA=new THREE.Euler().setFromQuaternion(q);
const pA=new THREE.Vector3(0,0,-.28).sub(REAR.clone().multiplyScalar(sA).applyQuaternion(q));
const pH=new THREE.Vector3(.2,-.2,-.5);const eH=new THREE.Euler(eA.x+.03,eA.y+.12,eA.z-.03);
cam.add(gun);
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
 const hit=(x,z)=>boxes.some(b=>Math.abs(x-b.x)<b.w/2+.35&&Math.abs(z-b.z)<b.d/2+.35);
 if(!hit(nx,P.z))P.x=nx;if(!hit(P.x,nz))P.z=nz;
 mix+=((P.ads?1:0)-mix)*Math.min(1,dt*11);const t=mix;
 gun.position.lerpVectors(pH,pA,t);gun.rotation.set(eH.x+(eA.x-eH.x)*t,eH.y+(eA.y-eH.y)*t,eH.z+(eA.z-eH.z)*t);gun.scale.setScalar(sH+(sA-sH)*t);
 cam.fov=70-t*10;cam.updateProjectionMatrix();
 cam.position.set(P.x,P.y,P.z);cam.rotation.set(P.pitch,P.yaw,0,'YXZ');
 hl.textContent='❤ '+AD(100);am.textContent=AD(P.mag)+' / '+AD(90)}
let last=performance.now();function loop(n){const dt=Math.min(.05,(n-last)/1000);last=n;step(dt);R.render(scene,cam);requestAnimationFrame(loop)}
cv.addEventListener('click',()=>cv.requestPointerLock&&cv.requestPointerLock());
addEventListener('mousemove',e=>{if(document.pointerLockElement){P.yaw-=e.movementX*.0022;P.pitch=Math.max(-1.4,Math.min(1.4,P.pitch-e.movementY*.0022))}});
addEventListener('mousedown',e=>{if(e.button==0)shoot();if(e.button==2)P.ads=1});addEventListener('mouseup',e=>{if(e.button==2)P.ads=0});
addEventListener('contextmenu',e=>e.preventDefault());
window.__T={P,step:(n,dt)=>{for(let i=0;i<n;i++)step(dt);R.render(scene,cam)},proj:()=>{const v=a=>{const w=a.clone().applyMatrix4(gun.matrixWorld).project(cam);return [w.x,w.y]};gun.updateMatrixWorld(true);return {rear:v(REAR),front:v(FRONT)}}};
initTouch(P,keys,shoot,()=>{P.mag=30});
window.__T.loadGLB=(u,x,z)=>new Promise(r=>new GLTFLoader().load(u,g=>{g.scene.position.set(x,0,z);scene.add(g.scene);r(g.scene.children.length)}));
requestAnimationFrame(loop);

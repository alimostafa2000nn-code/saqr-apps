// مسقط أفقي لـ٣ بيوت من بيانات البيت نفسه (نفس أجزاء interiors.js) — مش لقطة من اللعبة
import * as THREE from 'three';
import { register as registerLoader } from 'node:module';
import fs from 'fs';
registerLoader('../tests/json-loader.mjs', import.meta.url);

const ctx2d = () => ({ fillStyle:'',strokeStyle:'',lineWidth:1,canvas:{width:128,height:128},fillRect(){},strokeRect(){},clearRect(){},beginPath(){},moveTo(){},lineTo(){},arc(){},ellipse(){},stroke(){},fill(){},setLineDash(){},save(){},restore(){},translate(){},rotate(){} });
const mkEl = () => ({ style:{},width:128,height:128,children:[],textContent:'',innerHTML:'',appendChild(){},addEventListener(){},getContext:()=>ctx2d(),getBoundingClientRect:()=>({left:0,top:0,width:128,height:128}),querySelector:()=>mkEl() });
globalThis.document = { createElement:()=>mkEl(), createElementNS:()=>mkEl(), body:{appendChild(){}}, head:{appendChild(){}}, getElementById:()=>null, querySelector:()=>null, addEventListener(){} };
globalThis.window = globalThis;
globalThis.addEventListener = () => {};

const map = JSON.parse(fs.readFileSync('www/assets/maps/map_arena_saqr.json','utf8'));
const townHouses = map.buildings.filter(b=>b.enterable).map(b=>({x:b.position[0],z:b.position[2],w:b.size[0],d:b.size[2],r:(b.rotation_y||0)*Math.PI/180,h:b.size[1],id:b.id}));

const { registry } = await import('../src/shared.js');
await import('../src/modules/interiors.js');
const scene = new THREE.Scene();
const worldMeshes = [];
for (let i=0;i<4;i++){ const m=new THREE.Mesh(new THREE.BoxGeometry(2,2,2)); worldMeshes.push(m); scene.add(m); }
const boxes = [];
for (let i=0;i<12;i++) boxes.push({ x: (i%4)*60-90, z: Math.floor(i/4)*60-60, w:12, d:12, r:0, h:4, k:'concrete' });
const ctx = { scene, boxes, townHouses, worldMeshes, P:{x:0,z:0,y:1.7,yaw:0}, camera:new THREE.PerspectiveCamera(70,1,.1,500), renderer:null };
registry.get('interiors').init(ctx);
const I = globalThis.__INTER;
const houses = I.townParts().map(h=>({ id:h.spot.id||'', x:h.spot.x, z:h.spot.z, w:h.spot.w, d:h.spot.d, h:h.spot.h, r:h.spot.r||0, face:h.spot.face,
  parts: h.parts.map(p=>({x:+p.x.toFixed(2),z:+p.z.toFixed(2),y:+p.y.toFixed(2),w:+p.w.toFixed(2),h:+p.h.toFixed(2),d:+p.d.toFixed(2),mat:p.mat,solid:!!p.solid,walk:p.walk||0,noVis:!!p.noVisual}))
}));
console.log('houses', houses.length, 'dressed', (I.info()||{}).townDressed);
const doorList = (globalThis.window.__DOORS||[]).map(d=>({x:d.x,z:d.z,cx:d.cx,cz:d.cz,r:d.r||0}));
for (const h of houses) {
  const d0 = doorList.find(d=>Math.abs(d.cx-h.x)<0.01 && Math.abs(d.cz-h.z)<0.01);
  h.door = d0 ? {x:d0.x,z:d0.z} : null;
}
fs.writeFileSync('/tmp/houses.json', JSON.stringify(houses));
// اختيار ٣: البيت الكبير + بيت تجمع + بيت قطري
const pick = [];
const big = houses.find(h=>h.w>20); if(big) pick.push(big);
const cluster = houses.filter(h=>Math.abs(h.w-8.6)<1.5 && Math.abs(h.x)<15 && h.z>15)[0] || houses.find(h=>h.h<=4.2);
if(cluster && !pick.includes(cluster)) pick.push(cluster);
const diag = houses.find(h=>Math.abs(Math.abs(h.x)-27)<1 && Math.abs(Math.abs(h.z)-27)<1);
if(diag && !pick.includes(diag)) pick.push(diag);
while(pick.length<3){ const c=houses.find(h=>!pick.includes(h)); if(!c) break; pick.push(c); }
fs.writeFileSync('/tmp/pick.json', JSON.stringify(pick));
console.log('picked', pick.map(h=>h.id+' '+h.w.toFixed(1)+'x'+h.d.toFixed(1)+' h'+h.h.toFixed(1)+' face'+h.face).join(' | '));

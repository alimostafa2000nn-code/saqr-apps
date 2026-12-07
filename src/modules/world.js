// src/modules/world.js — عالم اللعبة (المرحلة ١: الخامات والمواد)
// ---------------------------------------------------------------------------
// خامات إجرائية بالكامل: مفيش ملفات صور، كلها canvas بيتعمل مرة واحدة وبتتخزن.
//   mapFor(kind, rep) -> THREE.CanvasTexture
//   MAT / mcol(m)     -> ألوان المواد
// المراحل الجاية: تحميل الخريطة، البروبس، الحشيش (نفس الملف).
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// ---- procedural textures (no image files, offline) ----
function noiseCanvas(base,spots,alpha,size=256){   // ٢٥٦ بدل ١٢٨: التكستشر كان بيتبلط ٣٠٠ مرة على أرض ٩٠٠م وبيعمل حلقات في الرمل
  const c=document.createElement('canvas');c.width=c.height=size;const x=c.getContext('2d');
  x.fillStyle=base;x.fillRect(0,0,size,size);
  for(let i=0;i<size*size*0.35;i++){
    const g=(Math.random()-.5)*spots;
    x.fillStyle='rgba('+(g>0?255:0)+','+(g>0?255:0)+','+(g>0?255:0)+','+(Math.abs(g)/255*alpha)+')';
    x.fillRect(Math.random()*size,Math.random()*size,1+Math.random()*2,1+Math.random()*2);
  }
  return c;
}
function brickCanvas(){
  const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
  x.fillStyle='#8d7154';x.fillRect(0,0,128,128);
  const bh=16,bw=32;
  for(let r=0;r<8;r++)for(let col=-1;col<5;col++){
    const ox=(r%2)*bw/2;
    const v=Math.random()*18-9;
    x.fillStyle='rgb('+(181+v)+','+(147+v)+','+(106+v)+')';
    x.fillRect(col*bw+ox+1,r*bh+1,bw-2,bh-2);
  }
  return c;
}
function plankCanvas(){
  const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
  x.fillStyle='#7a5632';x.fillRect(0,0,128,128);
  for(let i=0;i<4;i++){
    const v=Math.random()*20-10;
    x.fillStyle='rgb('+(154+v)+','+(111+v)+','+(67+v)+')';
    x.fillRect(i*32+1,0,30,128);
    x.strokeStyle='rgba(60,40,20,.5)';x.lineWidth=1;
    for(let g=0;g<5;g++){x.beginPath();x.moveTo(i*32+4+Math.random()*24,0);
      x.lineTo(i*32+4+Math.random()*24,128);x.stroke()}
  }
  return c;
}
function metalCanvas(){
  const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
  x.fillStyle='#8f9498';x.fillRect(0,0,128,128);
  for(let i=0;i<220;i++){const y=Math.random()*128;
    x.strokeStyle='rgba(255,255,255,'+(Math.random()*.12)+')';
    x.beginPath();x.moveTo(0,y);x.lineTo(128,y);x.stroke();
    x.strokeStyle='rgba(0,0,0,'+(Math.random()*.10)+')';
    x.beginPath();x.moveTo(0,y+1);x.lineTo(128,y+1);x.stroke()}
  return c;
}
function rockCanvas(){
  const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
  x.fillStyle='#a89a86';x.fillRect(0,0,128,128);
  for(let i=0;i<90;i++){
    const r=4+Math.random()*16,v=Math.random()*40-20;
    x.fillStyle='rgba('+(168+v)+','+(154+v)+','+(134+v)+',.55)';
    x.beginPath();x.arc(Math.random()*128,Math.random()*128,r,0,6.3);x.fill();
  }
  return c;
}
// ٧٤٤: كان «بلاط حمام» — شبكة ٢×٢ بفواصل غامقة وبتتكرر كل ٢ متر.
// بقى تراب حوش: بقع ناعمة + حصى + شقوق، من غير أي خطوط مستقيمة.
function tileCanvas(){
  const N=256,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');
  x.fillStyle='#c6ad82';x.fillRect(0,0,N,N);
  for(let i=0;i<26;i++){
    const r=22+Math.random()*70,v=Math.random()*26-13;
    const gx=x.createRadialGradient(Math.random()*N,Math.random()*N,0,Math.random()*N,Math.random()*N,r);
    gx.addColorStop(0,'rgba('+(196+v)+','+(172+v)+','+(130+v)+',0.5)');
    gx.addColorStop(1,'rgba(0,0,0,0)');
    x.fillStyle=gx;x.beginPath();x.arc(Math.random()*N,Math.random()*N,r,0,6.3);x.fill();
  }
  // ٧٥٧: بقع رمل أغمق كبيرة — الأرض كانت كريمي سادة من بعيد
  for(let i=0;i<14;i++){
    const r=28+Math.random()*60;
    const gx=x.createRadialGradient(Math.random()*N,Math.random()*N,0,Math.random()*N,Math.random()*N,r);
    gx.addColorStop(0,'rgba(150,124,86,0.20)');
    gx.addColorStop(1,'rgba(150,124,86,0)');
    x.fillStyle=gx;x.beginPath();x.arc(Math.random()*N,Math.random()*N,r,0,6.3);x.fill();
  }
  for(let i=0;i<2200;i++){
    const r=0.6+Math.random()*1.7,v=Math.random()*40-20;
    x.fillStyle='rgba('+(150+v)+','+(132+v)+','+(104+v)+','+(0.25+Math.random()*0.45)+')';
    x.beginPath();x.arc(Math.random()*N,Math.random()*N,r,0,6.3);x.fill();
  }
  x.strokeStyle='rgba(120,100,74,0.35)';
  for(let i=0;i<9;i++){
    x.lineWidth=0.6+Math.random()*0.7;x.beginPath();
    let px=Math.random()*N,py=Math.random()*N;x.moveTo(px,py);
    for(let k=0;k<9;k++){px+=(Math.random()-0.5)*26;py+=(Math.random()-0.5)*26;x.lineTo(px,py);}
    x.stroke();
  }
  return c;
}
function palmBarkCanvas(){
  const N=128,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');
  x.fillStyle='#8d7a63';x.fillRect(0,0,N,N);
  for(let y=0;y<N;y+=10){
    const v=Math.random()*16-8;
    x.fillStyle='rgb('+(118+v)+','+(102+v)+','+(80+v)+')';
    x.fillRect(0,y,N,7);
    x.fillStyle='rgba(60,48,36,0.45)';
    x.fillRect(0,y+7,N,2);
    for(let i=0;i<40;i++){
      x.fillStyle='rgba(90,76,58,'+(0.08+Math.random()*0.14)+')';
      x.fillRect(Math.random()*N,y+Math.random()*7,1+Math.random()*3,1);
    }
  }
  return c;
}
export const TEXCACHE = {};
export function mapFor(kind,rep){
  const k=kind+'|'+Math.round(rep);
  if(TEXCACHE[k])return TEXCACHE[k];
  let cv;
  if(kind==='mud_brick')cv=brickCanvas();
  else if(kind==='paving')cv=tileCanvas();
  else if(kind==='stone')cv=noiseCanvas('#c2ad86',70,.5);
  else if(kind==='sand')cv=noiseCanvas('#d8bd86',50,.35);
  else if(kind==='concrete')cv=noiseCanvas('#c3c0b8',40,.3);
  else if(kind==='dirt_road')cv=noiseCanvas('#bda072',60,.4);
  else if(kind==='wood')cv=plankCanvas();
  else if(kind==='metal')cv=metalCanvas();
  else if(kind==='rock')cv=rockCanvas();
  else if(kind==='palm')cv=palmBarkCanvas();
  else cv=noiseCanvas('#b8a27a',60,.4);
  const t=new THREE.CanvasTexture(cv);
  t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);
  t.anisotropy=8;
  TEXCACHE[k]=t;return t;
}
export const MAT = {sand:0xd8bd86,paving:0xb9b0a0,stone:0xc9b48a,mud_brick:0xb5936a,concrete:0xbfbcb4,
 dirt_road:0xc0a878,metal:0x8f9498,wood:0x9a6f43,rock:0xa89a86,default:0xb8a27a};
export const mcol = m => MAT[m] || MAT.default;

/* ===========================================================================
   المرحلة ٢: بناء هندسة الخريطة
   buildMapGeometry(ctx, j) -> {BND, groundMat}
   ctx = {scene, worldMeshes, boxes}
   =========================================================================== */
/* ---- تجميع الهندسة: كل الأجسام الساكنة بتندمج في ميش واحد لكل نوع مادة ----
   الهدف: تقليل الـdraw calls من ~1300 لعدد صغير. اللون بيتحول لـvertex color
   عشان كل صناديق النوع الواحد تشارك نفس المادة والتكستشر. */
function boxBatch() {
  const map = new Map();   // kind -> { geos: [], }
  const push = (kind, geo, pos, ry, color, sx, sy) => {
    const m = new THREE.Matrix4().makeRotationY(ry || 0);
    m.setPosition(pos[0], pos[1], pos[2]);
    geo.applyMatrix4(m);
    if ((sx && sx !== 1) || (sy && sy !== 1)) {
      const uv = geo.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (sx || 1), uv.getY(i) * (sy || 1));
    }
    const n = geo.attributes.position.count;
    const col = new Float32Array(n * 3), c = new THREE.Color(color);
    for (let i = 0; i < n; i++) { col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    if (!map.has(kind)) map.set(kind, []);
    map.get(kind).push(geo);
  };
  return { map, push };
}

function addBox(ctx, batch, o, col, solid = true, kind = 'default') {
  const [w, h, d] = o.size;
  const k = kind || 'default';
  const geo = new THREE.BoxGeometry(w, h, d);
  const ry = (o.rotation_y || 0) * Math.PI / 180;
  batch.push(k, geo, [o.position[0], o.position[1] + h / 2, o.position[2]], ry, col,
    Math.max(1, Math.max(w, d) / 1.4), Math.max(1, h / 1.4));
  if (solid) ctx.boxes.push({ x: o.position[0], z: o.position[2], w, d, r: ry, h, k });
}

/* ---- النخل: InstancedMesh (جدع + سعف) بدل ميش لكل نخلة ---- */
// تاج النخلة: سعف حقيقي (٩ سعفات مدببة مايلة لتحت) بدل الكورة المضغوطة
function palmCrownGeo() {
  // ٧٤٨: سعفة = ريشة: ١٠ ورقات مستطيلة رفيعة مدببة تطلع من قمة الجذع وتتقوس لبره ولتحت
  const parts = [], SEG = 6;
  const frond = (a, radius, droop, lift, width, twist) => {
    const pos = [], idx = [], uv = [];
    for (let k = 0; k <= SEG; k++) {
      const u = k / SEG;
      const w = width * (1 - u * 0.94);          // مدببة لبره
      const r = u * radius;
      const drop = lift + 0.34 * u - droop * u * u;  // تطلع شوية الأول وبعدين تتقوس لتحت
      const tw = twist * u;
      const x = Math.cos(a + tw) * r, z = Math.sin(a + tw) * r;
      const px = -Math.sin(a + tw) * w, pz = Math.cos(a + tw) * w;
      pos.push(x - px, drop, z - pz, x + px, drop, z + pz);
      uv.push(u, 0, u, 1);
      if (k < SEG) { const b2 = k * 2; idx.push(b2, b2 + 1, b2 + 2, b2 + 1, b2 + 3, b2 + 2); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx); g.computeVertexNormals();
    parts.push(g);
  };
  // ٧٥٤: رفعنا القوس الرأسي — التاج كان ٣.١ عرض × ١.٠ ارتفاع = قرص مسطح
  for (let i = 0; i < 10; i++) frond(i / 10 * Math.PI * 2, 1.55, 1.30, 0.55, 0.135, 0.22);
  for (let i = 0; i < 6; i++) frond(i / 6 * Math.PI * 2 + 0.35, 0.95, 0.70, 0.80, 0.10, -0.18);
  // ٧٥٢: توحيد الفهرس قبل الدمج — الخلط بين indexed/non-indexed بيفشل الدمج في الصمت
  const flat = parts.map(g => (g.index ? g.toNonIndexed() : g));
  const merged = mergeGeometries(flat, false);
  if (!merged) { console.warn('[world] merge failed: palmCrown'); return flat[0]; }
  for (const g of flat) if (g !== merged) g.dispose();
  return merged;
}

/* ٧٤٣: خريطة سعفة — ورق النخل بدل شريحة مسطحة. */
let _frondTex = null;
function frondTexture() {
  if (_frondTex || typeof document === 'undefined') return _frondTex;
  const W = 64, H = 128, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'); if (!g) return null;
  g.clearRect(0, 0, W, H);
  let seed = 7; const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  for (let y = 0; y < H; y++) {
    const u = y / H;
    const half = (W / 2) * Math.sin(Math.min(1, u * 1.15) * Math.PI * 0.92) * (0.55 + 0.45 * (1 - u));
    for (let x = 0; x < W; x++) {
      const d = Math.abs(x - W / 2);
      if (d > half) continue;
      const edge = 1 - d / Math.max(1, half);
      if (edge < 0.16 && rnd() > 0.35) continue;
      const v = 0.55 + 0.45 * edge;
      g.fillStyle = 'rgb(' + Math.round(72 * v) + ',' + Math.round(112 * v) + ',' + Math.round(48 * v) + ')';
      g.fillRect(x, y, 1, 1);
    }
  }
  g.strokeStyle = 'rgba(120,150,70,0.85)'; g.lineWidth = 1.4;
  g.beginPath(); g.moveTo(W / 2, 0); g.lineTo(W / 2, H); g.stroke();
  const t = new THREE.CanvasTexture(c);
  t.anisotropy = 2;
  _frondTex = t;
  return t;
}

function palmInstances(ctx, trees) {
  if (!trees.length) return;
  const trunkGeo = new THREE.CylinderGeometry(.24, .34, 1, 8);
  trunkGeo.translate(0, .5, 0);
  const canopyGeo = palmCrownGeo();
  const trunkMat = new THREE.MeshLambertMaterial({ color: 0x7a5a3a });
  const canopyMat = new THREE.MeshLambertMaterial({ color: 0x9fd08a, side: THREE.DoubleSide, map: frondTexture() || null, alphaTest: 0.45 });
  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, trees.length);
  const canopies = new THREE.InstancedMesh(canopyGeo, canopyMat, trees.length);
  const mtx = new THREE.Matrix4(), q = new THREE.Quaternion(), pos = new THREE.Vector3(), scl = new THREE.Vector3();
  for (let i = 0; i < trees.length; i++) {
    // ٧٥٤: السعف كان بيتضرب في ٢.٥ فيطلع ٧.٦ متر عرض — قرص ضخم. بنسقّفه عند ١.٥٥
    const t = trees[i], h = t.height_m || 6, r = Math.min(1.55, (t.canopy_m || 2) * .6);
    pos.set(t.position[0], 0, t.position[2]); scl.set(1, h, 1);
    mtx.compose(pos, q, scl); trunks.setMatrixAt(i, mtx);
    pos.set(t.position[0], h, t.position[2]); scl.set(r, r * 1.35, r);
    mtx.compose(pos, q, scl); canopies.setMatrixAt(i, mtx);
  }
  trunks.instanceMatrix.needsUpdate = true; canopies.instanceMatrix.needsUpdate = true;
  /* نفس فخ الـInstancedMesh: الكرة من الجيومتري حول الأصل — لازم تتحسب بعد المصفوفات */
  for (const im of [trunks, canopies]) {
    if (typeof im.computeBoundingSphere === 'function') { try { im.computeBoundingSphere(); } catch (e) { } }
  }
  trunks.castShadow = true; trunks.receiveShadow = true;
  canopies.castShadow = true; canopies.receiveShadow = true;
  trunks.userData.kind = 'palm'; canopies.userData.kind = 'wood';
  ctx.worldMeshes.push(trunks, canopies); ctx.scene.add(trunks, canopies);
}

let _edgeFade = null;
/* خريطة شفافية بحافة مخففة — بتخلي الطريق الترابي يتلاشى في الرمل بدل مستطيل حاد */
function edgeFade() {
  if (_edgeFade) return _edgeFade;
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const x = c.getContext('2d');
  const grd = x.createRadialGradient(32, 32, 14, 32, 32, 33);
  grd.addColorStop(0, '#ffffff'); grd.addColorStop(0.72, '#ffffff'); grd.addColorStop(1, '#000000');
  x.fillStyle = grd; x.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  _edgeFade = t;
  return t;
}

// ---- ٥٣٥: حجم الخريطة على حسب عدد اللاعبين ----
// ٢٠ لاعب = الخريطة كاملة (1.0)، ٤ لاعبين = أصغر بكتير (0.45).
// **البلدة نفسها ما بتتصغّرش ولا بتتحرك** (باب مصغّر = لاعب مش بيدخل، وبيوت أقل).
// اللي بيتقلّص هو **الصحرا والأطراف**: السبونات واللوت والزون والمسافات بره البلدة،
// وطبقات الأرض (الطرق/الرمل) بتقصر كمان. ٤ لاعبين = بلدة كاملة وسط صحرا أصغر.
// مقاسات مسمّاة **بالأمتار** (طول ضلع الخريطة). علي: «خريطة صغيرة ٢٠٠ متر».
export const MAP_SIDES = { small: 100, medium: 150, large: 200 };
// نسب قديمة للتوافق (نسبة من ٩٠٠م) — بتتحوّل لأمتار
export const MAP_SIZES = { small: 100 / 900, medium: 150 / 900, large: 200 / 900, xlarge: 1.35 };

// طول ضلع الخريطة بالأمتار حسب عدد اللاعبين: ٢٠ → ٢٠٠م · ١٠ → ١٤٢م · ٤ → ٩٠م
export function sideForPlayers(n) {
  const p = Number(n);
  if (!isFinite(p) || p <= 0) return 200;
  if (p <= 6) return 65;                                   // ميني: ٤–٦ لاعبين → ٦٥×٦٥م
  return Math.max(80, Math.min(200, Math.round(45 * Math.sqrt(p))));
}
export function mapSizeScale(name) {
  if (!name || name === 'auto') return null;
  const v = MAP_SIZES[String(name)];
  return typeof v === 'number' ? v : null;
}

export function mapScaleFor(n) {
  if (n === null || n === undefined || n === '') return 1;
  const p = Number(n);
  if (!isFinite(p)) return 1;
  return +(sideForPlayers(p) / 900).toFixed(4);   // ٩٠٠ = الخريطة الأصلية (bounds ±450)
}

// نصف قطر البلدة اللي بيفضل ثابت: أبعد ٢١ مبنى عن المركز + هامش
export function townRadius(j) {
  // خريطة بتقول نص قطر بلدتها بنفسها (الخرايط المتجمّعة) — ناخدها بالحرف
  if (j && j.meta && typeof j.meta.town_radius_m === 'number' && j.meta.town_radius_m > 0) return j.meta.town_radius_m;
  const bs = (j && j.buildings) || [];
  if (!bs.length) return 120;
  const d = b => Math.hypot(b.position[0], b.position[2]) + Math.max(b.size[0], b.size[2]) / 2;
  const sorted = bs.slice().sort((a, b) => d(a) - d(b));
  const n = Math.min(21, sorted.length);
  let r = 0;
  for (let i = 0; i < n; i++) r = Math.max(r, d(sorted[i]));
  return Math.ceil(r + 12);
}

// نقطة جوه البلدة = زي ما هي. بره البلدة: المسافة بعد الحد بتتضرب في s
function compress(x, z, s, R) {
  const dd = Math.hypot(x, z);
  if (!(dd > R) || dd === 0) return [x, z];
  const k = (R + (dd - R) * s) / dd;
  return [x * k, z * k];
}

function scalePos(v, s, R) {
  if (!v || typeof v[0] !== 'number') return;
  const [x, z] = compress(v[0], v[2] || 0, s, R);
  v[0] = +x.toFixed(3);
  if (typeof v[2] === 'number') v[2] = +z.toFixed(3);
}

// بيصغّر الصحرا والأطراف بس. البلدة (٢١ بيت + اللي جواها) ثابتة بالحرف.
const SMALL_S0 = 200 / 900;   // ٢٠ لاعب = ٢٠٠م
function targetCount(cur, want, s, floor) {
  if (!(s < 1)) return cur;
  if (s >= SMALL_S0) {                        // ٢٠٠م → ٩٠٠م: تدرّج خطي
    const k = Math.max(0, Math.min(1, (s - SMALL_S0) / (1 - SMALL_S0)));
    return Math.round(want + (cur - want) * k);
  }
  // أصغر من ٢٠٠م: العدد ينزل مع المساحة (المساحة نسبتها (s/S0)²) — مش يفضل ٦٠ في ٩٠ متر
  const area = (s / SMALL_S0) ** 2;
  return Math.max(floor || 0, Math.round(want * area));
}
function keepEven(arr, target) {
  if (!Array.isArray(arr) || arr.length <= target) return arr;
  if (target <= 0) return [];
  const step = arr.length / target, out = [];
  for (let i = 0; i < target; i++) out.push(arr[Math.min(arr.length - 1, Math.floor(i * step))]);
  return out;
}
// خريطة صغيرة: **تقليل العدد الأول** (٦٠ مبنى · ٨٥ شجرة · ٦٥ حيطة · ٧٥ ساتر · ٨٥ لوت · ١٠ عربيات)
// وبعدين **مقياس موحّد لكل المواضع** — مش قص ومش ضغط حلقي. البلدة كلها بتفضل ٢١ بيت.
// ===== خريطة الميني: ٤ مباني على ٦٥م — صفر زحمة =====
export function scaleTiny(j, s) {
  j.__mapScale = s;
  const half = 450 * s;
  const mul = (v) => { if (!v || typeof v[0] !== 'number') return; v[0] = +(v[0] * s).toFixed(3); if (typeof v[2] === 'number') v[2] = +(v[2] * s).toFixed(3); };
  // ===== مستودع: مبنى رئيسي ٢٠×١٤ في النص + ٣ أصغر على ١٠–١٢م فراغ =====
  const cand = (j.buildings || []).filter((b) => b.size[1] >= 2.6 && b.size[1] <= 9 &&
    b.size[0] >= 6 && b.size[0] <= 26 && b.size[2] >= 6 && b.size[2] <= 26);
  // لو الخريطة بتعلّم بيوت اللاعب يدخلها، دول الأولوية (قرار الخرايط) — وإلا نختار بالمقاس
  const flagged = (j.buildings || []).filter((b) => b.enterable);
  const pool = flagged.length ? flagged : (cand.length >= 4 ? cand : (j.buildings || []));
  const four = pool.slice(0, 4);
  // المقاسات والمواضع: المستودع الرئيسي + ٣ ملاحق
  const plan = [
    { x: 0, z: 0, w: 20, h: 8.0, d: 14, r: 0 },
    { x: 0, z: -21, w: 10, h: 4.6, d: 8, r: 0 },
    { x: 22, z: 14, w: 9, h: 4.4, d: 7.5, r: -32 },
    { x: -22, z: 14, w: 9, h: 4.4, d: 7.5, r: 32 },
  ];
  four.forEach((b, i) => {
    const q = plan[i];
    b.position[0] = q.x; b.position[2] = q.z;
    b.size = [q.w, q.h, q.d];
    b.rotation_y = q.r;
    b.__cluster = 0;
  });
  j.buildings = four;
  // ===== سقالة (catwalk) جوّه المستودع: سطح مشي ٣٫٢م + درج ٨ درجات + درابزين =====
  {
    const CY = 3.2, W = 20, D = 14;
    j.catwalk = [];
    const deckZ0 = -D / 2 + 0.6, deckZ1 = deckZ0 + 3.0;      // شريط ٣م على الحيطة الشمالية
    const cz = (deckZ0 + deckZ1) / 2;
    j.catwalk.push({ position: [0, CY, cz], size: [W - 1.4, 0.22, 3.0], material: 'wood', solid: false });
    // الدرج: ٨ درجات صاعدة على الحيطة الغربية
    for (let i = 0; i < 8; i++) {
      const y = (i + 1) * 0.4, z = 2.2 - i * 0.92;
      j.catwalk.push({ position: [-W / 2 + 1.2, y, z], size: [1.4, 0.16, 0.92], material: 'wood', solid: false, floor: true });
    }
    // درابزين (بصري بس — مش صلب عشان مايبقاش حيطة غير مرئية على الأرض)
    j.catwalk.push({ position: [0, CY + 1.05, deckZ1 - 0.06], size: [W - 1.4, 0.1, 0.12], material: 'wood', solid: false });
    for (let i = 0; i <= 8; i++) {
      const x = -(W - 1.4) / 2 + i * (W - 1.4) / 8;
      j.catwalk.push({ position: [x, CY + 0.55, deckZ1 - 0.06], size: [0.1, 1.0, 0.1], material: 'wood', solid: false });
    }
    // أرضيات المشي: السطح + الدرجات
    const floors = [{ x: 0, z: cz, w: W - 1.4, d: 3.0, r: 0, y: CY }];
    for (let i = 0; i < 8; i++) floors.push({ x: -W / 2 + 1.2, z: 2.2 - i * 0.92, w: 1.4, d: 0.92, r: 0, y: (i + 1) * 0.4 });
    if (typeof window !== 'undefined') window.__CATWALK = { floors };
  }
  // كل حاجة تانية: شوية حوالين البيوت بس
  j.trees = (j.trees || []).slice(0, 18).map((t, i) => {
    const a = (i / 18) * Math.PI * 2 + (i * 0.77) % 0.9;
    const rr = half * (0.72 + ((i * 37) % 100) / 100 * 0.24);
    t.position = [+(Math.cos(a) * rr).toFixed(2), 0, +(Math.sin(a) * rr).toFixed(2)];
    return t;
  });
  j.walls = (j.walls || []).slice(0, 6).map((w, i) => { const a = (i / 6) * Math.PI * 2 + 0.5; const rr = half * 0.8; w.position = [+(Math.cos(a) * rr).toFixed(2), 0, +(Math.sin(a) * rr).toFixed(2)]; if (w.size) { const al = w.size[0] >= w.size[2] ? 0 : 2; w.size[al] = +(Math.min(w.size[al], 8) * s * 6).toFixed(2); } return w; });
  // الغطا: صناديق جوه المستودع + حواجز في الممرات (مش على خط النظر من السبانات)
  j.cover = (j.cover || []).slice(0, 18).map((o, i) => {
    let x, z;
    if (i < 7) {                       // جوه المستودع ٢٠×١٤
      x = -7.5 + (i % 4) * 4.6; z = -3.6 + Math.floor(i / 4) * 5.2;
    } else if (i < 12) {               // ممر بين المستودع والملاحق
      const a = (i - 7) / 5 * Math.PI * 2 + 0.6;
      x = Math.cos(a) * 12.5; z = Math.sin(a) * 12.5;
    } else {                           // بره على الأطراف
      const a = (i - 12) / 6 * Math.PI * 2 + 1.1;
      x = Math.cos(a) * 24; z = Math.sin(a) * 24;
    }
    o.position = [+x.toFixed(2), 0, +z.toFixed(2)];
    o.rotation_y = (i * 37) % 360;
    return o;
  });
  j.loot_points = (j.loot_points || []).slice(0, 24).map((lp, i) => { const pv = lp && lp.position ? lp.position : lp; const a = (i / 24) * Math.PI * 2; const rr = half * (0.18 + (i % 5) * 0.13); if (pv) { pv[0] = +(Math.cos(a) * rr).toFixed(2); pv[2] = +(Math.sin(a) * rr).toFixed(2); } return lp; });
  j.vehicle_spawns = (j.vehicle_spawns || []).slice(0, 2).map((v, i) => { const pv = v.position || v; const a = i ? Math.PI : 0; if (pv) { pv[0] = +(Math.cos(a) * half * 0.45).toFixed(2); pv[2] = +(Math.sin(a) * half * 0.45).toFixed(2); } return v; });
  for (const g of (j.ground || [])) { mul(g.position); if (g.size && g.id !== 'ground_main') { g.size[0] = +(g.size[0] * s).toFixed(2); g.size[2] = +(g.size[2] * s).toFixed(2); } }
  for (const team of Object.values(j.spawns || {})) for (const sp of (team || [])) mul(sp.position || sp);
  if (j.bounds) {
    j.bounds.min = [-+half.toFixed(2), -+half.toFixed(2)];
    j.bounds.max = [+half.toFixed(2), +half.toFixed(2)];
    if (Array.isArray(j.bounds.size_m)) { j.bounds.size_m[0] = +(900 * s).toFixed(2); j.bounds.size_m[1] = +(900 * s).toFixed(2); }
  }
  j.__townR = townRadius(j);
  j.__clusters = [{ x: 0, z: 0, n: four.length }];
  if (typeof window !== 'undefined') window.__SCALED_MAP = j;
  return j;
}

export function scaleSmall(j, s) {
  if (s < 0.12) return scaleTiny(j, s);
  j.__mapScale = s;
  const dOf = (o) => Math.hypot(o.position[0], o.position[2]);
  const bs = (j.buildings || []).slice().sort((a, b) => dOf(a) - dOf(b));
  const town = bs.slice(0, Math.min(21, bs.length));
  const rest = bs.slice(town.length);
  const nB = targetCount(bs.length, 60, s, town.length + 8);
  j.buildings = town.concat(keepEven(rest, Math.max(0, nB - town.length)));
  j.trees = keepEven(j.trees || [], targetCount((j.trees || []).length, 85, s));
  j.walls = keepEven(j.walls || [], targetCount((j.walls || []).length, 65, s));
  j.cover = keepEven(j.cover || [], targetCount((j.cover || []).length, 75, s));
  j.loot_points = keepEven(j.loot_points || [], targetCount((j.loot_points || []).length, 85, s));
  j.vehicle_spawns = keepEven(j.vehicle_spawns || [], targetCount((j.vehicle_spawns || []).length, 10, s));
  const mul = (v) => { if (!v || typeof v[0] !== 'number') return; v[0] = +(v[0] * s).toFixed(3); if (typeof v[2] === 'number') v[2] = +(v[2] * s).toFixed(3); };
  for (const k of ['buildings', 'cover', 'trees', 'props', 'walls']) for (const o of (j[k] || [])) mul(o.position);
  // كتل التضاريس الكبيرة (جبل/حافة/هنجر) بتصغر بالكامل — ٢١٠م على خريطة ٢٠٠م مستحيلة
  const shrinkMass = (o) => {
    if (!o || !o.size) return;
    const fp = o.size[0] * o.size[2];
    if (fp <= 400 && o.size[1] <= 8) return;
    o.size = o.size.map((v) => +Math.max(0.6, v * s).toFixed(2));
  };
  for (const b of (j.buildings || [])) shrinkMass(b);
  for (const w of (j.walls || [])) shrinkMass(w);
  // حيطان عادية: طولها يقصر مع الخريطة — ٥٠م على خريطة ٢٠٠م بتبان شريط غريب من فوق
  for (const w of (j.walls || [])) {
    if (!w.size || w.size[1] > 8) continue;
    const along = w.size[0] >= w.size[2] ? 0 : 2;
    w.size[along] = +(w.size[along] * s).toFixed(2);
  }
  // ===== ٥ تجمعات × ١٢ مبنى = ٦٠ — صفر مزارع متفرقة =====
  {
    const half = 450 * s;   // ≈١٠٠م
    const centers = [
      { x: -half * 0.72, z: -half * 0.70 },   // ركن
      { x: half * 0.72, z: -half * 0.66 },    // ركن
      { x: -half * 0.68, z: half * 0.68 },    // ركن
      { x: half * 0.70, z: half * 0.70 },     // ركن
      { x: half * 0.16, z: half * 0.40 },     // نص-نص (بعيد عن تقاطع الطرق)
    ];
    const PER = Math.max(1, Math.floor(j.buildings.length / centers.length));  // ١٢
    // توزيع بدون تراكب: كل مبنى بيتحط في أول مكان فاضي (مسافة أمان ١٫٥م)
    // التراكب هو اللي بيعمل «بتخبط في ده وتخبط في ده» — اللاعب بيتزنق في الفتحة بين صندوقين
    for (let ci = 0; ci < centers.length; ci++) {
      const c = centers[ci];
      const placed = [];
      for (let k = 0; k < PER; k++) {
        const i = ci * PER + k;
        if (i >= j.buildings.length) break;
        const b = j.buildings[i];
        const rad = Math.hypot(b.size[0], b.size[2]) / 2 + 0.75;
        let done = false;
        for (let attempt = 0; attempt < 90 && !done; attempt++) {
          const a = (k / PER) * Math.PI * 2 + ci * 0.7 + attempt * 0.61;
          const rr = 5 + (attempt % 7) * 3.6;
          const x = c.x + Math.cos(a) * rr, z = c.z + Math.sin(a) * rr;
          let ok = true;
          for (const p of placed) { if (Math.hypot(p.x - x, p.z - z) < p.r + rad) { ok = false; break; } }
          if (!ok) continue;
          b.position[0] = +x.toFixed(2);
          b.position[2] = +z.toFixed(2);
          b.rotation_y = +(((a * 180) / Math.PI + 90) % 360).toFixed(1);
          placed.push({ x, z, r: rad });
          done = true;
        }
        b.__cluster = ci;
      }
    }
    // لوت في كل تجمع — ٨٥ نقطة / ٥
    const perSpot = Math.max(4, Math.floor(j.loot_points.length / centers.length));
    let li = 0;
    for (const sp of centers) {
      for (let k = 0; k < perSpot && li < j.loot_points.length; k++, li++) {
        const lp = j.loot_points[li];
        const pv = lp && lp.position ? lp.position : lp;
        if (!pv) continue;
        const a = (k / perSpot) * Math.PI * 2;
        pv[0] = +(sp.x + Math.cos(a) * (4 + k * 0.7)).toFixed(2);
        pv[2] = +(sp.z + Math.sin(a) * (4 + k * 0.7)).toFixed(2);
      }
    }
    // الغطا (شنط رمل/صناديق) بيتوزع حوالين التجمعات — مش منثور في الصحرا
    {
      const perC = Math.max(3, Math.floor((j.cover || []).length / centers.length));
      let ci2 = 0;
      for (const c of centers) {
        for (let k = 0; k < perC && ci2 < j.cover.length; k++, ci2++) {
          const o = j.cover[ci2];
          let px = o.position[0], pz = o.position[2];
          for (let t = 0; t < 12; t++) {
            const a = (k / perC) * Math.PI * 2 + 0.9 + t * 0.5;
            const rr = 20 + (k % 3) * 3 + t * 1.6;
            px = +(c.x + Math.cos(a) * rr).toFixed(2);
            pz = +(c.z + Math.sin(a) * rr).toFixed(2);
            let ok = true;
            for (const b of j.buildings) {
              const dx = px - b.position[0], dz = pz - b.position[2];
              const rr2 = Math.hypot(b.size[0], b.size[2]) / 2 + 1.2;
              if (Math.hypot(dx, dz) < rr2) { ok = false; break; }
            }
            if (ok) break;
          }
          o.position[0] = px;
          o.position[2] = pz;
          o.rotation_y = +(((k / perC) * 360 + ci2 * 13) % 360).toFixed(1);
        }
      }
    }
    // ستر بين التجمعات: صخور كبيرة وشجر على المسارات — مش مشي في فراغ
    {
      const pairs = [[0, 4], [1, 4], [2, 4], [3, 4], [0, 1], [2, 3], [0, 2], [1, 3]];
      let wi = 0;
      for (const [ia, ib] of pairs) {
        const A = centers[ia], Bc = centers[ib];
        for (let k = 1; k <= 3; k++) {
          const t = k / 4;
          const x = +(A.x + (Bc.x - A.x) * t + (k % 2 ? 7 : -7)).toFixed(2);
          const z = +(A.z + (Bc.z - A.z) * t + (k % 3 ? 6 : -8)).toFixed(2);
          j.walls.push({
            id: 'path_rock_' + (wi++), position: [x, 0, z],
            size: [3.2 + (k % 3) * 1.4, 2.2 + (k % 2) * 1.6, 2.8 + (k % 3) * 0.9],
            rotation_y: (k * 41) % 180, material: 'rock',
          });
          j.trees.push({ id: 'path_palm_' + wi, position: [+(x + 5.5).toFixed(2), 0, +(z - 4.5).toFixed(2)], type: 'palm' });
        }
      }
    }
    j.__clusters = centers.map((c, i) => ({ x: c.x, z: c.z, n: j.buildings.filter((b) => b.__cluster === i).length }));
  }
  for (const g of (j.ground || [])) { mul(g.position); if (g.size && g.id !== 'ground_main') { g.size[0] = +(g.size[0] * s).toFixed(2); g.size[2] = +(g.size[2] * s).toFixed(2); } }
  for (const team of Object.values(j.spawns || {})) for (const sp of (team || [])) mul(sp.position);
  for (const lp of (j.loot_points || [])) mul(lp && lp.position ? lp.position : lp);
  for (const z of (j.zones || [])) { mul(z.position || z.center); if (typeof z.radius === 'number') z.radius = +(z.radius * s).toFixed(2); }
  for (const v of (j.vehicle_spawns || [])) mul(v.position || v);
  if (j.bounds) {
    const half = +(450 * s).toFixed(2);
    j.bounds.min = [-half, -half]; j.bounds.max = [half, half];
    if (Array.isArray(j.bounds.size_m)) { j.bounds.size_m[0] = +(900 * s).toFixed(2); j.bounds.size_m[1] = +(900 * s).toFixed(2); }
  }
  // سبان آمن: مفيش نقطة سبان جوه مبنى/حيطة
  if (Array.isArray(j.spawns)) {
    for (const team of Object.values(j.spawns)) {
      for (const sp of (team || [])) {
        const pv = sp.position || sp;
        for (let t = 0; t < 8; t++) {
          let hit = null;
          for (const b of j.buildings) {
            const dx = pv[0] - b.position[0], dz = pv[2] - b.position[2];
            if (Math.abs(dx) < b.size[0] / 2 + 1.5 && Math.abs(dz) < b.size[2] / 2 + 1.5) { hit = b; break; }
          }
          if (!hit) break;
          // يبعد شعاعياً عن مركز المبنى لحد ما يطلع بره بصُفّة أمان
          let ax = pv[0] - hit.position[0], az = pv[2] - hit.position[2];
          const L = Math.hypot(ax, az) || 1;
          ax /= L; az /= L;
          const need = Math.max(hit.size[0], hit.size[2]) / 2 + 3.5;
          pv[0] = +(hit.position[0] + ax * need).toFixed(2);
          pv[2] = +(hit.position[2] + az * need).toFixed(2);
        }
      }
    }
  }
  j.__townR = townRadius(j);
  j.__droppedBuildings = bs.length - j.buildings.length;
  if (typeof window !== 'undefined') window.__SCALED_MAP = j;
  return j;
}

export function scaleMapJson(j, s) {
  if (!j || !(s > 0) || s === 1) return j;
  if (s < 0.35) return scaleSmall(j, s);   // ٢٠٠م وأصغر = خريطة صغيرة (تقليل عدد + مقياس موحّد)
  const R = j.__townR || townRadius(j);
  j.__townR = R;
  j.__mapScale = s;
  // مباني بره البلدة: على الخريطة الصغيرة بتتشال. لو زقّيناها جوّه، بتراكب
  // بيوت البلدة وinteriors بيرمي المتداخل → عدد البيوت اللي اللاعب يدخلها ينزل
  // (قياس: ٢١ → ١٨ مع الحلقة، و٢١ كاملة مع الشيل). البلدة كلها بتفضل.
  const dOf = o => Math.hypot(o.position[0], o.position[2]);
  if (Array.isArray(j.buildings)) {
    const before = j.buildings.length;
    if (s < 1) {
      // خريطة أصغر: مباني بره البلدة بتتشال (لو زقّيناها جوّه بتراكب بيوت البلدة)
      j.buildings = j.buildings.filter(o => dOf(o) <= R + Math.max(o.size[0], o.size[2]) / 2);
    } else if (s > 1) {
      // خريطة أكبر: بتبعد للبره بنفس نسبة التكبير — مفيش مبنى بيتشال
      for (const b of j.buildings) {
        const dd = dOf(b);
        if (!(dd > R)) continue;
        const k = (R + (dd - R) * s) / dd;
        b.position[0] = +(b.position[0] * k).toFixed(3);
        b.position[2] = +(b.position[2] * k).toFixed(3);
      }
    }
    j.__droppedBuildings = before - j.buildings.length;
  }
  for (const k of ['cover', 'trees', 'props']) {
    for (const o of (j[k] || [])) scalePos(o.position, s, R);
  }
  // الحيطان: الموقع يتقرّب وطولها يقصر — عشان سور الخريطة يفضل مقفول
  for (const w of (j.walls || [])) {
    scalePos(w.position, s, R);
    if (w.size && Math.hypot(w.position[0], w.position[2]) > R) {
      const along = w.size[0] >= w.size[2] ? 0 : 2;
      w.size[along] = +(w.size[along] * s).toFixed(3);
    }
  }
  // الأرض (طرق/ساحات): الموقع يتقرّب **وطولها وعرضها يقصروا**.
  // الأرض الأساسية (ground_main) حجمها ما بيتغيّرش — هي خلفية الصحرا، ولو صغّرناها
  // تبان حافة الخريطة والسماء ورا البلدة.
  for (const g of (j.ground || [])) {
    scalePos(g.position, s, R);
    const isMain = g.id === 'ground_main';
    if (g.size && !isMain) { g.size[0] = +(g.size[0] * s).toFixed(2); g.size[2] = +(g.size[2] * s).toFixed(2); }
    else if (g.size && isMain && s > 1) { g.size[0] = +(g.size[0] * s).toFixed(2); g.size[2] = +(g.size[2] * s).toFixed(2); }
  }
  for (const team of Object.values(j.spawns || {})) for (const sp of (team || [])) scalePos(sp.position, s, R);
  for (const lp of (j.loot_points || [])) scalePos(lp && lp.position ? lp.position : lp, s, R);
  for (const z of (j.zones || [])) {
    scalePos(z.position || z.center, s, R);
    if (typeof z.radius === 'number') z.radius = +(z.radius * s).toFixed(2);
  }
  // حدود الخريطة عندها [x,z] بس (مش [x,y,z])
  if (j.bounds) {
    const sc2 = v => { if (!v || typeof v[0] !== 'number') return; const [x, z] = compress(v[0], v[1] || 0, s, R); v[0] = +x.toFixed(3); v[1] = +z.toFixed(3); };
    sc2(j.bounds.min); sc2(j.bounds.max);
    if (Array.isArray(j.bounds.size_m)) { j.bounds.size_m[0] = +(j.bounds.size_m[0] * s).toFixed(2); j.bounds.size_m[1] = +(j.bounds.size_m[1] * s).toFixed(2); }
  }
  return j;
}

// تثبيت الحجم على ctx (من غير إعادة بناء)
export function applyMapScale(ctx) {
  const n = Number(ctx.maxPlayers);
  ctx.maxPlayers = isFinite(n) && n > 0 ? n : 20;
  ctx.mapScaleFor = mapScaleFor;
  // خريطة مقاسها ثابت (meta.fixed_size): بتفضل بمقاسها اللي اتعملت بيه مهما كان عدد اللاعبين.
  // الخرايط المتجمّعة (كلاسيك/ميني) بتستعمل ده عشان البلدة ما تتقصّش والبيوت ما تقعش بره الحدود.
  const meta = (ctx.mapJsonRaw && ctx.mapJsonRaw.meta) || {};
  if (meta.fixed_size) { ctx.mapScale = 1; return 1; }
  const named = mapSizeScale(ctx.mapSize);
  ctx.mapScale = named != null ? named : mapScaleFor(ctx.maxPlayers);
  return ctx.mapScale;
}

// إعادة بناء الخريطة بحجم تاني (لو عدد اللاعبين اتغير بعد التحميل)
export function rescaleMap(ctx, n, size) {
  if (typeof n === 'number' && n > 0) ctx.maxPlayers = n;
  if (size) ctx.mapSize = size;
  const s = applyMapScale(ctx);
  if (ctx.mapJsonRaw) {
    const j = JSON.parse(JSON.stringify(ctx.mapJsonRaw));
    scaleMapJson(j, s);
    clearMapGeometry(ctx);
    buildMapGeometry(ctx, j);
  }
  return s;
}

export function buildMapGeometry(ctx, j) {
  let groundMat = 'sand';
  const BND = j.bounds.max[0];
  const batch = boxBatch();
  for (const g of j.ground) {
    const kind = MAT[g.material] ? g.material : 'default';
    if (g.id === 'ground_main') {
      // الأرض الأساسية: صندوق رفيع زي ما هو
      groundMat = g.material || 'sand';
      // ٧٤٤: أرض رئيسية بمقاس بلاطة ~١٢م بدل ٣م — التكرار كان بيبان
      const m0 = new THREE.Mesh(new THREE.BoxGeometry(g.size[0], g.size[1], g.size[2]),
        new THREE.MeshLambertMaterial({ color: mcol(g.material), map: mapFor(kind, Math.max(3, g.size[0] / 12)) }));
      m0.receiveShadow = true; m0.userData.kind = g.material || 'sand'; m0.userData.ground = true;
      ctx.worldMeshes.push(m0);
      m0.position.set(g.position[0], g.position[1] - g.size[1] / 2 - .02, g.position[2]);
      ctx.scene.add(m0);
      continue;
    }
    // طبقات الأرض التانية (طرق/ساحات): مستوي مسطّح ملزوق بالأرض، بحافة مخففة — مش صندوق بارز
    const geo = new THREE.PlaneGeometry(g.size[0], g.size[2]);
    const mat = new THREE.MeshLambertMaterial({
      color: mcol(g.material), map: mapFor(kind, Math.max(3, g.size[0] / 3)),
      transparent: true, opacity: 0.95, depthWrite: false,
      alphaMap: edgeFade(), polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2
    });
    const m = new THREE.Mesh(geo, mat);
    m.rotation.x = -Math.PI / 2;
    // y من الخريطة لو محدد (بقع أرض فوق بعض بمستويات مختلفة عشان مفيش z-fighting)
    m.position.set(g.position[0], (typeof g.position[1] === 'number' && g.position[1] > 0) ? g.position[1] : 0.02, g.position[2]);
    m.receiveShadow = true; m.userData.kind = g.material || 'sand'; m.userData.ground = true;
    ctx.worldMeshes.push(m);
    ctx.scene.add(m);
  }
  // مباني البلدة اللي اللاعب هيدخلها: interiors.js بتبنيها كهيكل كامل (حوائط بباب + سقف + أرضية)
  // بنفس البصمة بالحرف. الباقي بيفضل صندوق زي ما هو.
  {
    const cand = (j.buildings || []).filter(o => o.size[1] >= 2.6 && o.size[0] >= 6 && o.size[2] >= 6);
    cand.sort((a, b) => Math.hypot(a.position[0], a.position[2]) - Math.hypot(b.position[0], b.position[2]));
    const TOWN_HOUSES_N = 21;   // عدد المباني اللي اللاعب يدخلها
    // على الخريطة الصغيرة: البيوت القابلة للدخول بتتوزع على التجمعات بالتساوي (٧ لكل تجمع)
    let ordered = cand;
    if (j.__clusters && j.__clusters.length) {
      const byCl = new Map();
      for (const o of cand) { const k = (o.__cluster === undefined ? -2 : o.__cluster); if (!byCl.has(k)) byCl.set(k, []); byCl.get(k).push(o); }
      ordered = []; let more = true;
      while (ordered.length < TOWN_HOUSES_N && more) {
        more = false;
        for (const arr of byCl.values()) { const nx = arr.shift(); if (nx) { ordered.push(nx); more = true; if (ordered.length >= TOWN_HOUSES_N) break; } }
      }
    }
    ctx.townHouses = ordered.slice(0, TOWN_HOUSES_N).map(o => ({
      id: o.id, x: o.position[0], z: o.position[2], w: o.size[0], d: o.size[2], h: o.size[1],
      r: (o.rotation_y || 0) * Math.PI / 180, mat: o.material
    }));
    const shelled = new Set(ctx.townHouses.map(t => t.x + '|' + t.z));
    // الباقي: واجهة بس (solid:false) — مباني الخريطة مش الحيطان
    ctx.townFacades = (j.buildings || []).filter(o => !shelled.has(o.position[0] + '|' + o.position[2]))
      .map(o => ({ id: o.id, x: o.position[0], z: o.position[2], w: o.size[0], d: o.size[2], h: o.size[1], r: (o.rotation_y || 0) * Math.PI / 180 }));
  }
  for (const o of j.buildings) {
    if ((ctx.townHouses || []).some(t => t.x === o.position[0] && t.z === o.position[2])) continue;
    addBox(ctx, batch, o, mcol(o.material), true, o.material || 'default');
  }
  if (typeof window !== 'undefined') window.__BOXES = ctx.boxes;
  for (const o of j.walls) addBox(ctx, batch, o, mcol(o.material), true, o.material || 'stone');
  for (const o of (j.catwalk || [])) addBox(ctx, batch, o, mcol(o.material), o.solid !== false, o.material || 'wood');

  // مفيش غطا في وش اللاعب أول ما يبدأ
  const sp0 = (j.spawns && j.spawns.team_a && j.spawns.team_a[0]) || null;
  const sx = sp0 ? sp0.position[0] : 0, sz = sp0 ? sp0.position[2] : 0;
  for (const o of j.cover) {
    if (Math.hypot(o.position[0] - sx, o.position[2] - sz) < 14) continue;
    addBox(ctx, batch, o, 0x8a7a5a, true, 'default');
  }
  // دمج كل صناديق النوع الواحد في ميش واحد
  for (const [kind, geos] of batch.map) {
    if (!geos.length) continue;
    const merged = geos.length === 1 ? geos[0] : mergeGeometries(geos, false);
    if (!merged) continue;
    const mesh = new THREE.Mesh(merged, new THREE.MeshLambertMaterial({ vertexColors: true, map: mapFor(kind, 2) }));
    mesh.castShadow = true; mesh.receiveShadow = true; mesh.userData.kind = kind; mesh.userData.batched = true;
    ctx.worldMeshes.push(mesh); ctx.scene.add(mesh);
    if (geos.length > 1) for (const g of geos) g.dispose();
  }
  const trees = j.trees.filter(t => Math.hypot(t.position[0] - sx, t.position[2] - sz) >= 12);
  palmInstances(ctx, trees);
  return { BND, groundMat };
}

// تحميل ملف الخريطة + بناء هندستها في المشهد (المرحلة ٣: التحميل جوه الموديول)
export async function loadMapInto(ctx, id) {
  clearMapGeometry(ctx);
  const url = 'assets/maps/' + id + '.json';
  const res = await fetch(url);
  if (!res.ok) throw new Error('map ' + id + ': HTTP ' + res.status);
  const j = await res.json();
  // نحتفظ بالأصل عشان نقدر نصغّر/نكبّر الخريطة بعد كده من غير ما نعيد التحميل
  ctx.mapJsonRaw = JSON.parse(JSON.stringify(j));
  applyMapScale(ctx);
  scaleMapJson(j, ctx.mapScale);
  const g = buildMapGeometry(ctx, j);
  return { json: j, BND: g.BND, groundMat: g.groundMat, url };
}

export function clearMapGeometry(ctx) {
  for (const m of ctx.worldMeshes) { ctx.scene.remove(m); if (m.geometry) m.geometry.dispose(); }
  ctx.worldMeshes.length = 0; ctx.boxes.length = 0;
}

// مادة السطح تحت نقطة معيّنة (لأصوات الخطوات وأثر الرصاص)
export function surfaceAt(boxes, groundMat, x, z) {
  for (const b of boxes) {
    const dx = x - b.x, dz = z - b.z, c = Math.cos(b.r), sn = Math.sin(b.r);
    const lx = dx * c - dz * sn, lz = dx * sn + dz * c;
    if (Math.abs(lx) < b.w / 2 && Math.abs(lz) < b.d / 2) return b.k || groundMat;
  }
  return groundMat;
}

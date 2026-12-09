// src/modules/world.js — عالم اللعبة (المرحلة ١: الخامات والمواد)
// ---------------------------------------------------------------------------
// خامات إجرائية بالكامل: مفيش ملفات صور، كلها canvas بيتعمل مرة واحدة وبتتخزن.
//   mapFor(kind, rep) -> THREE.CanvasTexture
//   MAT / mcol(m)     -> ألوان المواد
// المراحل الجاية: تحميل الخريطة، البروبس، الحشيش (نفس الملف).
import { setGroundLook } from './mapterrain.js';   // شكل الأرض من إعدادات الماب
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { on, EV, get } from '../shared.js';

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
// ٨٧٤: كان طوب أحمر (181,147,106) والـMAT بيضربه في 0x8f8074 → ألابيدو نهائي (96,69,45)
// = بنّي نبيتي غامق. ده اللي كان بيخلي البلدة تبان زريبة. بقى طين/جص فاتح، التباين اتقلّم،
// واللون بقى في MAT (مصدر واحد) مش مضروب مرتين.
function brickCanvas(){
  const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
  x.fillStyle='#c3b7a0';x.fillRect(0,0,128,128);
  const bh=16,bw=32;
  for(let r=0;r<8;r++)for(let col=-1;col<5;col++){
    const ox=(r%2)*bw/2;
    const v=Math.random()*14-7;
    x.fillStyle='rgb('+(200+v)+','+(190+v)+','+(172+v)+')';
    x.fillRect(col*bw+ox+1,r*bh+1,bw-2,bh-2);
  }
  return c;
}
function plankCanvas(){
  const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
  x.fillStyle='#b9a689';x.fillRect(0,0,128,128);   // ٨٧٤: كان #7a5632 غامق
  for(let i=0;i<4;i++){
    const v=Math.random()*20-10;
    x.fillStyle='rgb('+(188+v)+','+(170+v)+','+(146+v)+')';   // ٨٧٤: 154,111,67 ← شاحب
    x.fillRect(i*32+1,0,30,128);
    x.strokeStyle='rgba(120,105,85,.35)';x.lineWidth=1;   // ٨٧٤: عروق أقل قتامة
    for(let g=0;g<5;g++){x.beginPath();x.moveTo(i*32+4+Math.random()*24,0);
      x.lineTo(i*32+4+Math.random()*24,128);x.stroke()}
  }
  return c;
}
function metalCanvas(){
  const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
  x.fillStyle='#a8adb2';x.fillRect(0,0,128,128);   // ٨٧٤: كان #8f9498
  for(let i=0;i<220;i++){const y=Math.random()*128;
    x.strokeStyle='rgba(255,255,255,'+(Math.random()*.12)+')';
    x.beginPath();x.moveTo(0,y);x.lineTo(128,y);x.stroke();
    x.strokeStyle='rgba(0,0,0,'+(Math.random()*.10)+')';
    x.beginPath();x.moveTo(0,y+1);x.lineTo(128,y+1);x.stroke()}
  return c;
}
function rockCanvas(){
  const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
  x.fillStyle='#c4baa6';x.fillRect(0,0,128,128);   // ٨٧٤: كان #a89a86
  for(let i=0;i<90;i++){
    const r=4+Math.random()*16,v=Math.random()*40-20;
    x.fillStyle='rgba('+(196+v)+','+(188+v)+','+(172+v)+',.40)';   // ٨٧٤
    x.beginPath();x.arc(Math.random()*128,Math.random()*128,r,0,6.3);x.fill();
  }
  return c;
}
function tileCanvas(){
  const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
  x.fillStyle='#8f887c';x.fillRect(0,0,128,128);
  for(let i=0;i<2;i++)for(let j=0;j<2;j++){
    const v=Math.random()*14-7;
    x.fillStyle='rgb('+(185+v)+','+(176+v)+','+(160+v)+')';
    x.fillRect(i*64+2,j*64+2,60,60);
  }
  return c;
}
// ٨٩٤: وسخ عند قاعدة الحيطة — تدرّج رأسي في الـshader مش في التكستشر.
// التكستشر بيتكرر كل ٢٫٨م، فأي تدرّج جوّاه بيرسم حزام كل ٢٫٨م؛ الهوك ده بيشتغل على
// world-Y، فالحزام بيقع عند الأرض مرة واحدة على كل مبنى مهما كان ارتفاع الحيطة.
export const GRIME = { y0: 0.0, y1: 1.2, dark: 0.72, nLo: 0.30, nHi: 0.70 };
export const GRIME_KINDS = { mud_brick: 1, concrete: 1, stone: 1 };
export function grimePatch(vs, fs) {
  const DECL = '\nvarying float vGrimeY;\nvarying float vGrimeN;';
  const V_BODY = '\n  vGrimeY = (modelMatrix * vec4(transformed, 1.0)).y;\n  vGrimeN = normalize(mat3(modelMatrix) * objectNormal).y;';
  const F_BODY = '\n  { float gk = smoothstep(' + GRIME.y0.toFixed(2) + ', ' + GRIME.y1.toFixed(2) + ', vGrimeY);\n' +
    '    float vf = 1.0 - smoothstep(' + GRIME.nLo.toFixed(2) + ', ' + GRIME.nHi.toFixed(2) + ', abs(vGrimeN));\n' +
    '    diffuseColor.rgb *= mix(1.0, mix(' + GRIME.dark.toFixed(2) + ', 1.0, gk), vf); }';
  const hasV = typeof vs === 'string' && vs.includes('#include <common>') && vs.includes('#include <begin_vertex>');
  const hasF = typeof fs === 'string' && fs.includes('#include <common>') && fs.includes('#include <color_fragment>');
  if (!hasV || !hasF) return null;
  const v = vs.replace('#include <common>', '#include <common>' + DECL).replace('#include <begin_vertex>', '#include <begin_vertex>' + V_BODY);
  const f = fs.replace('#include <common>', '#include <common>' + DECL).replace('#include <color_fragment>', '#include <color_fragment>' + F_BODY);
  if (!v.includes('vGrimeY') || !f.includes('diffuseColor.rgb *=')) return null;
  return { v, f };
}
export function grimeHook(mat) {
  if (!mat) return mat;
  const prev = mat.onBeforeCompile;
  mat.onBeforeCompile = function (sh, r) {
    if (prev) prev.call(this, sh, r);
    const p = grimePatch(sh.vertexShader, sh.fragmentShader);
    if (!p) { try { console.warn('[world] grime hook: anchors missing, skipped'); } catch (e) {} return; }
    sh.vertexShader = p.v; sh.fragmentShader = p.f;
  };
  mat.userData.grime = true;
  return mat;
}
export const TEXCACHE = {};
export function mapFor(kind,rep){
  const k=kind+'|'+Math.round(rep);
  if(TEXCACHE[k])return TEXCACHE[k];
  let cv;
  if(kind==='mud_brick')cv=brickCanvas();
  else if(kind==='paving')cv=tileCanvas();
  else if(kind==='stone')cv=noiseCanvas('#c2ad86',70,.5);
  else if(kind==='sand')cv=noiseCanvas('#c2a878',50,.35);
  else if(kind==='concrete')cv=noiseCanvas('#c3c0b8',40,.3);
  else if(kind==='dirt_road')cv=noiseCanvas('#bda072',60,.4);
  else if(kind==='wood')cv=plankCanvas();
  else if(kind==='metal')cv=metalCanvas();
  else if(kind==='rock')cv=rockCanvas();
  else if(kind==='water')cv=noiseCanvas('#4d8299',18,.22);
  else cv=noiseCanvas('#b8a27a',60,.4);
  const t=new THREE.CanvasTexture(cv);
  t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);
  t.anisotropy=8;
  TEXCACHE[k]=t;return t;
}
// ٧٨١: ألوان الحيطة كانت دافية ومشبّعة فكل حيطة بتبان لون واحد طيني. درجات أبرد/أفتح زي بلدات ميرامار.
export const MAT = {
  // ٧٩٥: لوحة من فيديو ببجي (علي) — رمادي/باهت، مش مشبع
  // ٨٧٤: عائلة قرية شمال-أفريقية: طين/جص/حجر مستنير — منخفض التباين، دافي، مش مشبع.
  // قبل: الأساس كان بيضرب في تكستشر ملوّن (ضرب مرتين) فالألابيدو النهائي كان (96,69,45) لمادة
  // mud_brick اللي هي ٦٠٪ من الحيطة في الخريطة. الأرقام في tests/wall-palette.test.mjs.
  sand: 0xa58f66, paving: 0x9d979a, stone: 0xd2cbbd, mud_brick: 0xd9c9ae,
  concrete: 0xc9c6bf, dirt_road: 0xa08f7e, metal: 0x8e9298, wood: 0xa88a68,
  rock: 0xbcb4a6, water: 0x3d7d99, default: 0xcfcbc2,
  concrete_floor: 0xbfbab0, brick_wall: 0xd9c9ae, container_blue: 0x5a6470, plaster_orange: 0xb07a58,
  dirt: 0xa08f7e, paint_blue: 0x7d8894, block_beige: 0xcfc6b4, tile_grey: 0xbfbab0, paint_orange: 0xb07a58,
  // ٩٤٦: مواد الساحة — كانت مضافة في MAT المعلّق تحت (سطر ~٣٠١) ومش موجودة في الـMAT الحقيقي،
  // فـkeepMat() كانت بترجع false وdressBuildings بتستبدل مادة كل مبنى بجص.
  wood_dark: 0x6b4a2f, metal_blue: 0x3f5c73,
  container_red: 0x8a3a2e, container_green: 0x5d6b3e, container_grey: 0x7d8288,
  container_beige: 0xb8a888, container_navy: 0x2f3a52,
};

// ٨١٣: خامات PBR مصوّرة (ambientCG, CC0) — www/textures/pbr/<set>_<slot>.jpg
// tile = حجم البلاطة بالمتر (من إرشاد علي): grass 8 · concrete 4 · wood 2 · metal 2 · ground 6 · rock 3
export const PBR_FOR = {
  // ٨٢٣: المباني كانت بترجع لخامة كانفس فاتحة → أبيض كرتون. دلوقتي خرسانة حقيقية
  default:        { file: 'concrete', tile: 4, tint: 0xd8d4c8, rough: 1.0, metal: 0.00, rep: 2 },
  sand:           { file: 'ground',   tile: 6, tint: 0xffffff, rough: 1.0, metal: 0.00 },
  concrete:       { file: 'concrete', tile: 4, tint: 0xffffff, rough: 1.0, metal: 0.00, rep: 2 },
  metal:          { file: 'metal',    tile: 2, tint: 0xffffff, rough: 1.0, metal: 1.00, metalMap: true },
  wood:           { file: 'wood',     tile: 2, tint: 0xffffff, rough: 1.0, metal: 0.00 },
  tile_grey:      { file: 'concrete', tile: 4, tint: 0xffffff, rough: 1.0, metal: 0.00 },
  rock:           { file: 'rock',     tile: 3, tint: 0xffffff, rough: 1.0, metal: 0.00 },
  mud_brick:      { file: 'concrete', tile: 4, tint: 0xd8cdbd, rough: 1.0, metal: 0.00, rep: 2 },
  block_beige:    { file: 'concrete', tile: 4, tint: 0xd6cdb8, rough: 1.0, metal: 0.00, rep: 2 },
  stone:          { file: 'rock',     tile: 3, tint: 0xc9c4b6, rough: 1.0, metal: 0.00, rep: 2 },
  dirt_road:      { file: 'ground',   tile: 6, tint: 0xffffff, rough: 1.0, metal: 0.00 },
  paint_blue:     { file: 'metal',    tile: 2, tint: 0x5a6470, rough: 1.0, metal: 1.00, metalMap: true },
  paint_orange:   { file: 'metal',    tile: 2, tint: 0xc07a4a, rough: 1.0, metal: 1.00, metalMap: true },
  foliage:        { file: 'grass',    tile: 8, tint: 0xffffff, rough: 1.0, metal: 0.00 },
  concrete_floor: { file: 'concrete', tile: 4, tint: 0xffffff, rough: 1.0, metal: 0.00 },
  brick_wall:     { file: 'concrete', tile: 4, tint: 0xd8cdbd, rough: 1.0, metal: 0.00 },
  container_blue: { file: 'metal',    tile: 2, tint: 0x2f6fa8, rough: 1.0, metal: 1.00, metalMap: true },
  container_green: { dir: 'assets/env/tex/', file: 'rusty_corrugated_iron', noColor: true, rep: 2, tile: 2, tint: 0x6f7d4a, rough: 1.0, metal: 0.35 },
  container_beige: { dir: 'assets/env/tex/', file: 'rusty_corrugated_iron', noColor: true, rep: 2, tile: 2, tint: 0xb9a882, rough: 1.0, metal: 0.35 },
  container_navy:  { dir: 'assets/env/tex/', file: 'rusty_corrugated_iron', noColor: true, rep: 2, tile: 2, tint: 0x3d4a63, rough: 1.0, metal: 0.35 },
  plaster_orange: { file: 'metal',    tile: 2, tint: 0xc98a4a, rough: 1.0, metal: 1.00, metalMap: true },
  dirt:           { file: 'ground',   tile: 6, tint: 0xffffff, rough: 1.0, metal: 0.00 },
  cracked_red:    { dir: 'assets/env/tex/', file: 'cracked_red_ground', rep: 6, tile: 6, tint: 0xffffff, rough: 1.0, metal: 0.00 },
  sand_fine:      { dir: 'assets/env/tex/', file: 'sand_01',            rep: 8, tile: 6, tint: 0xffffff, rough: 1.0, metal: 0.00 },
  wall_concrete:  { dir: 'assets/env/tex/', file: 'concrete_wall_006',  rep: 2, tile: 4, tint: 0xffffff, rough: 1.0, metal: 0.00 },
  /* ٩٨٩: أنواع الحيطان اللي كانت بترجع fallback رمادي — بقت خامات حقيقية من باندل الأصول
     الموجود (صفر ملفات جديدة). concrete موجود فوق أصلاً في السطر ١٥٨. */
  plaster:        { dir: 'assets/env/tex/', file: 'concrete_wall_006',  rep: 2, tile: 4, tint: 0xEFE6D6, rough: 1.0, metal: 0.00 },
  brick:          { dir: 'assets/env/tex/', file: 'red_brick_pavers',   rep: 2, tile: 4, tint: 0xF0E2D8, rough: 1.0, metal: 0.00 },
  metalPanel:     { dir: 'assets/env/tex/', file: 'rusty_corrugated_iron', rep: 2, tile: 2, tint: 0xC2C7CB, rough: 1.0, metal: 0.35 },
  brick_pavers:   { dir: 'assets/env/tex/', file: 'red_brick_pavers',   rep: 4, tile: 4, tint: 0xffffff, rough: 1.0, metal: 0.00 },

};
// ٨٧٦: خشب مبيّض. wood_color.jpg متوسطه (89,51,19) ولمعانه ٥٧ — جوزي غامق، والـtint الأبيض
// هو أقصى حاجة ممكنة (الـtint بيضرب فمستحيل يفتّح). فبنعيد رسم الصورة على كانفس بمنحنى رفع
// (gamma ٠٫٥٥) + تقليل تشبّع (٠٫٥٥) + ضغط تباين حوالين ١٥٠ (٠٫٦٢) — الخشب يفتح والعروق تهدى.
// المقاس: (89,51,19) L=57 → (134,121,105) L=123، والتباين 44 → 34.
function bleachCanvas(img) {
  try {
    const cv = document.createElement('canvas');
    cv.width = img.width || img.naturalWidth || 512;
    cv.height = img.height || img.naturalHeight || 512;
    const x = cv.getContext('2d');
    x.drawImage(img, 0, 0, cv.width, cv.height);
    const d = x.getImageData(0, 0, cv.width, cv.height), a = d.data;
    for (let i = 0; i < a.length; i += 4) {
      let r = 255 * Math.pow(a[i] / 255, 0.55), g = 255 * Math.pow(a[i + 1] / 255, 0.55), b = 255 * Math.pow(a[i + 2] / 255, 0.55);
      const m = (r + g + b) / 3;
      r = m + (r - m) * 0.55; g = m + (g - m) * 0.55; b = m + (b - m) * 0.55;
      a[i] = 150 + (r - 150) * 0.62; a[i + 1] = 150 + (g - 150) * 0.62; a[i + 2] = 150 + (b - 150) * 0.62;
    }
    x.putImageData(d, 0, 0);
    return cv;
  } catch (e) { return img; }
}
const ASSET_PBR = 'textures/pbr/';
const PBR_CACHE = {};
/* ٩٥٢: مسار التكستشر لكل مادة. الافتراضي textures/pbr/، وأي مادة تحدد `dir` بتاخد ملفاتها
   من مكان تاني (باندل الأصول الجديد في assets/env/tex/ بنفس تسمية <file>_color/_normal/_rough). */
function pbrFile(kind, slot) { const c = PBR_FOR[kind]; const base = (c && c.dir) ? c.dir : ASSET_PBR; return base + ((c && c.file) || kind) + '_' + slot + '.jpg'; }
function pbrTextures(kind) {
  const cfg = PBR_FOR[kind]; if (!cfg) return null;
  if (PBR_CACHE[kind]) return PBR_CACHE[kind];
  const L = new THREE.TextureLoader();
  const rep = cfg.rep || 1;
  const mk = (slot, srgb) => {
    const t = L.load(pbrFile(kind, slot), (tex) => {
      if (kind === 'wood' && slot === 'color') { try { tex.image = bleachCanvas(tex.image); tex.needsUpdate = true; } catch (e) {} }
    });
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(rep, rep);
    if (srgb && THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  };
  /* ٩٥٦: noColor = المادة بتاخد normal + rough من التكستشر، والألابيدو لون مسطح من tint.
     لازم للحاويات: تكستشر الصاج متوسطه (87,41,24) غامق جداً، فأي تلوينة بتتضرب فيه بتبقى بني
     ومفيش فرق بين الأخضر والكحلي. كده التضليع يفضل والتلوينة تبان. */
  const o = { color: cfg.noColor ? null : mk('color', true), normal: mk('normal', false), rough: mk('rough', false), cfg };
  if (cfg.metalMap) o.metal = mk('metal', false);
  PBR_CACHE[kind] = o; return o;
}
// ٩٠٢: vertexColors بس لو الجيومتري فيه color attribute فعلًا. الميش المفرد اللي بيتعمل مباشر
// (زي ساتر economy.deployCover: BoxGeometry ٢٫٢×١٫١×٠٫٥) مالوش ألوان، والشيدر بيقري (٠٬٠٬٠)
// فالألابيدو = تكستشر × صفر = شريط أسود. الميشات المدمجة كلها عندها الأتربيوت من push.
export function geomHasColors(geom) {
  try { return !!(geom && typeof geom.getAttribute === 'function' && geom.getAttribute('color')); } catch (e) { return false; }
}

export function pbrMaterial(kind) {
  if (PBR_ON !== true || PBR_MISS[kind]) return null;
  const p = pbrTextures(kind); if (!p) return null;
  const m = new THREE.MeshStandardMaterial({
    vertexColors: false, map: p.color, normalMap: p.normal, roughnessMap: p.rough,
    color: p.cfg.tint == null ? 0xffffff : p.cfg.tint,
    roughness: 1.0, metalness: p.cfg.metal == null ? 0 : p.cfg.metal,
  });
  if (p.metal) m.metalnessMap = p.metal;
  if (m.normalMap) m.normalScale = new THREE.Vector2(1.0, 1.0);
  m.userData.pbrKind = kind;
  return m;
}
let PBR_ON = null;
const PBR_MISS = {};
export function pbrEnabled() { return PBR_ON === true; }
export function pbrMissing() { return Object.assign({}, PBR_MISS); }
export function pbrCount() { return Object.keys(PBR_CACHE).length; }
export function pbrProbe() {
  if (PBR_ON !== null) return Promise.resolve(PBR_ON);
  const L = new THREE.TextureLoader();
  const checks = [];
  for (const kind of Object.keys(PBR_FOR)) {
    checks.push(new Promise(res => L.load(pbrFile(kind, 'color'),
      () => res(), undefined, () => { PBR_MISS[kind] = 'missing'; res(); })));
  }
  return Promise.all(checks).then(() => {
    PBR_ON = true;
    try { console.log('[world] pbr ok', Object.keys(PBR_FOR).length - Object.keys(PBR_MISS).length, '/', Object.keys(PBR_FOR).length, 'miss', JSON.stringify(PBR_MISS)); } catch (e) {}
    return true;
  }).catch(() => { PBR_ON = false; return false; });
}
export const mcol = m => MAT[m] || MAT.default;

// ٨٩٥: فتحات الشبابيك والباب كان لونها = لون الحيطة × ٠٫١٨ (شباك) أو × ٠٫١٠ (باب).
// على حيطة جص فاتحة ده كان بيطلع (٦٩,٦٥,٥٩) sRGB، وعلى حيطة حجر غامقة (٢٢,٢١,١٦) — يعني
// الفتحة لونها كان بيتغير مع المبنى، والغمقان بعد كده كان بيحوّلها لثقب أسود (٢,١,٢) في الفريم.
// دلوقتي للفتحات مادة مسطّحة بلونها هي، فالألابيدو = اللون × المعامل ومش تابع لنوع الحيطة:
//   شباك: 0x6E7F92 × 0.18 → (٤٨,٥٦,٦٤) sRGB — رمادي غامق مايل للأزرق
//   باب:  0xA78860 × 0.10 → (٥٦,٤٢,٢٨) sRGB — بني غامق دافي
/* ٩٢٤: roof_clay — عيلة السقف. مسجّل هنا (مش في PBR_FOR) فالـPBR وlighting بيسيبوا مادة الباني.
   عيلة تانية بعدين = roof_timber من غير ما نغيّر اسم حاجة. */
export const FLAT_KINDS = { glass: 0x6E7F92, door_wood: 0xA78860, awning_wood: 0x8A6A45, roof_clay: 0x8E5A3C };

/* ٩١٠: قاعدة واحدة لملكية المادة، مستوردة من الاتنين بدل ما كل pass يكتبها بنفسه.
   الـPBR بيملك النوع **للميشات اللي هو بيلفّ عليها فعلاً** (ctx.worldMeshes). أي ميش بنوع
   من أنواع الـPBR بس بره القايمة دي مالوش مالك غير lighting — ولو الحارس سأل على النوع لوحده
   الميش بيقع في الفراغ: الـPBR مش شايفه، وlighting مسيباه بمادة الباني المسطحة. */
export function pbrOwnsKind(kind) {
  return !!(kind && PBR_FOR[kind] && FLAT_KINDS[kind] == null);
}
export function pbrOwnsMesh(m, list) {
  /* ٩٩٥: ميش الباني اللي حطّ userData.kindOwned مابيتلمسش — كان lighting بس هي اللي بتحترم
     العلم ده، فالـPBR كان بيستبدل مادة العشب (Lambert + vertexColors + DoubleSide) بـ
     Standard side:0 فيختفي. القاعدة بقت في مكان واحد بيستوردوه الاتنين. */
  if (!m || !m.userData || m.userData.kindOwned) return false;
  if (!pbrOwnsKind(m.userData.kind)) return false;
  const L = list || [];
  for (let i = 0; i < L.length; i++) if (L[i] === m) return true;
  return false;
}
/* ٩١٢: العقد بين باني الهيكل (interiors) وباس الواجهة (worldart) — مصدر واحد للاتنين.
   العناصر دي interiors بيبنيها بنفسه على كل بيت بلدة (حلق الشباك عند ١٫١٥–٢٫٣٥، الباب،
   وأعمدة الأركان ٠٫٣٤ بارتفاع الحيطة)، فباس الواجهة بيحطها = مجموعتين شبابيك على نفس الحيطة
   بمستويين مختلفين، وبابين على نفس الوش. و**السقف** كمان: الهيكل بيبني بلاطة عند h-0.15
   ودرابزين على h+0.86، فالجمالون اللي كان worldart بتحطه على b.h كان سقف تانٍ بميل تاني
   بيقطع درابزين الأول. الملكية مش مسألة شكل: أي حاجة ليها مالك واحد مسمّى هنا.
   أي عنصر جديد: لو الهيكل بيبنيه، اسمه يدخل هنا وبس. */
export const SHELL_OWNS = ['winFrame', 'doorWood', 'post', 'roofGable'];
export function shellOwns(setName) { return SHELL_OWNS.indexOf(setName) >= 0; }
/* ٨٩٣/٨٩٨: بالِت الجص — كريمي، أوكر، رمادي فاتح، أبيض وسخ، رملي دافي، رمادي مزرق.
   مصدّر عشان التيست يحسب منه انتشار الألابيدو على مباني نوع واحد. */
export const PLASTER_PALETTE = [0xfff3e0, 0xf0d9b0, 0xe8eaec, 0xf5f2ea, 0xead6b8, 0xdfe4e6];
/* ٨٩٨: البالتة كلها فاتحة (٠٫٨٥–٠٫٩٦ في الفضاء الخطي)، فلو استخدمناها زي ما هي البلد كلها بتغمق
   ~١٠٪. بنقسم على متوسط لمعانها، فالانتشار بيفضل زي ما هو والمتوسط بيرجع ١٫٠ بالظبط —
   يعني التلوين بيفرّق المباني ومش بيغيّر سطوع الشارع. */
export const PLASTER_NORM = (() => {
  let s = 0;
  for (const h of PLASTER_PALETTE) { const c = new THREE.Color(h); s += 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b; }
  return 1 / (s / PLASTER_PALETTE.length);
})();

/* ===========================================================================
// ٩٤٧: تعريف MAT الميت اللي كان جوه التعليق اتشال — أي مفتاح يتضاف فيه كان بيضيع.
/* ===========================================================================
   المرحلة ٢: بناء هندسة الخريطة
   buildMapGeometry(ctx, j) -> {BND, groundMat}
   ctx = {scene, worldMeshes, boxes}
   =========================================================================== */
/* ---- تجميع الهندسة: كل الأجسام الساكنة بتندمج في ميش واحد لكل نوع مادة ----
   الهدف: تقليل الـdraw calls من ~1300 لعدد صغير. اللون بيتحول لـvertex color
   عشان كل صناديق النوع الواحد تشارك نفس المادة والتكستشر. */
/* ٨٩٨: العامل الوحيد اللي بيحوّل تلوينة المبنى لـvertex color. التلوينة بتتضرب هنا مرة واحدة بس،
   والألابيدو النهائي = تكستشر × tint المادة × (أبيض × تظليل × تلوينة) — كل لون مرة واحدة. */
export function vertexTintRGB(shade, tint) {
  const f = (shade == null || !(shade > 0)) ? 1 : shade;
  return [f * (tint ? tint.r : 1), f * (tint ? tint.g : 1), f * (tint ? tint.b : 1)];
}
function boxBatch() {
  const map = new Map();   // kind -> { geos: [], }
  const push = (kind, geo, pos, ry, color, sx, sy, shade, mtile, tint) => {
    const m = new THREE.Matrix4().makeRotationY(ry || 0);
    m.setPosition(pos[0], pos[1], pos[2]);
    geo.applyMatrix4(m);
    if (mtile) {
      // ٨٨٨: UV بالمتر لكل وش على حدة. قبل كده الحيطة الأربعة كلهم كانوا بياخدوا max(w,d)
      // فالصورة بتتمدّد على الوش الضيق وبتتقري خشب مخروت (بلاطة ٥١٢ كل ٠٫٧م، ~٢٧٠ تكرار على واجهة).
      // BoxGeometry: ٦ أوجه × ٤ رؤوس بالترتيب +x,-x,+y,-y,+z,-z.
      const uv = geo.attributes.uv, P = geo.parameters;
      if (uv && P && P.width != null) {
        const W_ = P.width, H_ = P.height, D_ = P.depth, T = mtile;
        const dims = [[D_, H_], [D_, H_], [W_, D_], [W_, D_], [W_, H_], [W_, H_]];
        for (let f = 0; f < 6; f++) {
          const su = dims[f][0] / T, sv = dims[f][1] / T;
          for (let i = f * 4; i < f * 4 + 4 && i < uv.count; i++) uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv);
        }
      }
    } else if ((sx && sx !== 1) || (sy && sy !== 1)) {
      const uv = geo.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (sx || 1), uv.getY(i) * (sy || 1));
    }
    const n = geo.attributes.position.count;
    // ٨٩٨: color (wcol) بيفضل في التوقيع لأن نداءات تانية بتبعته، بس مش هو حامل التلوينة —
    // التلوينة بتيجي في الباراميتر tint وبتتضرب في vertexTintRGB مرة واحدة.
    const col = new Float32Array(n * 3);
    // ٨٨٠: تظليل التلامس — من غير هندسة ولا draw call زيادة (اللون بيروح في نفس الـvertex color
    // اللي التجميع شايله أصلاً). البوكس عنده حلقتين رأسيتين بس، فالتدرّج خطّي بينهم:
    //   • حيطة (h ≥ ٢٫١م): قاعدة ×0.85 وسقف ×1.15 — متوسط (0.85+1.15)/2 = 1.00 بالظبط،
    //     يعني متوسط سطوع الحيطة ما بيتغيّرش، اللي بيتغيّر هو التدرّج.
    //   • صندوق متوسط (٠٫٥ ≤ h < ٢٫١م — صناديق وأثاث ودعامات): القاعدة ×0.78 والسقف ×1.00.
    //   • رقيق (h < ٠٫٥م — أرضيات وأسقف): ما بيتلمسش، عشان وش السقف من جوّه بيتشاف من تحت.
    const _b = (shade == null || !(shade > 0)) ? 1 : shade;
    const _H = (geo.parameters && geo.parameters.height) || 0;
    const _fTop = _H >= 2.1 ? 1.15 : (_H >= 0.5 ? 1.00 : 1);
    const _fBot = _H >= 2.1 ? 0.85 : (_H >= 0.5 ? 0.78 : 1);
    for (let i = 0; i < n; i++) {
      const _f = (_fTop === 1 && _fBot === 1) ? 1
        : (geo.attributes.position.getY(i) > pos[1] ? _fTop : _fBot);
      // ٨٨٠: اللون بقى عامل التظليل بس (أبيض × المعامل) — مش لون المادة. السبب: مسار PBR
      // (اللي اللعبة بتشتغل بيه) بيحطّ tint في المادة، فلو الفيرتكس شايل لون كمان بيحصل
      // الضرب مرتين اللي عملناه قبل كده. دلوقتي الألابيدو = تكستشر × tint × عامل — يعني
      // متوسط اللون ما بيتغيّرش خالص، اللي بيتغيّر هو التدرّج. الكانفس (fallback) بيتلوّن
      // من الكانفس نفسه (mapFor) اللي أصلاً ملوّن، فمش بيضيع لون.
      // ٨٩٨: _v = معامل التظليل (أبيض × غمق)، وضربه في تلوينة المبنى — التلوينة بتتضرب مرة واحدة
      // هنا بالظبط، ومش بتتحط في wcol ولا في لون المادة، فمفيش ضرب مرتين.
      const tv = vertexTintRGB(_b, tint);
      col[i * 3] = _f * tv[0]; col[i * 3 + 1] = _f * tv[1]; col[i * 3 + 2] = _f * tv[2];
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    if (!map.has(kind)) map.set(kind, []);
    map.get(kind).push(geo);
  };
  return { map, push };
}

// ٨٥٧: صخرة حقيقية بدل بوكس — icosahedron بتشويه ±٢٥٪ (نفس التشويه للرأس المكرر عشان السطح مايتفتحش)
function boulderGeo() {
  const g = new THREE.IcosahedronGeometry(1, 1);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const h = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
    const f = 0.78 + 0.44 * (h - Math.floor(h));
    p.setXYZ(i, x * f, y * f * 0.92, z * f);
  }
  g.computeVertexNormals();
  return g;
}
const TILE = 2.8;   // ٨٨٨: بلاطة الحيطة بالمتر — قرار الخرايط: ٢٫٨م
// ٨٩٣: تلوينة المبنى اللي البوكس جوّه بصمته (ولا حاجة = من غير تلوين).
// الشارع كله كان لون جص واحد، والباتش أصلاً بياخد لون لكل بوكس — فالتنويع مجاني.
function tintAt(j, x, z) {
  const T = j && j.__bTint;
  if (!T) return null;
  for (let i = 0; i < T.length; i++) {
    const t = T[i];
    if (Math.abs(x - t.x) <= t.hw && Math.abs(z - t.z) <= t.hd) return t.c;
  }
  return null;
}
function addBox(ctx, batch, o, col, solid = true, kind = 'default', shade, tint) {
  const [w, h, d] = o.size;
  const k = kind || 'default';
  const geo = new THREE.BoxGeometry(w, h, d);
  const ry = (o.rotation_y || 0) * Math.PI / 180;
  batch.push(k, geo, [o.position[0], o.position[1] + h / 2, o.position[2]], ry, col,
    1, 1, shade, TILE, tint);
  if (solid) ctx.boxes.push({ x: o.position[0], z: o.position[2], w, d, r: ry, h, k });
}

/* ---- النخل: InstancedMesh (جدع + سعف) بدل ميش لكل نخلة ---- */
// تاج النخلة: سعف حقيقي (٩ سعفات مدببة مايلة لتحت) بدل الكورة المضغوطة
function palmCrownGeo() {
  const parts = [], SEG = 4;
  // حلقة تانية أقصر وجوّه: بتفرّق شكل النخلة عن شكل العنكبوت
  const ring = (N, radius, droop, lift, width, phase) => {
    for (let i = 0; i < N; i++) {
      const a = i / N * Math.PI * 2 + (i % 2 ? 0.21 : 0) + phase;
      const pos = [], idx = [];
      for (let k = 0; k <= SEG; k++) {
        const u = k / SEG;
        const w = width * (1 - u * 0.82);
        const drop = -droop * u * u + lift;
        const r = u * radius;
        const x = Math.cos(a) * r, z = Math.sin(a) * r;
        const px = -Math.sin(a) * w, pz = Math.cos(a) * w;
        pos.push(x - px, drop, z - pz, x + px, drop, z + pz);
        if (k < SEG) { const b2 = k * 2; idx.push(b2, b2 + 1, b2 + 2, b2 + 1, b2 + 3, b2 + 2); }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setIndex(idx); g.computeVertexNormals();
      parts.push(g);
    }
  };
  ring(9, 1.00, 0.62, 0.07, 0.17, 0);
  ring(7, 0.62, 0.30, 0.11, 0.13, 0.45);
  const merged = mergeGeometries(parts, false) || parts[0];
  for (const g of parts) if (g !== merged) g.dispose();
  return merged;
}

/* ---- موديلات نخل حقيقية (GLB) بدل السعف الإجرائي ----
   الشكل أحسن بكتير من الكورة، والتحميل async: اللعبة بتلعب بالسعف الإجرائي
   ولو الموديل وصل بيتشال (visible=false) وبيتحط مكانه InstancedMesh.
   لو التحميل فشل أو الملف مش موجود، السعف الإجرائي بيفضل زي ما هو (fallback). */
const PALM_GLB = [
  'assets/env/desert_batch1_plants_rocks/tree_palm.glb',      // ~٥م، تاج ٣م
  'assets/env/desert_batch1_plants_rocks/tree_palmTall.glb'   // ~٧٫٥م، تاج ٥٫٧م
];

// بيفصل ميشات الموديل لجزئين: جذع + سعف، وبيرجّع جيومتري مطبَّع (قاعدته عند y=0 وطوله ١)
function gltfPalmParts(gltf) {
  const groups = new Map();
  gltf.scene.updateMatrixWorld(true);
  gltf.scene.traverse(o => {
    if (!o.isMesh || !o.geometry) return;
    const nm = ((o.material && o.material.name) || '').toLowerCase();
    const key = /leaf|frond|green|palm/.test(nm) && !/bark|trunk|wood/.test(nm) ? 'leaf' : 'bark';
    const g = o.geometry.clone();
    g.applyMatrix4(o.matrixWorld);
    for (const a of Object.keys(g.attributes)) if (a !== 'position' && a !== 'normal' && a !== 'uv') g.deleteAttribute(a);
    if (!g.attributes.normal) g.computeVertexNormals();
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(g);
  });
  const parts = {};
  const box = new THREE.Box3();
  for (const [k, list] of groups) {
    const g = list.length > 1 ? (mergeGeometries(list, false) || list[0]) : list[0];
    for (const other of list) if (other !== g) other.dispose();
    g.computeBoundingBox();
    box.union(g.boundingBox);
    parts[k] = g;
  }
  const H = Math.max(0.01, box.max.y - box.min.y);
  for (const k in parts) {
    const g = parts[k];
    g.translate(0, -box.min.y, 0);
    g.scale(1 / H, 1 / H, 1 / H);
    g.computeBoundingBox(); g.computeBoundingSphere();
  }
  // ٨٦٠: جذع الـGLB أتخن من باب البيت. المقاس المقيس من الملفات:
  //   tree_palmTall: جذع 0.937×1.133م على طول 6.902م → بعد التطبيع × height_m (٧٫٥) = 1.02–1.23م
  //   tree_palm:     جذع 0.355م على 4.736م → 0.56م عند ٧٫٥م
  // الجذع الإجرائي (world.js:372) 0.22م قاعدة / 0.14م قمة — عرض شخص. بنستبدل جذع الـGLB
  // بأسطوانة مستدقة بنفس المقاس: ٧ أضلاع = ٢٨ مثلث بدل ٣٤، والسعف بتاع الـGLB زي ما هو.
  if (parts.bark) {
    const yTop = Math.max(0.2, parts.bark.boundingBox.max.y);
    const rBase = 0.11 / 7.5, rTop = 0.07 / 7.5;   // بالمتر على ارتفاع مرجعي ٧٫٥م، مطبَّع زي باقي الأجزاء
    const t = new THREE.CylinderGeometry(rTop, rBase, yTop, 7, 1, false);
    t.translate(0, yTop / 2, 0);
    parts.bark.dispose();
    parts.bark = t;
  }
  return parts;
}

// بيبني InstancedMesh من موديل GLB لنفس النخلات، بيرجّع الميشات اللي اتعملت
function palmFromGltf(ctx, trees, gltf) {
  const parts = gltfPalmParts(gltf);
  // تاج تاني مدوّر ٦٠° ومصغّر ٠٫٨٥ عشان السعف يبقى أكثف (‎+١٦٨ tri للنخلة)
  if (parts.leaf) {
    const g2 = parts.leaf.clone();
    g2.computeBoundingBox();
    const c = g2.boundingBox.getCenter(new THREE.Vector3());
    g2.translate(-c.x, -c.y, -c.z);
    g2.rotateY(Math.PI / 3);
    g2.scale(0.85, 0.9, 0.85);
    g2.translate(c.x, c.y, c.z);
    g2.computeBoundingBox(); g2.computeBoundingSphere();
    parts.leaf2 = g2;
  }
  const leafMat = new THREE.MeshLambertMaterial({ color: 0x4f7a3a, side: THREE.DoubleSide });
  const barkMat = new THREE.MeshLambertMaterial({ color: 0x7a5a3a });
  const mtx = new THREE.Matrix4(), q = new THREE.Quaternion(), pos = new THREE.Vector3(), scl = new THREE.Vector3();
  const made = [];
  for (const k in parts) {
    const im = new THREE.InstancedMesh(parts[k], k === 'leaf' || k === 'leaf2' ? leafMat : barkMat, trees.length);
    for (let i = 0; i < trees.length; i++) {
      const t = trees[i], h = t.height_m || 6;
      pos.set(t.position[0], 0, t.position[2]); scl.set(h, h, h);
      mtx.compose(pos, q, scl); im.setMatrixAt(i, mtx);
    }
    im.instanceMatrix.needsUpdate = true;
    if (typeof im.computeBoundingSphere === 'function') { try { im.computeBoundingSphere(); } catch (e) { } }
    im.castShadow = true; im.receiveShadow = true;
    im.userData.kind = 'wood';
    ctx.worldMeshes.push(im); ctx.scene.add(im);
    made.push(im);
  }
  return made;
}

function palmInstances(ctx, trees) {
  if (!trees.length) return;
  // ٨٢١: مفيش نخل على ١٤م من أي نقطة ميلاد
  try {
    const sps = [];
    const mj = ctx.mapJsonRaw || {};
    for (const team of Object.values(mj.spawns || {})) for (const s2 of (team || [])) {
      const pp = s2 && (s2.position || s2);
      if (pp && pp.length >= 2) sps.push([pp[0] || 0, pp[2] || 0]);
    }
    if (sps.length) {
      const before = trees.length;
      // ٨٣٣: ١٦م ماكانش كفاية — جذع tree_palmTall (~١م عرض) كان لسه بيبان ورا اللاعب
      trees = trees.filter(t => !sps.some(s3 => Math.hypot(t.position[0] - s3[0], t.position[2] - s3[1]) < 24));
      if (before !== trees.length) console.log('[world] palms cleared from spawn:', before - trees.length);
    }
  } catch (e) {}
  if (!trees.length) return;
  // ٨٢١: جذع نخلة رفيع ١٤–٢٢سم قطر (كان ٤٨–٦٨سم)
  const trunkGeo = new THREE.CylinderGeometry(.07, .11, 1, 12);
  trunkGeo.translate(0, .5, 0);
  const canopyGeo = palmCrownGeo();
  // ٨٢١: لحاء حقيقي (wood PBR) بدل بني سادة
  const trunkMat = new THREE.MeshLambertMaterial({ color: 0xa08466 });
  try {
    const _bt = new THREE.TextureLoader().load('textures/pbr/wood_color.jpg');
    _bt.wrapS = _bt.wrapT = THREE.RepeatWrapping; _bt.repeat.set(3, 7);
    if (THREE.SRGBColorSpace) _bt.colorSpace = THREE.SRGBColorSpace;
    trunkMat.map = _bt; trunkMat.needsUpdate = true;
  } catch (e) {}
  const canopyMat = new THREE.MeshLambertMaterial({ color: 0x4f7a3a, side: THREE.DoubleSide });
  const mtx = new THREE.Matrix4(), q = new THREE.Quaternion(), pos = new THREE.Vector3(), scl = new THREE.Vector3();
  // مجموعتين بالتناوب: واحدة هتاخد tree_palm وواحدة tree_palmTall (شكل متنوّع)
  const groups = [trees.filter((_, i) => i % 2 === 0), trees.filter((_, i) => i % 2 === 1)];
  const fallback = groups.map(list => {
    if (!list.length) return null;
    const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, list.length);
    const canopies = new THREE.InstancedMesh(canopyGeo, canopyMat, list.length);
    for (let i = 0; i < list.length; i++) {
      const t = list[i], h = t.height_m || 6, r = (t.canopy_m || 2) * .6;
      pos.set(t.position[0], 0, t.position[2]); scl.set(1, h, 1);
      mtx.compose(pos, q, scl); trunks.setMatrixAt(i, mtx);
      pos.set(t.position[0], h, t.position[2]); scl.set(r, r * 1.15, r);
      mtx.compose(pos, q, scl); canopies.setMatrixAt(i, mtx);
    }
    trunks.instanceMatrix.needsUpdate = true; canopies.instanceMatrix.needsUpdate = true;
    /* نفس فخ الـInstancedMesh: الكرة من الجيومتري حول الأصل — لازم تتحسب بعد المصفوفات */
    for (const im of [trunks, canopies]) {
      if (typeof im.computeBoundingSphere === 'function') { try { im.computeBoundingSphere(); } catch (e) { } }
    }
    trunks.castShadow = true; trunks.receiveShadow = true;
    canopies.castShadow = true; canopies.receiveShadow = true;
    trunks.userData.kind = 'wood'; canopies.userData.kind = 'wood';
    ctx.worldMeshes.push(trunks, canopies); ctx.scene.add(trunks, canopies);
    return [trunks, canopies];
  });
  // التحميل في الخلفية — مفيش await، اللعبة ماشية بالسعف الإجرائي لحد ما يوصل
  if (typeof GLTFLoader !== 'function') return;
  const loader = new GLTFLoader();
  PALM_GLB.forEach((file, k) => {
    const list = groups[k];
    if (!list || !list.length) return;
    loader.load(file, gltf => {
      try {
        const made = palmFromGltf(ctx, list, gltf);
        if (!made.length) return;
        const fb = fallback[k];
        if (fb) for (const im of fb) { im.visible = false; ctx.scene.remove(im); }
        if (typeof window !== 'undefined') window.__PALM = (window.__PALM || 0) + 1;
      } catch (e) { if (typeof console !== 'undefined') console.warn('palm glb', e && e.message); }
    }, undefined, e => { if (typeof console !== 'undefined') console.warn('palm glb load failed', file, e && e.message); });
  });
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

// أرقام نسخ الخرائط (variant) — الرقم ده هو اللي بيتقرا من ?variant= أو cfg.variant في main.js
// ١ = «الساحة» (٦٥م لأقل من ٦ لاعبين) · ٢ = مستودع قديم · ٣ = «وادي» (٢٠٠م) · ٤ = «واو» (٢٠٠م) · ٥ = ساحة تدريب (مش الافتراضية)
export const VARIANT_ARENA = 1, VARIANT_YARD = 2, VARIANT_VALLEY = 3, VARIANT_WAW = 4, VARIANT_TRAINING = 5;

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

/* ٩٣١: خريطة فيها بلدة مابتاخدش مقياس الميني ٦٥م. تحت ٠٫١٢ scaleTiny بتضغط الأحجام
   كمان، وفلتر بيوت البلدة في buildMapGeometry بيتفلتر على وحدات العالم المطلقة
   (size ≥ ٦م)، فبيرجع صفر → ctx.townHouses = [] → interiors بتقع على fallback أقرب
   ٥ مبانٍ و٣٤ بيت بيفضلوا من غير هيكل وسقف (حلقات بارابيت والسماء جوّاها).
   القرار: أي خريطة فيها بلدة أرضيتها ٢٠٠م، والميني بيفضل للخرايط اللي مافيهاش بلدة. */
export function hasTownJson(j) {
  const bs = (j && j.buildings) || [];
  for (const o of bs) { const z = o && o.size; if (z && z[1] >= 2.6 && z[0] >= 6 && z[2] >= 6) return true; }
  return false;
}

export function mapScaleFor(n, json) {
  if (n === null || n === undefined || n === '') return 1;
  const p = Number(n);
  if (!isFinite(p)) return 1;
  if (p <= 6) return +(hasTownJson(json) ? 200 / 900 : 65 / 900).toFixed(4);   // ٩٣١: بلدة = أرضية ٢٠٠م
  // أرضية ٢٠٠م: البلدة المؤلفة نصف قطرها ~٩٩م، فأي مقياس أصغر بيقصّها.
  // عدد البوتات مش المفروض يغيّر الخريطة اللي اللاعب بيشوفها (زي buildCoastMap: ٢٠٠/٩٠٠).
  return +(Math.max(200, sideForPlayers(p)) / 900).toFixed(4);   // ٩٠٠ = الخريطة الأصلية (bounds ±450)
}

// نصف قطر البلدة اللي بيفضل ثابت: أبعد ٢١ مبنى عن المركز + هامش
export function townRadius(j) {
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
/* ===== الساحة: حيطة طوب حوالين المحيط + أرضية مرصوفة + مدخلين ===== */
export function arenaRing(j, halfOverride) {
  if (!j) return j;
  const half = halfOverride != null ? halfOverride : (j.bounds && j.bounds.max ? j.bounds.max[0] : 0);
  if (!(half > 8)) return j;
  if (halfOverride == null && half > 40) return j;   // الساحة الصغيرة بس (٦٥×٦٥)، مش الخرايط الكبيرة
  {
    const R = half - 1.2, WH = 3.4, WT = 0.6, GW = 7.0;
    j.walls = [];
    const seg = (x, z, w, d) => j.walls.push({ id: 'arena_w' + j.walls.length, position: [+x.toFixed(2), 0, +z.toFixed(2)], size: [+w.toFixed(2), WH, +d.toFixed(2)], rotation_y: 0, material: 'mud_brick', solid: true });
    const sideW = R - GW / 2;
    for (const sz of [-1, 1]) {                                  // شمال وجنوب: مدخل في النص
      seg(-(GW / 2 + sideW / 2), sz * R, sideW, WT);
      seg((GW / 2 + sideW / 2), sz * R, sideW, WT);
      // بوابة: عمودين بارتفاع السور بالظبط. الكمرة (lintel) اتشالت — كانت عارضة طايرة في الهوا
      // فوق الفتحة ٧م ومش متسندة على حاجة غير ٠.٩م من كل ناحية (شوف لقطة ٢١:٢٦).
      for (const sx of [-1, 1]) j.walls.push({ id: 'arena_gate' + j.walls.length, position: [sx * (GW / 2 + 0.45), 0, sz * R], size: [0.9, WH, WT + 0.25], rotation_y: 0, material: 'brick', solid: true });
    }
    for (const sx of [-1, 1]) seg(sx * R, 0, WT, R * 2);          // شرق وغرب: حيطة كاملة
    // الساحة: نشيل طرق/أرصفة البلدة القديمة — تفضل أرضية الساحة بس
    j.ground = (j.ground || []).filter(g => g.id === 'ground_main');
    if (!j.ground.length) j.ground.push({ id: 'arena_floor', position: [0, 0.05, 0], size: [+(R * 2 - 0.8).toFixed(2), 0.1, +(R * 2 - 0.8).toFixed(2)], rotation_y: 0, type: 'ground', material: 'concrete' });
    // اللي شكله وحش بره الساحة يتشال
    // البروبس/الحيطان القديمة اللي جوه الساحة (قطع كبيرة) تتشال
    j.props = (j.props || []).filter(o => {
      const q = o.position || [0, 0, 0], sz = o.size || [0, 0, 0];
      if (Math.max(sz[0], sz[2]) > 8) return false;
      return Math.hypot(q[0], q[2]) < R - 2.5;
    });
    // الغطا: نشيل حيطان الخريطة القديمة (قطع كبيرة) واللي بره الساحة
    j.cover = (j.cover || []).filter(o => {
      const q = o.position || [0, 0, 0], sz = o.size || [0, 0, 0];
      if (Math.max(sz[0], sz[2]) > 8) return false;
      return Math.hypot(q[0], q[2]) < R - 3.5;
    });
    j.trees = (j.trees || []).filter(t => { const q = t.position || [0, 0, 0]; return Math.hypot(q[0], q[2]) < R - 3.0; });
  }
  return j;
}


// ===========================================================================
// «ساحة التدريب» (variant 1) — مستطيل ٧٠×٩٠م على أرقام فيديو «ساحة التدريب القديمة»:
// أرضية خرسانة، ٦ ترابيزات أسلحة ٢٫٤×١٫٢×٠٫٩، ٣ كونتينرات زرقا + رمادي، سلمين حديد،
// مبنى برتقالي دورين ١٢×٩، سور شبك ٣م على أعمدة، ميدان رماية ٣٠/٦٢م بحواجز خرسانية،
// لوحة خرايط ٣×٢ في النص، وعشب جاف/تلال رملية بره السور.
// ===========================================================================
// ===========================================================================
// «الساحة» (variant 1) — ساحة Arena/Warehouse على مرجع فيديو TCc-ky_J5Pk:
// ٥٥ × ٤٠ م (أطول في اتجاه x)، أرض تراب فاتح + بقع عشب، سور خرسانة/محارة ٤٫٥م
// بأجزاء حديد مضلّع وشبك، ٤ مباني لازقة في السور، ٦ كونتينرات ٦٫٠٦×٢٫٤٤×٢٫٥٩م،
// وغطا خفيف في النص. المسطرة: كونتينر ٢٠ قدم = ٦٫٠٦م + شخصية ١٫٨م.
// ===========================================================================
export function buildArena55(j, s) {
  // «المستودع» — PUBG Mobile TDM: Warehouse. ٤٦ × ٧٨ م (النسبة ١:١٫٧)، تماثل مرآة تام
  // قاعدتين ٢٠×٨ على الطرفين · مستودع مركزي ١٧×٢٠ · عشتين ٨×٦ في الأركان
  const HW = 22.5, HD = 39;                      // ٤٥ × ٧٨ م
  j.__mapVariant = 1; j.__mapScale = s;
  j.walls = []; j.cover = []; j.trees = []; j.catwalk = []; j.buildings = []; j.loot_points = [];
  // حدود الخريطة ٤٥×٧٨ زي ما هي. player.js بقى بيقصّ بمحورين من __MAP_BOUNDS،
  // فمش محتاجين مربّع كبير يلفّ الخريطة.
  j.bounds = { size_m: [HW * 2, HD * 2], min: [-HW, -HD], max: [HW, HD], hard_wall: true, ceiling_m: 30 };
  // position[1] = قاع الصندوق (addBox بيضيف h/2) — مش المركز
  const W = (x, z, w, h, d, mat, solid, r, y0) => j.walls.push({ id: 'ar_w' + j.walls.length, position: [+x.toFixed(2), +(y0 || 0).toFixed(2), +z.toFixed(2)], size: [w, h, d], rotation_y: r || 0, material: mat, solid: solid !== false });
  const SLAB = (x, y, z, w, t, d, mat, solid, r) => j.walls.push({ id: 'ar_s' + j.walls.length, position: [+x.toFixed(2), +y.toFixed(2), +z.toFixed(2)], size: [w, t, d], rotation_y: r || 0, material: mat, solid: solid === true });
  const C = (x, z, w, h, d, type, r, y0) => j.cover.push({ id: 'ar_c' + j.cover.length, position: [+x.toFixed(2), +(y0 || 0).toFixed(2), +z.toFixed(2)], size: [w, h, d], rotation_y: r || 0, type: type || 'crate' });
  const B = (id, x, z, w, h, d, mat, r, fl) => j.buildings.push({ id, position: [x, 0, z], size: [w, h, d], rotation_y: r || 0, floors: fl || 1, material: mat, roof: true, __cluster: 0 });

  // ---------- الأرض: خرسانة (مفتاح concrete) ----------
  j.ground = [
    { id: 'ground_outer', position: [0, -0.2, 0], size: [HD * 2 + 24, 0.3, HD * 2 + 24], rotation_y: 0, type: 'ground', material: 'concrete' },
    { id: 'ground_main', position: [0, 0, 0], size: [HW * 2, 0.4, HD * 2], rotation_y: 0, type: 'ground', material: 'concrete' }
  ];
  // بقع الرمل/الزيت المرسومة فوق الأرض اتشالت — التنويع لازم ييجي من الـtexture نفسه (شغل الجرافيك)

  // ---------- السور ٤٫٥م ----------
  const PH = 4.5, T = 0.55;
  for (const sz of [-1, 1]) {
    W(-HW * 0.66, sz * HD, HW * 0.68, PH, T, 'concrete');
    W(0, sz * HD, HW * 0.66, PH, T, 'metal');
    W(HW * 0.66, sz * HD, HW * 0.68, PH, T, 'concrete');
  }
  // الجانبين الطويلين: قطعتين بس، من الركن للركن — كان فيه فتحة ١٥٫٦م في النص
  for (const sx of [-1, 1]) {
    W(sx * HW, -HD / 2, T, PH, HD, 'concrete');
    W(sx * HW, HD / 2, T, PH, HD, 'metal');
  }
  for (const sz of [-1, 1]) SLAB(0, PH, sz * HD, HW * 2, 0.9, 0.08, 'metal');
  for (const sx of [-1, 1]) SLAB(sx * HW, PH, 0, 0.08, 0.9, HD * 2, 'metal');

  // ---------- قاعدتين ٢٠×٨ على الطرفين: مبنى مفتوح على الملعب + منضدة أسلحة ----------
  const BASES = [];
  for (const ze of [-1, 1]) {
    const w = 20, d = 8, h = 3.8;
    const cz = ze * (HD - d / 2);            // مركز القاعدة
    const zBack = ze * (HD - 0.35), zFront = ze * (HD - d);
    W(0, zBack, w, h, 0.45, 'concrete');                       // الضهر
    W(-w / 2, cz, 0.45, h, d, 'concrete');                     // الجنبين
    W(w / 2, cz, 0.45, h, d, 'concrete');
    W(-(w / 2 - 2.5), zFront, (w - 10) / 2, h, 0.45, 'concrete');   // الوش: قطعتين ٥م بفتحة ١٠م
    W(w / 2 - 2.5, zFront, (w - 10) / 2, h, 0.45, 'concrete');
    SLAB(0, h, cz, w + 0.6, 0.22, d + 0.6, 'concrete');        // سقف
    j.ground.push({ id: 'ar_base' + (ze > 0 ? 'b' : 'a'), position: [0, 0.03, cz], size: [w - 1.0, 0.06, d - 1.0], rotation_y: 0, type: 'ground', material: 'tile_grey' });
    // منضدة أسلحة — على حيطة الضهر، بعيدة ٣م+ عن أي نقطة سبان (كانت في النص على ٠٫٦م من السبان)
    C(0, ze * (HD - 1.1), 2.6, 0.9, 1.2, 'table'); j.cover[j.cover.length - 1].material = 'wood';
    BASES.push({ ze, cz });
    // عشة ٨×٦ جنب القاعدة بصناديق تطلعك على سطحها
    const sx = ze > 0 ? -1 : 1, bx = sx * 14.5, bz = ze * (HD - 15);
    const sw = 8, sd = 6, sh = 3.2;
    W(bx, bz - ze * sd / 2, sw, sh, 0.3, 'mud_brick');        // ضهر العشة (ناحية القاعدة)
    W(bx - sw / 2, bz, 0.3, sh, sd, 'mud_brick');
    W(bx + sw / 2, bz, 0.3, sh, sd, 'mud_brick');
    SLAB(bx, sh, bz, sw + 0.4, 0.18, sd + 0.4, 'mud_brick');
    j.catwalk.push({ position: [bx, sh, bz], size: [sw, 0.1, sd], material: 'mud_brick', solid: false, floor: true });
    // ٣ صناديق درج على جنب العشة
    for (let i = 0; i < 3; i++) { C(bx + (sx > 0 ? -1 : 1) * (sw / 2 + 0.7), bz + (i - 1) * 1.3, 1.2, 1.0 + i * 0.0, 1.2, 'crate', 0, i * 1.0); j.cover[j.cover.length - 1].material = 'wood'; }
  }

  // ---------- المستودع المركزي ١٧×٢٠ — قلب الخريطة ----------
  {
    const w = 17, d = 20, h = 6.2;
    for (const sx of [-1, 1]) {                                  // الجانبين الطويلين: ٣ قطع بفتحتين
      for (const zc of [-8, 0, 8]) W(sx * w / 2, zc, 0.45, h, 4, 'concrete');
    }
    for (const sz of [-1, 1]) {                                  // الجانبين القصيرين: قطعتين بفتحة ٦م
      W(-5.75, sz * d / 2, 5.5, h, 0.45, 'concrete');
      W(5.75, sz * d / 2, 5.5, h, 0.45, 'concrete');
    }
    for (const cx of [-4, 4]) for (const cz of [-5, 5]) W(cx, cz, 0.4, h, 0.4, 'metal');      // ٤ أعمدة
    j.ground.push({ id: 'ar_wh_floor', position: [0, 0.03, 0], size: [w - 0.6, 0.06, d - 0.6], rotation_y: 0, type: 'ground', material: 'wood' });   // باركيه جوه الهنجر
    SLAB(0, h, 0, w + 0.7, 0.2, d + 0.7, 'metal');               // السقف
    for (let i = 0; i < 6; i++) {                                // تروس بإطار أزرق
      const tz = -d / 2 + 1.6 + i * (d - 3.2) / 5;
      SLAB(0, h - 0.6, tz, w - 0.3, 0.16, 0.16, 'paint_blue');
      SLAB(-w / 2 + 0.4, h - 0.6, tz, 0.16, 0.6, 0.16, 'paint_blue');
      SLAB(w / 2 - 0.4, h - 0.6, tz, 0.16, 0.6, 0.16, 'paint_blue');
    }
    for (let i = 0; i < 4; i++) SLAB(0, h - 0.2, -6 + i * 4, w - 2.4, 0.1, 0.5, 'white');   // شرائط إضاءة
    j.catwalk.push({ position: [0, 3.0, -d / 2 + 2.0], size: [w - 2.0, 0.2, 3.2], material: 'metal', solid: false, floor: true });
    // طاولة معدنية ورفوف خشب جوّه الهنجر (مرايا ١٨٠°) — C مش piece لأن piece بيتعرّف بعدين
    const CV = (x, z, w, h, d, type, mat, y0) => { C(x, z, w, h, d, type, 0, y0); j.cover[j.cover.length - 1].material = mat; };
    CV(4.5, -4.0, 1.8, 0.12, 0.9, 'table', 'metal', 0.78); CV(4.5, -4.0, 0.12, 0.78, 0.9, 'table', 'metal', 0);
    CV(-4.5, 4.0, 1.8, 0.12, 0.9, 'table', 'metal', 0.78); CV(-4.5, 4.0, 0.12, 0.78, 0.9, 'table', 'metal', 0);
    for (const sx2 of [-1, 1]) {                                  // رفوف خشب على الحيطة
      const rx = sx2 * 6.6, rz = sx2 * 2.0;
      CV(rx, rz, 0.14, 2.0, 1.6, 'crate', 'wood', 0);
      for (let i = 0; i < 3; i++) CV(rx, rz, 0.6, 0.1, 1.6, 'crate', 'wood', 0.6 + i * 0.6);
    }
    // السلاح القوي في النص كطعم
    C(0, 0, 1.6, 1.0, 1.6, 'crate'); j.cover[j.cover.length - 1].material = 'wood';
  }

  // ---------- كونتينرات ٦٫٠٦ × ٢٫٤٤ × ٢٫٥٩ ----------
  const CONT = (id, x, z, mat, r) => {
    const w = 6.06, d = 2.44, h = 2.59, t = 0.12;
    const rr = (r || 0) * Math.PI / 180, c = Math.cos(rr), sn = Math.sin(rr);
    const put = (lx, lz, ww, dd) => W(x + lx * c + lz * sn, z - lx * sn + lz * c, ww, h, dd, mat, true, r || 0);
    put(0, -d / 2, w, t); put(0, d / 2, w, t); put(-w / 2, 0, t, d); put(w / 2, 0, t, d);
    SLAB(x, h, z, w, 0.12, d, mat);
    j.catwalk.push({ position: [x, h, z], size: [w, 0.1, d], material: 'metal', solid: false, floor: true });
  };
  CONT('ar_cont_a', -13.5, -13.0, 'paint_blue', 0);
  CONT('ar_cont_b', 13.5, 13.0, 'paint_blue', 0);
  CONT('ar_cont_c', -13.5, 13.0, 'paint_orange', 90);
  CONT('ar_cont_d', 13.5, -13.0, 'paint_orange', 90);

  // ---------- عربيات القطار ٨٫٥م — علامة الخريطة ----------
  const TRAIN = (x, z, r) => {
    const L = 8.5, Wd = 2.7, H = 3.1, t = 0.18;
    const rr = (r || 0) * Math.PI / 180, c = Math.cos(rr), sn = Math.sin(rr);
    const put = (lx, lz, ww, hh, dd, y0) => W(x + lx * c + lz * sn, z - lx * sn + lz * c, ww, hh, dd, 'metal', true, r || 0, y0);
    put(0, -Wd / 2, L, H, t, 0.5); put(0, Wd / 2, L, H, t, 0.5);
    put(-L / 2, 0, t, H, Wd, 0.5); put(L / 2, 0, t, H, Wd, 0.5);
    SLAB(x, H + 0.5, z, L + 0.2, 0.16, Wd + 0.2, 'metal');
    put(0, -Wd / 2 + 0.4, 2.2, 0.55, 1.2, 0); put(0, Wd / 2 - 0.4, 2.2, 0.55, 1.2, 0);
    j.catwalk.push({ position: [x, H + 0.5, z], size: [L, 0.1, Wd], material: 'metal', solid: false, floor: true });
  };
  TRAIN(-11.5, -21.5, 0);
  TRAIN(11.5, 21.5, 0);

  // ---------- هيكلين L متجهين للنص ----------
  const ELL = (x, z, sx, sz) => {
    W(x, z, 6.0, 2.2, 0.4, 'concrete', true, 0);
    W(x + sx * 3.0, z + sz * 2.0, 0.4, 2.2, 4.4, 'concrete', true, 0);
  };
  ELL(-6.5, -18.0, -1, 1);
  ELL(6.5, 18.0, 1, -1);

  // ---------- الغطا ----------
  const solids0 = [];
  for (const b of j.buildings) solids0.push([b.position[0], b.position[2], b.size[0] / 2, b.size[2] / 2, (b.rotation_y || 0) * Math.PI / 180]);
  for (const wl of j.walls) if (wl.solid !== false) solids0.push([wl.position[0], wl.position[2], wl.size[0] / 2, wl.size[2] / 2, (wl.rotation_y || 0) * Math.PI / 180]);
  const hits = (x, z, w, d) => {
    if (Math.abs(x) > HW - 2.2 || Math.abs(z) > HD - 2.2) return true;
    const hw = w / 2, hd = d / 2;
    for (const [sx, sz, shw, shd, rot] of solids0) {
      const c = Math.cos(rot), sn = Math.sin(rot);
      const dx = x - sx, dz = z - sz;
      const lx = Math.abs(dx * c - dz * sn), lz = Math.abs(dx * sn + dz * c);
      if (lx < hw + shw - 0.05 && lz < hd + shd - 0.05) return true;
    }
    for (const c of j.cover) if (Math.abs(x - c.position[0]) < hw + c.size[0] / 2 - 0.05 && Math.abs(z - c.position[2]) < hd + c.size[2] / 2 - 0.05) return true;
    // الحيطان كمان (الكونتينرات/القطر/حيطان المباني) — قبل كده الغطا كان بيدخل جوه الكونتينر
    for (const o of j.walls) {
      if (o.solid === false) continue;
      const rr = (o.rotation_y || 0) * Math.PI / 180, c2 = Math.cos(rr), s2 = Math.sin(rr);
      const dx2 = x - o.position[0], dz2 = z - o.position[2];
      const lx2 = Math.abs(dx2 * c2 - dz2 * s2), lz2 = Math.abs(dx2 * s2 + dz2 * c2);
      if (lx2 < hw + o.size[0] / 2 - 0.05 && lz2 < hd + o.size[2] / 2 - 0.05) return true;
    }
    return false;
  };
  const piece = (x, z, w, h, d, type, mat, r, y0) => {
    if (hits(x, z, w, d)) return;
    C(x, z, w, h, d, type, r || 0, y0 || 0);
    // كل عنصر لازم يطلع بمادة معروفة — مفيش عنصر من غير مفتاح
    const m = mat || (type === 'barrel' ? 'metal' : type === 'concrete' ? 'concrete' : type === 'block' ? 'block_beige' : type === 'table' ? 'wood' : 'wood');
    j.cover[j.cover.length - 1].material = m;
  };
  // مجموعات متماثلة (كل عنصر وله نظير بالدوران ١٨٠° حول المركز)
  const MIRROR = [
    [4.0, -6.0, 'a'], [7.5, -3.0, 'b'], [10.5, 3.5, 'a'], [16.0, -2.0, 'c'],
    [3.0, 12.5, 'b'], [9.0, 15.5, 'a'], [16.5, 9.0, 'd'], [18.5, -9.0, 'e'],
    [3.0, -16.0, 'a'], [8.0, -9.0, 'd']
  ];
  const TPL = {
    a: [[0, 0, 1.2, 1.0, 1.2, 'crate', 'wood'], [1.2, 0, 1.2, 1.0, 1.2, 'crate', 'sand']],
    b: [[0, 0, 2.0, 1.2, 1.2, 'concrete', null], [2.0, 0, 1.2, 1.0, 1.2, 'crate', 'wood']],
    c: [[0, 0, 2.5, 1.1, 1.5, 'crate', 'wood'], [2.5, 0, 1.2, 1.0, 1.2, 'crate', 'sand']],
    d: [[0, 0, 0.9, 1.0, 0.9, 'barrel', null], [0.9, 0, 0.9, 1.0, 0.9, 'barrel', null]],
    e: [[0, 0, 1.2, 1.0, 1.2, 'crate', 'mud_brick'], [0, 1.2, 1.2, 1.0, 1.2, 'crate', 'wood']]
  };
  for (const [cx, cz, t] of MIRROR) {
    for (const it of TPL[t]) { piece(cx + it[0], cz + it[1], it[2], it[3], it[4], it[5], it[6]); piece(-(cx + it[0]), -(cz + it[1]), it[2], it[3], it[4], it[5], it[6]); }
  }
  // برج قنص: صناديق مرصوصة ٣ أدوار
  // مرايا ١٨٠°: الإزاحة جوه البرج بتتقلب مع الدوران، وإلا الرصّة بتميل ناحية واحدة في الاتنين
  const TOWER = (x, z) => {
    const mx = x < 0 ? 1 : -1, mz = z < 0 ? 1 : -1;
    const put = (dx, dz, y0, mat) => { C(x + mx * dx, z + mz * dz, 1.2, 1.2, 1.2, 'crate', 0, y0); j.cover[j.cover.length - 1].material = mat; };
    for (let i = 0; i < 4; i++) put((i % 2) * 1.25, Math.floor(i / 2) * 1.25, 0, 'wood');
    put(0.6, 0.6, 1.2, 'wood');
    put(0.6, 0.6, 2.4, 'sand');
  };
  TOWER(-3.5, -24.5); TOWER(3.5, 24.5);
  // حواجز خشب أزرق
  for (const [bx, bz, br] of [[-17.0, -5.0, 0], [17.0, 5.0, 0], [-10.0, 6.5, 90], [10.0, -6.5, 90], [0, -29.5, 0], [0, 29.5, 0]]) {
    W(bx, bz, 2.0, 1.0, 0.14, 'paint_blue', true, br);
  }
  // رصّ بلوكات أسمنت بيچ
  const stack = (sx, sz) => {
    const mx = sx < 0 ? 1 : -1;                       // نفس مرايا ١٨٠°
    const put = (x, z, y0) => { C(x, z, 0.4, 0.2, 0.2, 'block', 0, y0); j.cover[j.cover.length - 1].material = 'block_beige'; };
    for (let i = 0; i < 4; i++) put(sx + mx * i * 0.42, sz, 0);
    for (let i = 0; i < 3; i++) put(sx + mx * (0.21 + i * 0.42), sz, 0.2);
  };
  stack(-19.0, 1.0); stack(19.0, -1.0);

  // ---------- أنواع غطا من فيديو المرجع ----------
  // كوخ حطب: ٨ جذوع ٢٫٥م مرصوصة هرم
  const LOGPILE = (x, z) => {
    for (const [dz, y0] of [[-0.6, 0], [-0.3, 0], [0, 0], [0.3, 0], [0.6, 0], [-0.45, 0.3], [0.15, 0.3], [-0.15, 0.6]]) piece(x, z + dz, 2.5, 0.3, 0.3, 'crate', 'wood', 0, y0);
  };
  // حاجز جيرسي خرسانة ٢م — قاعدة عريضة ووش ضيق (شبه منحرف)
  const JERSEY = (x, z, r) => {
    piece(x, z, 2.0, 0.35, 0.62, 'concrete', 'concrete', r, 0);
    piece(x, z, 2.0, 0.45, 0.34, 'concrete', 'concrete', r, 0.35);
  };
  // برجولة خشب: ٤ قوائم + عروق سقف مفتوحة + بوابة حديد غامق
  const PERGOLA = (x, z) => {
    for (const px of [-1.4, 1.4]) for (const pz of [-1.4, 1.4]) piece(x + px, z + pz, 0.22, 2.4, 0.22, 'crate', 'wood');
    for (let i = 0; i < 5; i++) piece(x, z - 1.4 + i * 0.7, 3.1, 0.16, 0.16, 'crate', 'wood', 0, 2.4);
    for (const pz of [-1.4, 1.4]) piece(x, z + pz, 3.1, 0.18, 0.18, 'crate', 'wood', 0, 2.56);
    piece(x, z + (z < 0 ? 1.2 : -1.2), 1.9, 2.0, 0.1, 'concrete', 'metal', 0, 0);   // بوابة حديد غامق (مقلوبة مع المرايا)
  };
  LOGPILE(-19.8, -9.5); LOGPILE(-19.8, 4.5);
  JERSEY(-16.5, 19.0, 0); JERSEY(-16.2, -12.5, 90);
  PERGOLA(-19.6, -18.0);
  for (const [x, z, fn] of [[-19.8, -9.5, LOGPILE], [-19.8, 4.5, LOGPILE]]) fn(-x, -z);
  JERSEY(16.5, -19.0, 0); JERSEY(16.2, 12.5, 90);
  PERGOLA(19.6, 18.0);
  // رصّ البلوك كان قافل مدخل المستودع القصير (z=∓12 جوّه فتحة ٦م) — اتزحزح بره الفتحة
  stack(-5.5, -12.0); stack(5.5, 12.0);

  // ---------- تكثيف المسارين الجانبيين (بين المستودع والسور): ٣ صفوف في كل مسار ----------
  // الصفوف: قريب المستودع (x≈-10.5) · النص (x≈-15.5) · قريب السور (x≈-20)
  // كل عنصر وله نظير بالدوران ١٨٠° — نفس تماثل الخريطة
  const LANE = [
    [-10.5, -26.5, 'stack'], [-10.5, -18.5, 'pair'], [-10.5, -10.0, 'bar90'], [-11.5, 3.0, 'crate'], [-10.5, 10.0, 'pair'], [-10.5, 18.0, 'bar0'],
    [-19.5, -24.0, 'cont'], [-15.5, -17.0, 'pair'], [-15.5, -6.0, 'barrels'], [-15.5, 6.0, 'bar0'], [-17.5, 17.0, 'pair'], [-20.5, 27.0, 'cont'],
    [-20.0, -28.0, 'pair'], [-20.0, -16.0, 'bar90'], [-20.0, -4.0, 'pair'], [-20.0, 8.0, 'stack'], [-20.0, 20.0, 'crate'], [-20.0, 12.0, 'barrels']
  ];
  const lanePut = (x, z, t) => {
    if (t === 'crate') piece(x, z, 1.2, 1.0, 1.2, 'crate', 'wood');
    else if (t === 'pair') { const n = j.cover.length; piece(x, z, 1.2, 1.0, 1.2, 'crate', 'wood'); piece(x + 1.2, z, 1.2, 1.0, 1.2, 'crate', 'sand'); if (j.cover.length < n + 2) piece(x, z + 1.2, 1.2, 1.0, 1.2, 'crate', 'sand'); }
    else if (t === 'stack') { const n = j.cover.length; piece(x, z, 1.2, 1.0, 1.2, 'crate', 'wood'); if (j.cover.length > n) piece(x, z, 1.2, 1.0, 1.2, 'crate', 'sand', 0, 1.0); }
    else if (t === 'barrels') { piece(x, z, 0.9, 1.0, 0.9, 'barrel', 'metal'); piece(x, z + 0.9, 0.9, 1.0, 0.9, 'barrel', 'metal'); }
    else if (t === 'bar0') W(x, z, 2.0, 1.0, 0.14, 'paint_blue', true, 0);
    else if (t === 'bar90') W(x, z, 2.0, 1.0, 0.14, 'paint_blue', true, 90);
    else if (t === 'cont') CONT('ar_lc' + j.walls.length, x, z, 'paint_blue', 90);
  };
  // بنحط المسار الغربي الأول ونسجّل اللي اتحط، وبعدين ننسخه مرايا ١٨٠° بالظبط.
  // (قبل كده كنا بنعيد نفس الحساب على المسار التاني، فأي احتياطي لما صندوق يتعارض
  // كان بيطلع في ناحية واحدة بس → تماثل مكسور في ١٦ مكان)
  const mirrorNew = (n0c, n0w) => {
    const endC = j.cover.length, endW = j.walls.length;   // لازم نثبّت النهاية قبل الدفع، وإلا اللوب مبيخلصش
    for (let i = n0c; i < endC; i++) { const o = j.cover[i]; if (!(o.position[1] > 0) && hits(-o.position[0], -o.position[2], o.size[0], o.size[2])) continue; j.cover.push({ id: 'ar_c' + j.cover.length, position: [-o.position[0], o.position[1], -o.position[2]], size: o.size.slice(), rotation_y: o.rotation_y || 0, type: o.type, material: o.material }); }
    for (let i = n0w; i < endW; i++) { const o = j.walls[i]; j.walls.push({ id: 'ar_w' + j.walls.length, position: [-o.position[0], o.position[1], -o.position[2]], size: o.size.slice(), rotation_y: o.rotation_y || 0, material: o.material, solid: o.solid }); }
  };
  for (const [x, z, t] of LANE) {
    const n0c = j.cover.length, n0w = j.walls.length;
    lanePut(x, z, t);
    mirrorNew(n0c, n0w);
  }

  // ---------- تفاصيل متوسطة: أسوار خشب · براميل · صناديق مرصوصة · عربيات مقلوبة · حجارة ----------
  // كلها صناديق بسيطة (١٢ tri) وفي النص الغربي ثم مرايا ١٨٠° — عشان الميزانية
  const DC = (x, z, w, h, d, type, mat, r, y0) => {
    // نفس حارس التغطية بتاع piece() — بس الصناديق المتراكبة فوق بعض (y0>0) بتعدّي
    if (!(y0 > 0) && hits(x, z, w, d)) return;
    C(x, z, w, h, d, type, r, y0); j.cover[j.cover.length - 1].material = mat;
  };
  const det = (fn) => { const c0 = j.cover.length, w0 = j.walls.length; fn(); mirrorNew(c0, w0); };
  // عناصر مطفية من الماب (meta.scatter_off) — ماب بيقول شيل إيه، والكود المشترك مايتغيرش
  const _OFF = new Set((j.meta && j.meta.scatter_off) || []);
  const FENCE = (x, z, len) => {                          // سور خشب: قوائم + عارضتين
    const n = Math.max(2, Math.round(len / 1.6) + 1);
    for (let i = 0; i < n; i++) DC(x, z - len / 2 + i * (len / (n - 1)), 0.14, 1.15, 0.14, 'crate', 'wood');
    for (const y of [0.45, 0.95]) DC(x + 0.13, z, 0.1, 0.1, len, 'crate', 'wood', 0, y);
  };
  const CAR = (x, z, r) => {                              // عربية مقلوبة: جسم + كابينة
    // الحارس بيقيس على المحاور، فالبيت الملفوف لازم يتحسب بصندوقه المحيط
    const rr = (r || 0) * Math.PI / 180, ca = Math.abs(Math.cos(rr)), sa = Math.abs(Math.sin(rr));
    const b1w = 4.2 * ca + 1.9 * sa, b1d = 4.2 * sa + 1.9 * ca;
    const b2w = 2.0 * ca + 1.7 * sa, b2d = 2.0 * sa + 1.7 * ca;
    if (hits(x, z, b1w, b1d) || hits(x - 0.6, z, b2w, b2d)) return;
    DC(x, z, 4.2, 1.35, 1.9, 'crate', 'metal', r, 0.35);
    DC(x - 0.6, z, 2.0, 0.95, 1.7, 'crate', 'metal', r, 1.7);
  };
  det(() => FENCE(-20.6, -20.5, 5.0));
  det(() => FENCE(12.5, 24.0, 5.0));
  det(() => { for (const [bx, bz] of [[-13.2, 8.0], [-14.1, 8.9], [-12.3, 9.0]]) DC(bx, bz, 0.9, 1.0, 0.9, 'barrel', 'metal'); });
  det(() => { for (const [bx, bz] of [[-11.0, -30.0], [-11.0, -28.8], [-12.2, -29.4]]) DC(bx, bz, 0.9, 1.0, 0.9, 'barrel', 'metal'); });
  det(() => { DC(-16.0, -2.5, 1.2, 1.0, 1.2, 'crate', 'wood'); DC(-16.0, -2.5, 1.2, 1.0, 1.2, 'crate', 'sand', 0, 1.0); DC(-14.8, -2.5, 1.2, 1.0, 1.2, 'crate', 'wood'); });
  if (!_OFF.has('rock')) det(() => { DC(-19.0, 12.5, 1.6, 0.9, 1.6, 'concrete', 'rock'); DC(-20.2, 13.4, 1.2, 0.7, 1.2, 'concrete', 'rock'); });
  det(() => { DC(-12.0, 26.0, 1.2, 1.0, 1.2, 'crate', 'wood'); DC(-12.0, 27.2, 1.2, 1.0, 1.2, 'crate', 'sand'); });
  // ---------- كثافة: بقع غطا صغيرة موزّعة على المساحات الفاضية (حارس التقاطع بيرفض أي تعارض) ----------
  const SC = [
    ['barrel', 0.9, 1.0], ['crate', 1.2, 1.0], ['pallet', 1.6, 0.22], ['tire', 1.0, 0.35], ['rock', 1.5, 0.8], ['crate', 1.0, 0.9]
  ];
  const SCX = [-21.0, -19.2, -17.4, -15.2, -13.2, -11.0];
  let sci = 0;
  for (const sx of SCX) {
    for (let z = -33; z <= 30; z += 2.6) {
      if (Math.abs(z) < 11.5 && Math.abs(sx) < 9.2) continue;        // جوّه المستودع
      if (Math.abs(z) > 30) continue;                                 // القواعد
      const t = SC[(sci++) % SC.length];
      if (t[0] === 'rock' && _OFF.has('rock')) continue;   // صخور الكومباوند من الماب
      const jx = ((sci * 37) % 9) / 10 - 0.4, jz = ((sci * 53) % 9) / 10 - 0.4;
      const mat = t[0] === 'barrel' || t[0] === 'tire' ? 'metal' : t[0] === 'rock' ? 'rock' : 'wood';
      const ty = t[0] === 'pallet' ? 'crate' : t[0] === 'rock' ? 'concrete' : t[0] === 'tire' ? 'crate' : t[0];
      det(() => piece(sx + jx, z + jz, t[1], t[2], t[1], ty, mat));
    }
  }
  // عربيتين مقلوبين في النص — قبل الرصّ عشان الرصّ يوسّع لهم
  const carDet = (x, z, r) => { const n0 = j.cover.length, w0 = j.walls.length; CAR(x, z, r); if (j.cover.length > n0) { mirrorNew(n0, w0); return true; } return false; };
  carDet(-4.0, 20.0, 15) || carDet(-5.6, 17.2, 0);
  carDet(6.8, 18.4, 0) || carDet(7.2, 24.2, 20) || carDet(5.4, 15.2, 30);
  // شريط النص بين القواعد والمستودع — كان فاضي في اللقطة العلوية
  let ci = 0;
  for (const sx of [-7.4, -5.0, -2.6, 2.6, 5.0, 7.4]) {
    for (let z = 12.5; z <= 29.5; z += 2.9) {
      ci++;
      if (ci % 5 === 0) continue;                                    // سطر فاضي كل ٥ — ممر مش مسدود
      if (Math.abs(sx) < 4.4 && Math.abs(z) > 19) continue;           // ممر السبانات يفضل فاضي (كان بيقفل على ٦٫٦٧م)
      const t = SC[(ci * 5) % SC.length];
      const mat = t[0] === 'barrel' || t[0] === 'tire' ? 'metal' : t[0] === 'rock' ? 'rock' : 'wood';
      const ty = t[0] === 'pallet' ? 'crate' : t[0] === 'rock' ? 'concrete' : t[0] === 'tire' ? 'crate' : t[0];
      const jx = ((ci * 29) % 7) / 10 - 0.3, jz = ((ci * 41) % 7) / 10 - 0.3;
      det(() => piece(sx + jx, z + jz, t[1], t[2], t[1], ty, mat));
    }
  }
  det(() => FENCE(1.5, 26.0, 4.2));
  // عربية مقلوبة تانية في النص + رصّ صناديق فوق بعض (تنويع في الارتفاع)
  for (const [sx, sz] of [[-5.0, 19.6], [5.0, 24.0], [-7.4, 14.2], [2.6, 13.6]]) {
    det(() => { piece(sx, sz, 1.2, 1.0, 1.2, 'crate', 'wood'); piece(sx, sz, 1.2, 1.0, 1.2, 'crate', 'sand', 0, 1.0); });
  }
  // فتحات تهوية على حيطة المستودع الطويلة (تفاصيل على الوش المسطّح)
  det(() => { for (const wz of [-7, -3, 3, 7]) W(-8.24, wz, 0.06, 0.9, 1.6, 'metal', false, 0, 4.4); });
  // شبابيك وأبواب على حيطة القاعدة (تفاصيل على الوش المسطّح)
  det(() => { for (const wx of [-6.5, -2.5, 2.5, 6.5]) W(wx, -(HD - 0.39), 1.8, 1.2, 0.06, 'metal', false, 0, 2.2); });
  det(() => { W(-9.73, -35.0, 0.06, 2.3, 2.6, 'metal', false, 0, 0.1); });

  // ---------- بره السور: تلال بس ----------
  // النخل الكرتوني (نجمة خضرا مسطّحة) اتشال بالكامل — نخل وحش أسوأ من مفيش نخل
  j.trees = [];
  // كانت ١٤ بلاطة معلّقة على ٣م في الهوا بحجم ٢٤×٧-١٠×١٦ — دي اللي كانت بتبان
  // «ألواح سقف طايرة من غير مبنى تحتها». اتثبتت على الأرض وبقت حجارة منخفضة.
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2 + 0.2;
    SLAB(Math.cos(a) * (HW + 16), 0, Math.sin(a) * (HD + 14), 26, 3 + (i % 3), 18, 'rock', false, (i * 23) % 40);
  }

  // ---------- السبانات: ٤ جوه كل قاعدة، ووشّهم للنص ----------
  const sp = (x, z, yr) => ({ position: [+x.toFixed(2), 0, +z.toFixed(2)], rotation_y: +yr.toFixed(1) });
  // السبانات على خط واحد قُدّام منضدة السلاح بـ١٫٦م — كانت بتقع جوّه المنضدة (٠٫٩م)
  const mkTeam = (ze) => [-3.6, -1.2, 1.2, 3.6].map(x => sp(x, ze * (HD - 4.8), ze < 0 ? 180 : 0));
  j.spawns = { team_a: mkTeam(-1), team_b: mkTeam(1), solo_drop_zones: [] };
  for (const team of Object.values(j.spawns)) for (const o of (team || [])) {
    const yr = o.rotation_y * Math.PI / 180;
    o.sight = [+(-Math.sin(yr)).toFixed(3), +(-Math.cos(yr)).toFixed(3)];
  }
  j.loot_points = [
    { position: [0, 0.9, -(HD - 1.1)], tier: 'common', kind: 'crate', material: 'wood' },
    { position: [0, 0.9, (HD - 1.1)], tier: 'common', kind: 'crate', material: 'wood' },
    { position: [0, 1.0, 0], tier: 'rare', kind: 'crate', material: 'wood' },
    { position: [-13.5, 2.59, -13.0], tier: 'rare', kind: 'armor', material: 'metal' },
    { position: [13.5, 2.59, 13.0], tier: 'rare', kind: 'armor', material: 'metal' },
    { position: [-11.5, 3.6, -21.5], tier: 'common', kind: 'crate', material: 'wood' },
    { position: [11.5, 3.6, 21.5], tier: 'common', kind: 'crate', material: 'wood' },
    { position: [3.5, 3.6, 24.5], tier: 'rare', kind: 'crate', material: 'wood' }
  ];
  if (typeof window !== 'undefined') {
    window.__CATWALK = { floors: j.catwalk.filter(o => o.floor).map(o => ({ x: o.position[0], z: o.position[2], w: o.size[0], d: o.size[2], r: o.rotation_y || 0, y: o.position[1] })) };
  }
  // ---------- تنظيف: أي غطا داخل حيطان (تداخل > ٠٫٣م في المحورين) بيتشال ----------
  {
    const solidW = j.walls.filter(o => o.solid !== false);
    const keep = [];
    for (const c of j.cover) {
      let bad = false;
      for (const o of solidW) {
        const rr = (o.rotation_y || 0) * Math.PI / 180, c2 = Math.cos(rr), s2 = Math.sin(rr);
        const dx = c.position[0] - o.position[0], dz = c.position[2] - o.position[2];
        const lx = Math.abs(dx * c2 - dz * s2), lz = Math.abs(dx * s2 + dz * c2);
        const ox = (o.size[0] / 2 + c.size[0] / 2) - lx, oz = (o.size[2] / 2 + c.size[2] / 2) - lz;
        if (ox > 0.25 && oz > 0.25) { bad = true; break; }
      }
      if (!bad) keep.push(c);
    }
    j.__coverPruned = j.cover.length - keep.length;
    j.cover = keep;
    j.cover.forEach((c, i) => { c.id = 'ar_c' + i; });
  }
  // ---------- ممر السبان: ٨٫٨م قُدّام كل سبان لازم يفضل فاضي ----------
  // (الغطا اللي كان بيقفل الممر على ٦٫٦٧م بيتشال — ٨٫٦٧م زي الأصل)
  {
    const runs = [];
    for (const [team, ze] of [['team_a', -1], ['team_b', 1]]) {
      for (const sp2 of (j.spawns[team] || [])) runs.push([sp2.position[0], sp2.position[2], ze < 0 ? 1 : -1]);
    }
    const keep = [];
    for (const c of j.cover) {
      let bad = false;
      for (const [sx, sz, dir] of runs) {
        const ahead = (c.position[2] - sz) * dir;
        if (ahead > -0.6 && ahead < 8.8 && Math.abs(c.position[0] - sx) < 0.4 + c.size[0] / 2) { bad = true; break; }
      }
      if (!bad) keep.push(c);
    }
    j.__spawnLanePruned = j.cover.length - keep.length;
    j.cover = keep;
    j.cover.forEach((c, i) => { c.id = 'ar_c' + i; });
  }
  j.__clusters = [{ x: 0, z: 0, n: 1 }];
  return j;
}

// مرجع مؤكد (فيديو G_hJHmpIh9k): عمارة دورين طوب أحمر/برتقالي بشبابيك عليها قضبان حديد،
// دمى تدريب واقفة على مربعات صفراء، وسلّم حديد أزرق.
// ملاحظات مؤجلة (اتقاست ٢١:٢١ — لسه متصلحتش، والساحة الافتراضية مش دي):
// 1) الأرض بتطلع رمل مش خرسانة — إما buildMapGeometry بيستخدم طبقة تانية أو طبقة الرمل الخلفية بتبطن فوقها.
// 2) الكونتينر (٢٫٥٥م) بياخد shell بيت من interiors رغم إنه تحت حد ٢٫٦م.
// 3) الترابيزات/الأهداف/لوحة الخرايط مش باينة في كادر عين اللاعب.
// 4) سبان (21,38) مش بيتحرك: walk = 0م، stuck 180.
export function buildTrainingYard(j, s) {
  const HW = 35, HD = 45;                       // ٧٠ × ٩٠ م
  j.__mapVariant = 1; j.__mapScale = s;
  j.walls = []; j.cover = []; j.trees = []; j.catwalk = []; j.buildings = [];
  j.bounds = { size_m: [HW * 2, HD * 2], min: [-HW, -HD], max: [HW, HD], hard_wall: true, ceiling_m: 40 };
  const wall = (x, z, w, h, d, mat, solid, y0) => j.walls.push({ id: 'ty_w' + j.walls.length, position: [+x.toFixed(2), +(y0 || 0).toFixed(2), +z.toFixed(2)], size: [w, h, d], rotation_y: 0, material: mat, solid: solid !== false });
  const cov = (x, z, w, h, d, type, mat) => j.cover.push({ id: 'ty_c' + j.cover.length, position: [+x.toFixed(2), 0, +z.toFixed(2)], size: [w, h, d], rotation_y: 0, type: type || 'crate', material: mat });

  // ---------- الأرض: خرسانة فاتحة + رمل بره ----------
  j.ground = [
    { id: 'ground_main', position: [0, 0, 0], size: [HW * 2, 0.4, HD * 2], rotation_y: 0, type: 'ground', material: 'concrete' },
    { id: 'ty_sand', position: [0, -0.04, 0], size: [260, 0.2, 280], rotation_y: 0, type: 'ground', material: 'sand' }
  ];

  // ---------- السور: شبك ٣م على أعمدة + مدخلين ٦م على الجانبين القصيرين ----------
  const FH = 3.0, FT = 0.12, GW = 6;
  const side = (x, z, w, d) => wall(x, z, w, FH, d, 'metal', true);
  for (const sz of [-1, 1]) {                                  // الجانبان القصيران (شمال/جنوب)
    const wSide = (HW - GW / 2);
    side(-(GW / 2 + wSide / 2), sz * HD, wSide, FT);
    side((GW / 2 + wSide / 2), sz * HD, wSide, FT);
  }
  for (const sx of [-1, 1]) side(sx * HW, 0, FT, HD * 2);       // الجانبان الطويلان
  for (let x = -HW; x <= HW; x += 5) {                          // أعمدة الشبك (بصرية)
    for (const sz of [-1, 1]) j.walls.push({ id: 'ty_post' + j.walls.length, position: [x, 0, sz * HD], size: [0.18, FH, 0.18], rotation_y: 0, material: 'metal', solid: false });
  }

  // ---------- مبنى برتقالي دورين ١٢×٩ على الجنب الشرقي ----------
  j.buildings.push({ id: 'ty_orange', position: [HW - 7.5, 0, 0], size: [12, 6.8, 9], rotation_y: 90, floors: 2, material: 'brick', roof: true, __cluster: 0 });

  // ---------- ٣ كونتينرات زرقا + رمادي ٦×٢٫٤×٢٫٥٥ على الجنب الغربي ----------
  const cont = (x, z, mat, id) => {
    j.buildings.push({ id: id, position: [x, 0, z], size: [6, 2.55, 2.4], rotation_y: 90, floors: 1, material: mat, roof: false, __cluster: 0 });
    // سطح الكونتينر يمشي عليه
    j.catwalk.push({ position: [x, 2.55, z], size: [2.4, 0.12, 6], material: 'metal', solid: false, floor: true });
  };
  cont(-HW + 4, -14, 'metal', 'ty_cont_b1');
  cont(-HW + 4, -6.5, 'metal', 'ty_cont_b2');
  cont(-HW + 4, 1, 'metal', 'ty_cont_b3');
  cont(-HW + 4, 10, 'concrete', 'ty_cont_g1');
  // سلمين حديد للكونتينرات (درجة ٠٫٤٢م — تحت STEP_UP 0.45)
  const stairs = (x, z, dir) => {
    for (let i = 0; i < 6; i++) {
      const y = (i + 1) * 0.42, zz = z + dir * i * 0.5;
      j.catwalk.push({ position: [x, y, zz], size: [1.2, 0.12, 0.5], material: 'metal', solid: false, floor: true });
    }
  };
  stairs(-HW + 7.4, -17.2, 1);
  stairs(-HW + 7.4, 7.0, 1);

  // ---------- ٦ ترابيزات أسلحة ٢٫٤×١٫٢×٠٫٩ في وسط الساحة ----------
  for (let i = 0; i < 6; i++) {
    const x = -12.5 + i * 5, z = -12;
    cov(x, z, 2.4, 0.9, 1.2, 'table', 'wood');
    j.loot_points = j.loot_points || [];
    j.loot_points.push({ position: [+x.toFixed(2), 1.0, +z.toFixed(2)], tier: i % 2 ? 'rare' : 'common', kind: 'ground' });
  }

  // ---------- ميدان الرماية: خط عند z=-38، أهداف على ٣٠م و٦٢م + حواجز خرسانية ----------
  const LINE = -38;
  for (let i = 0; i < 7; i++) cov(-18 + i * 6, LINE, 3, 1.2, 0.4, 'concrete', 'concrete');   // حواجز ٣×١٫٢
  const target = (x, z, w, h) => {
    wall(x, z, 0.1, h, 0.1, 'metal', false);                                    // العمود
    cov(x, z, w, h, 0.12, 'target', 'metal');                                   // اللوحة
  };
  for (let i = 0; i < 5; i++) target(-10 + i * 5, LINE + 30, 0.9, 1.4);          // ٣٠م
  for (let i = 0; i < 5; i++) target(-10 + i * 5, LINE + 62, 0.9, 1.4);          // ٦٢م

  // ---------- لوحة الخرايط ٣×٢ في النص ----------
  wall(0, 4, 3, 2, 0.15, 'wood', true);
  wall(-1.4, 4, 0.12, 1.0, 0.12, 'wood', false);
  wall(1.4, 4, 0.12, 1.0, 0.12, 'wood', false);

  // ---------- بره السور: نخيل/شجر جاف وتلال رملية ----------
  j.trees = (j.trees || []).slice(0, 10).map((t, i) => {
    const a = (i / 10) * Math.PI * 2 + 0.3;
    t.position = [+(Math.cos(a) * (HW + 12)).toFixed(2), 0, +(Math.sin(a) * (HD + 10)).toFixed(2)];
    return t;
  });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.7;
    wall(Math.cos(a) * (HW + 22), Math.sin(a) * (HD + 18), 16, 3 + (i % 3), 12, 'rock', false);
  }

  // ---------- السبانات: ٨ على الأرضية الخرسانة، على الطرفين، بتبص على الساحة ----------
  const sp = (x, z) => ({ position: [x, 0, z], rotation_y: +(Math.atan2(x, z) * 180 / Math.PI).toFixed(1) });
  j.spawns = {
    team_a: [-21, -7, 7, 21].map(x => sp(x, 38)),
    team_b: [-21, -7, 7, 21].map(x => sp(x, -30)),
    solo_drop_zones: []
  };
  for (const team of Object.values(j.spawns)) for (const o of (team || [])) {
    const p = o.position, yr = o.rotation_y * Math.PI / 180;
    o.sight = [+(-Math.sin(yr)).toFixed(3), +(-Math.cos(yr)).toFixed(3)];
  }
  j.loot_points = (j.loot_points || []).concat([-20, -10, 10, 20].map(x => ({ position: [x, 0, 10], tier: 'common', kind: 'crate', material: 'wood' })));
  j.__clusters = [{ x: 0, z: 0, n: 1 }];
  return j;
}

export function scaleTiny(j, s, variant) {
  const V = +(variant || (typeof window !== 'undefined' && window.__MAP_VARIANT) || 1);
  if (V === VARIANT_TRAINING) return buildTrainingYard(j, s);   // ساحة تدريب مفتوحة — مش الافتراضية
  if (V === VARIANT_ARENA) return buildArena55(j, s);           // «الساحة» على مرجع Arena/Warehouse
  j.__mapVariant = V;
  j.__mapScale = s;
  const half = 450 * s;
  const mul = (v) => { if (!v || typeof v[0] !== 'number') return; v[0] = +(v[0] * s).toFixed(3); if (typeof v[2] === 'number') v[2] = +(v[2] * s).toFixed(3); };
  // ===== مستودع: مبنى رئيسي ٢٠×١٤ في النص + ٣ أصغر على ١٠–١٢م فراغ =====
  // المقاسات والمواضع: المستودع الرئيسي + ٣ ملاحق
  // نسختين من نفس العدّة: (١) مستودع كبير في النص وملاحق قريبة، (٢) مستودع أصغر
  // والملاحق متباعدة وساحة مفتوحة في النص
  const plan1 = [
    { x: 0, z: -12, w: 14, h: 7.0, d: 9, r: 0 },        // بيت كبير شمال — دورين (كبير مش عملاق)
    { x: 0, z: 12, w: 14, h: 7.0, d: 9, r: 180 },       // بيت كبير جنوب — دورين، بيبص للاول
  ];
  const plan2 = [
    { x: -8, z: -7, w: 14, h: 6.4, d: 10, r: 0 },
    { x: 13, z: 12, w: 8, h: 4.2, d: 6.5, r: 25 },
    { x: -17, z: 13, w: 7, h: 4.0, d: 6, r: -20 },
    { x: 14, z: -15, w: 6, h: 3.8, d: 5.5, r: 40 },
  ];
  const plan = V === 2 ? plan2 : plan1;
  // بيوت الساحة بتتبني هنا من الصفر — مش مستعارة من ملف الخريطة المصدر.
  // السبب المقيس: مع `map_arena_saqr` كان أول مبنيين فيه واحد دورين وواحد دور واحد،
  // والسلم الرئيسي كان بيوقف اللاعب (٤٨ خطوة من غير صعود). دلوقتي أي معرّف خريطة
  // بيدي نفس البيتين بنفس الأدوار والمقاس.
  j.buildings = plan.map((q, i) => ({
    id: 'arena_h' + i,
    position: [+q.x.toFixed(2), 0, +q.z.toFixed(2)],
    size: [q.w, q.h, q.d],
    rotation_y: q.r,
    floors: 2,
    material: i === 0 ? 'stone' : 'concrete',
    roof: true,
    __cluster: 0
  }));
  // ===== سقالة (catwalk) جوّه المستودع: سطح مشي ٣٫٢م + درج ٨ درجات + درابزين =====
  {
    const CY = plan[0].h >= 5.2 ? 3.3 : 2.6, W = plan[0].w, D = plan[0].d;
    const OX = plan[0].x, OZ = plan[0].z;   // السقالة تتحرك مع مبنى المستودع (النسخة ٢ مش في النص)
    j.catwalk = [];
    const deckZ0 = -D / 2 + 0.6, deckZ1 = deckZ0 + Math.min(3.0, D - 2.4);   // شريط على الحيطة الشمالية
    const cz = (deckZ0 + deckZ1) / 2;
    const DW = deckZ1 - deckZ0;
    j.catwalk.push({ position: [OX, CY, OZ + cz], size: [W - 1.4, 0.22, DW], material: 'wood', solid: false });
    // الدرج: ٨ درجات صاعدة على الحيطة الغربية
    for (let i = 0; i < 8; i++) {
      const y = (i + 1) * 0.4, z = 2.2 - i * 0.92;
      j.catwalk.push({ position: [OX - W / 2 + 1.2, y, OZ + z], size: [1.4, 0.16, 0.92], material: 'wood', solid: false, floor: true });
    }
    // درابزين (بصري بس — مش صلب عشان مايبقاش حيطة غير مرئية على الأرض)
    j.catwalk.push({ position: [OX, CY + 1.05, OZ + deckZ1 - 0.06], size: [W - 1.4, 0.1, 0.12], material: 'wood', solid: false });
    for (let i = 0; i <= 8; i++) {
      const x = -(W - 1.4) / 2 + i * (W - 1.4) / 8;
      j.catwalk.push({ position: [OX + x, CY + 0.55, OZ + deckZ1 - 0.06], size: [0.1, 1.0, 0.1], material: 'wood', solid: false });
    }
    // أرضيات المشي: السطح + الدرجات
    const floors = [{ x: OX, z: OZ + cz, w: W - 1.4, d: DW, r: 0, y: CY }];
    for (let i = 0; i < 8; i++) floors.push({ x: OX - W / 2 + 1.2, z: OZ + 2.2 - i * 0.92, w: 1.4, d: 0.92, r: 0, y: (i + 1) * 0.4 });
    if (typeof window !== 'undefined') window.__CATWALK = { floors };
  }
  // ===== حواجز وسواتر في الساحة بين البيتين =====
  // (بنجمعهم في مصفوفة ونحطهم في j.walls **بعد** arenaRing — لأنه بيمسح j.walls)
  const arenaBars = [];
  if (V !== 2) {
    const bars = [
      [-8.0, -3.5, 6.0, 1.7, 0.5], [8.0, -3.5, 6.0, 1.7, 0.5],
      [-4.0, 4.5, 0.5, 1.9, 5.0], [4.0, -6.0, 0.5, 1.9, 4.5],
      [0, 1.0, 5.0, 1.2, 0.5], [-11, 7.5, 4.0, 2.1, 0.5],
      [11, 7.5, 4.0, 2.1, 0.5], [-13, -1.0, 0.5, 1.5, 4.0], [13, -1.0, 0.5, 1.5, 4.0],
      [-6.5, 8.5, 0.5, 1.8, 4.5], [6.5, 8.5, 0.5, 1.8, 4.5], [0, -6.5, 4.5, 1.6, 0.5],
      [-16.5, 4.0, 0.5, 2.0, 5.0], [16.5, 4.0, 0.5, 2.0, 5.0], [-3.0, -1.5, 2.5, 1.1, 0.5],
    ];
    const bar = (bx, bz, bw, bh, bd) => { const o = { id: 'arena_bar' + arenaBars.length, position: [bx, 0, bz], size: [bw, bh, bd], rotation_y: 0, material: 'mud_brick', solid: true }; arenaBars.push(o); j.walls.push(o); };
    for (const [bx, bz, bw, bh, bd] of bars) bar(bx, bz, bw, bh, bd);
    j.cover = j.cover || [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 + 0.4, rr = 5.5 + (i % 4) * 3.0;
      j.cover.push({ id: 'arena_c' + j.cover.length, position: [+(Math.cos(a) * rr).toFixed(2), 0, +(Math.sin(a) * rr).toFixed(2)], size: [1.3, 1.2, 1.3], rotation_y: (i * 37) % 180, type: i % 3 === 0 ? 'barrel' : 'crate' });
    }
  }
  // كل حاجة تانية: شوية حوالين البيوت بس
  j.trees = (j.trees || []).slice(0, 8).map((t, i) => {
    const a = (i / 8) * Math.PI * 2 + (i * 0.77) % 0.9;
    const rr = half * (0.72 + ((i * 37) % 100) / 100 * 0.24);
    t.position = [+(Math.cos(a) * rr).toFixed(2), 0, +(Math.sin(a) * rr).toFixed(2)];
    return t;
  });
  j.walls = (j.walls || []).slice(0, 6).map((w, i) => { const a = (i / 6) * Math.PI * 2 + 0.5; const rr = half * 0.8; w.position = [+(Math.cos(a) * rr).toFixed(2), 0, +(Math.sin(a) * rr).toFixed(2)]; if (w.size) { const al = w.size[0] >= w.size[2] ? 0 : 2; w.size[al] = +(Math.min(w.size[al], 8) * s * 6).toFixed(2); } return w; });
  // الغطا بيتولد هنا كمان — مش مستعار من ملف الخريطة المصدر (كان بيلقط «كشك سوق» ٥×٤م
  // من خريطة تانية ويحطه جوّه البيت على الدرج). مقاسات ثابتة، ومش جوّه بيت ولا بره الساحة.
  {
    const inHouse = (x, z) => plan.some(q => Math.abs(x - q.x) < q.w / 2 + 1.0 && Math.abs(z - q.z) < q.d / 2 + 1.0);
    j.cover = [];
    const cov = (x, z, type, r) => {
      if (inHouse(x, z) || Math.hypot(x, z) > half - 3.5) return;
      const w2 = type === 'barrel' ? 0.9 : 1.3;
      j.cover.push({ id: 'arena_c' + j.cover.length, position: [+x.toFixed(2), 0, +z.toFixed(2)], size: [w2, type === 'barrel' ? 1.1 : 1.2, w2], rotation_y: r || 0, type });
    };
    for (let i = 0; i < 16; i++) {                       // حلقة حوالين النص
      const a = (i / 16) * Math.PI * 2 + 0.4, rr = 5.5 + (i % 4) * 3.0;
      cov(Math.cos(a) * rr, Math.sin(a) * rr, i % 3 === 0 ? 'barrel' : 'crate', (i * 37) % 180);
    }
    for (let i = 0; i < 10; i++) {                       // سواتر على الممرات
      const a = (i / 10) * Math.PI * 2 + 0.15, rr = half * 0.62;
      cov(Math.cos(a) * rr, Math.sin(a) * rr, i % 2 ? 'crate' : 'barrel', (i * 53) % 180);
    }
  }
  j.loot_points = (j.loot_points || []).slice(0, 24).map((lp, i) => { const pv = lp && lp.position ? lp.position : lp; const a = (i / 24) * Math.PI * 2; const rr = half * (0.18 + (i % 5) * 0.13); if (pv) { pv[0] = +(Math.cos(a) * rr).toFixed(2); pv[2] = +(Math.sin(a) * rr).toFixed(2); } return lp; });
  j.vehicle_spawns = (j.vehicle_spawns || []).slice(0, 2).map((v, i) => { const pv = v.position || v; const a = i ? Math.PI : 0; if (pv) { pv[0] = +(Math.cos(a) * half * 0.45).toFixed(2); pv[2] = +(Math.sin(a) * half * 0.45).toFixed(2); } return v; });
  for (const g of (j.ground || [])) { mul(g.position); if (g.size && g.id !== 'ground_main') { g.size[0] = +(g.size[0] * s).toFixed(2); g.size[2] = +(g.size[2] * s).toFixed(2); } }
  for (const team of Object.values(j.spawns || {})) for (const sp of (team || [])) mul(sp.position || sp);
  arenaRing(j, half);            // الحيطة والأرضية قبل السبان عشان السبانات ما تطلعش جوّه حيطة
  for (const w of arenaBars) j.walls.push(w);   // الحواجز ترجع بعد ما arenaRing صفّر j.walls
  placeSpawnsNearBuildings(j);   // الساحة: ٩–١١م من وش مبنى
  // اتجاه السبانات: يبصّوا على نص الساحة. قبل كده كانوا بيبصّوا على حيطة المحيط
  // (سبان على ٢.٢م من حيطة) — أول منظر للاعب. forward = (-sin yaw, -cos yaw) زي player.js.
  for (const team of Object.values(j.spawns || {})) for (const sp of (team || [])) {
    const p = sp && sp.position ? sp.position : (Array.isArray(sp) ? sp : null);
    if (!p || Array.isArray(sp)) continue;
    sp.rotation_y = +(Math.atan2(p[0], p[2]) * 180 / Math.PI).toFixed(1);
  }
  // TODO: spawn clearance must re-run after decoration
  // السبان التاني كان جوّه علبة حيطة concrete ٣٫٢م (ديكور بيتبني بعد world.js، فمش ظاهر هنا)
  // — اتنقل يدوي لنقطة نضرة ٩٫٥م من وش البيت. يتراجع لما الساحة تتبني من جديد.
  {
    const a1 = (j.spawns && j.spawns.team_a) || [];
    const sp = a1[1];
    if (sp && sp.position) {
      sp.position[0] = -18.5; sp.position[2] = -4.5;
      sp.rotation_y = +(Math.atan2(-18.5, -4.5) * 180 / Math.PI).toFixed(1);
    }
  }
  dressBuildings(j);
  // ===== النسخة ٢: ساحة مفتوحة في النص، الملاحق متباعدة، غطا ونقاط بداية مختلفة =====
  if (V === 2) {
    j.cover = (j.cover || []).slice(0, 18).map((o, i) => {
      let x, z;
      if (i < 4) {                                  // جوه المستودع ١٤×١٠ — النص الشرقي (الدرج على الحيطة الغربية)
        x = plan[0].x + (i % 2 ? 4.2 : 1.6); z = plan[0].z + (i < 2 ? 2.4 : -2.4);
      } else if (i < 11) {                          // حوالين الساحة المفتوحة
        const a = ((i - 4) / 7) * Math.PI * 2 + 0.9, rr = 8.5 + (i % 3) * 2.2;
        x = Math.cos(a) * rr; z = Math.sin(a) * rr;
      } else {                                      // أطراف
        const a = ((i - 11) / 7) * Math.PI * 2 + 2.2;
        x = Math.cos(a) * 24; z = Math.sin(a) * 24;
      }
      o.position = [+x.toFixed(2), 0, +z.toFixed(2)];
      o.rotation_y = (i * 53 + 20) % 360;
      return o;
    });
    // نقاط البداية: فريق غرب وفريق شرق على الأطراف — مش خط واحد زي النسخة ١
    for (const [team, sx] of [['team_a', -half * 0.8], ['team_b', half * 0.8]]) {
      const arr = (j.spawns && j.spawns[team]) || [];
      arr.forEach((sp, i) => {
        const pv = sp.position || sp;
        const zz = -11 + i * (22 / Math.max(1, arr.length - 1));
        pv[0] = +sx.toFixed(2); pv[2] = +zz.toFixed(2);
        if (sp.rotation_y != null) sp.rotation_y = sx < 0 ? 90 : -90;
      });
    }
    j.loot_points = (j.loot_points || []).slice(0, 22).map((lp, i) => {
      const pv = lp && lp.position ? lp.position : lp;
      const a = (i / 22) * Math.PI * 2 + 0.35, rr = 6 + (i % 6) * 3.4;
      if (pv) { pv[0] = +(Math.cos(a) * rr).toFixed(2); pv[2] = +(Math.sin(a) * rr).toFixed(2); }
      return lp;
    });
    j.vehicle_spawns = (j.vehicle_spawns || []).slice(0, 2).map((v, i) => {
      const pv = v.position || v;
      if (pv) { pv[0] = i ? 22 : -22; pv[2] = i ? -6 : 8; }
      return v;
    });
  }
  if (j.bounds) {
    j.bounds.min = [-+half.toFixed(2), -+half.toFixed(2)];
    j.bounds.max = [+half.toFixed(2), +half.toFixed(2)];
    if (Array.isArray(j.bounds.size_m)) { j.bounds.size_m[0] = +(900 * s).toFixed(2); j.bounds.size_m[1] = +(900 * s).toFixed(2); }
  }
  j.__townR = townRadius(j);
  j.__clusters = [{ x: 0, z: 0, n: plan.length }];
  if (typeof window !== 'undefined') window.__SCALED_MAP = j;
  return j;
}


// ===========================================================================
// خريطة «وادي» (variant=3): ٢٠٠×٢٠٠ — وادي بين سلسلتين صخريتين، ممر مائي في النص،
// ٣ مناطق (قرية شمال / مزرعة وسط-شرق / مخيم جنوب)، ونفس نظام الإحداثيات والمفاتيح.
// الإحداثيات مكتوبة في «فضاء ٢٠٠م» وبعدين تتضرب في M، فلو المقاس اتغير الأرقام تتحرك معاه.
// ===========================================================================
export function buildValleyMap(j, s) {
  s = Math.max(s, 200 / 900);                    // الوادي ٢٠٠م على الأقل، مهما كان إعداد الماتش
  const half = +(450 * s).toFixed(2);
  const M = half / 100;
  const X = (v) => +(v * M).toFixed(2);
  const SZ = (v) => +Math.max(0.2, v * M).toFixed(2);
  const pool = (j.buildings || []).filter((b) => b.size[1] >= 2.6 && b.size[1] <= 9 &&
    b.size[0] >= 6 && b.size[0] <= 26 && b.size[2] >= 6 && b.size[2] <= 26);
  let bi = 0;
  const blds = [];
  const house = (x, z, w, h, d, r) => {
    const b = pool[bi++] || (j.buildings || [])[bi] || { id: 'vb_' + bi, size: [w, h, d], position: [0, 0, 0] };
    b.position = [X(x), 0, X(z)];
    b.size = [SZ(w), SZ(h), SZ(d)];
    b.rotation_y = r || 0;
    b.__cluster = 0;
    blds.push(b);
    return b;
  };
  j.walls = []; j.cover = []; j.trees = []; j.catwalk = [];
  const floors = [];
  const wall = (x, z, w, h, d, mat, r, solid) => {
    const o = { id: 'vw_' + j.walls.length, position: [X(x), 0, X(z)], size: [SZ(w), SZ(h), SZ(d)], rotation_y: r || 0, material: mat || 'mud_brick' };
    if (solid === false) o.solid = false;
    j.walls.push(o);
    return o;
  };
  const cover = (x, z, w, h, d, type, r) => j.cover.push({ id: 'vc_' + j.cover.length, position: [X(x), 0, X(z)], size: [SZ(w), SZ(h), SZ(d)], rotation_y: r || 0, type: type || 'crate' });
  const palm = (x, z) => j.trees.push({ id: 'vt_' + j.trees.length, type: 'palm', position: [X(x), 0, X(z)], height_m: 7.5, canopy_m: 4.2, trunk_m: 0.6 });
  const dryTree = (x, z) => j.trees.push({ id: 'vt_' + j.trees.length, type: 'dry', position: [X(x), 0, X(z)], height_m: 4.5, canopy_m: 3, trunk_m: 0.4 });
  // كتلة صخر غير منتظمة = ٣ صناديق متداخلة بأحجام ودوران مختلف (بدل صندوق كرتون)
  const rockCluster = (x, z, w, h, d, r) => {
    const hh = ((Math.abs(x) * 13 + Math.abs(z) * 7) % 100);
    for (let k = 0; k < 3; k++) {
      const f = 0.5 + ((hh + k * 37) % 48) / 100;
      const dx = (((hh + k * 53) % 9) - 4) * 0.09 * w;
      const dz = (((hh + k * 29) % 9) - 4) * 0.09 * d;
      wall(x + dx, z + dz, w * f, h * (0.55 + ((hh + k * 17) % 45) / 100), d * f, 'rock', (r + k * 37 + hh) % 180);
    }
  };

  const deck = (x, z, w, d, y, mat) => { j.catwalk.push({ position: [X(x), SZ(y) - SZ(0.14), X(z)], size: [SZ(w), SZ(0.28), SZ(d)], material: mat || 'wood', solid: false }); floors.push({ x: X(x), z: X(z), w: SZ(w), d: SZ(d), r: 0, y: SZ(y) }); };
  const stair = (x, z, steps, rise, run, dir) => {
    for (let i = 0; i < steps; i++) {
      const y = SZ(rise) * (i + 1);
      const zz = X(z) + dir * SZ(run) * i;
      j.catwalk.push({ position: [X(x), y - SZ(rise) * 0.5, zz], size: [SZ(1.4), SZ(rise), SZ(run)], material: 'wood', solid: false, floor: true });
      floors.push({ x: X(x), z: zz, w: SZ(1.4), d: SZ(run), r: 0, y: SZ(rise) * (i + 1) });
    }
  };

  /* ٨٩٩: البلاطة المرتفعة (deck) كانت عايمة في الهوا — برج مراقبة بلا كتلة تحته.
     أربع دعامات لحد قاع البلاطة (y − 0.28 سماكة البلاطة)، مش solid عشان اللاعب يمشي تحتها. */
  const deckLegs = (x, z, w, d, y, mat) => {
    const h = y - 0.28;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      wall(x + sx * (w / 2 - 0.4), z + sz * (d / 2 - 0.4), 0.35, h, 0.35, mat || 'stone', 0, false);
    }
  };
  /* ٨٩٩: قوائم درابزين على جانبي السلم — الصندوق محوري (rotation_y بس) فمفيش درابزين مايل،
     قائمة كل ٣ درجات بارتفاع الدرجة + ١م. */
  const stairRail = (x, z, steps, rise, run, dir, halfW) => {
    for (let i = 0; i < steps; i += 3) {
      const y = rise * (i + 1), zz = z + dir * run * i;
      for (const sgn of [-1, 1]) wall(x + sgn * (halfW || 0.8), zz, 0.09, y + 1.0, 0.09, 'wood', 0, false);
    }
  };

  // ---------- الأرض: رمل + ممر مائي ٨م + طرق ترابية ----------
  j.ground = [
    { id: 'ground_main', position: [0, 0, 0], size: [SZ(240), SZ(0.4), SZ(240)], rotation_y: 0, type: 'ground', material: 'sand' },
    { id: 'ground_valley_water', position: [X(-2), 0.14, 0], size: [SZ(10), SZ(0.12), SZ(196)], rotation_y: 0, type: 'ground', material: 'water' },
    { id: 'ground_valley_bank_e', position: [X(-2), 0.01, 0], size: [SZ(15), SZ(0.1), SZ(196)], rotation_y: 0, type: 'ground', material: 'dirt_road' },
    { id: 'ground_valley_road', position: [X(30), 0.02, 0], size: [SZ(9), SZ(0.1), SZ(190)], rotation_y: 0, type: 'ground', material: 'dirt_road' },
    { id: 'ground_valley_cross', position: [X(4), 0.02, X(0)], size: [SZ(62), SZ(0.1), SZ(6)], rotation_y: 0, type: 'ground', material: 'dirt_road' },
    { id: 'ground_village_yard', position: [X(0), 0.02, X(70)], size: [SZ(60), SZ(0.1), SZ(34)], rotation_y: 0, type: 'ground', material: 'dirt_road' },
    { id: 'ground_camp_yard', position: [X(2), 0.02, X(-62)], size: [SZ(56), SZ(0.1), SZ(40)], rotation_y: 0, type: 'ground', material: 'dirt_road' },
  ];

  // ---------- السلسلتين الصخريتين (كوليدر) ----------
  // ثلاث طبقات صخر متدرجة على كل جنب: حد الوادي → منحدر → كتلة عالية بعيدة
  for (let z = -100; z <= 100; z += 13) {
    const j1 = ((Math.abs(z) * 7) % 9) / 9;
    rockCluster(40 + j1 * 3, z + j1 * 4, 11 + j1 * 4, 6.5 + j1 * 5, 15 + j1 * 6, (z * 11) % 23);
    rockCluster(-(40 + j1 * 3), z - j1 * 4, 11 + j1 * 5, 6 + j1 * 5.5, 15 + j1 * 6, (z * 13) % 19);
  }
  for (let z = -100; z <= 100; z += 17) {
    const j2 = ((Math.abs(z) * 5) % 11) / 11;
    rockCluster(53 + j2 * 4, z, 17 + j2 * 6, 11 + j2 * 7, 19 + j2 * 6, (z * 17) % 29);
    rockCluster(-(53 + j2 * 4), z, 17 + j2 * 7, 10 + j2 * 8, 19 + j2 * 6, (z * 19) % 31);
  }
  for (let z = -104; z <= 104; z += 26) {
    rockCluster(80, z, 42, 19 + ((Math.abs(z) / 26) % 3) * 6, 31, (z * 3) % 11);
    rockCluster(-80, z, 42, 18 + ((Math.abs(z) / 26) % 3) * 7, 31, (z * 5) % 13);
  }
  // صخور متفرقة على بنك الممر المائي (غطا)
  for (let i = 0; i < 16; i++) {
    const z = -88 + i * 11.5;
    wall(4 + (i % 3) * 3, z, 2.6 + (i % 4) * 0.7, 1.8 + (i % 3) * 0.6, 2.4 + (i % 3) * 0.5, 'rock', (i * 37) % 180);
  }

  // ---------- الجسور ----------
  deck(0, 0, 9, 8, 1.0, 'wood');
  deck(0, -46, 7, 7, 1.0, 'wood');
  wall(0, 4.4, 9, 0.9, 0.35, 'wood', 0); wall(0, -4.4, 9, 0.9, 0.35, 'wood', 0);
  wall(0, -42.6, 7, 0.9, 0.35, 'wood', 0); wall(0, -49.4, 7, 0.9, 0.35, 'wood', 0);

  // ---------- قرية شمال (٨ بيوت + برج مراقبة + حبال غسيل) ----------
  house(-20, 82, 10, 7.4, 8, 0); house(-20, 70, 9, 4.0, 7, 8);
  house(-6, 84, 11, 10.4, 8, 0); house(-6, 71, 9, 4.0, 7, -6);
  house(10, 82, 9, 7.0, 7, 4); house(10, 69, 10, 4.4, 8, 0);
  house(22, 78, 8, 13.0, 7, -12); house(22, 66, 8, 3.8, 6, 6);
  deck(24, 55, 8, 8, 4.2, 'stone'); stair(24, 58.6, 11, 0.38, 0.7, -1);
  deckLegs(24, 55, 8, 8, 4.2, 'stone'); stairRail(24, 58.6, 11, 0.38, 0.7, -1, 0.8);   // ٨٩٩: برج المراقبة بقى له دعامات ودرابزين
  wall(24, 55, 8, 1.0, 0.3, 'wood', 0); wall(24, 51.2, 8, 1.0, 0.3, 'wood', 0);
  wall(20.2, 55, 0.3, 1.0, 8, 'wood', 0); wall(27.8, 55, 0.3, 1.0, 8, 'wood', 0);
  // حبال غسيل بين البيوت (بصري، مش كوليدر)
  wall(-13, 76, 12, 0.06, 0.06, 'cloth', 0, false);
  wall(3, 77, 12, 0.06, 0.06, 'cloth', 0, false);
  wall(16, 73, 10, 0.06, 0.06, 'cloth', 0, false);

  // ---------- مزرعة وسط-شرق (٣ هناجر + ٢ صومعة + نخل) ----------
  house(20, 26, 16, 6.0, 10, 0);
  house(20, 8, 14, 5.4, 9, 4);
  house(6, 18, 12, 5.0, 8, -6);
  wall(29, 20, 4, 9, 4, 'metal', 0);
  wall(34, 20, 4, 7, 4, 'metal', 0);
  for (let i = 0; i < 26; i++) {
    const z = -4 + (i % 13) * 3.4, x = 8 + Math.floor(i / 13) * 9 + (i % 3) * 1.6;
    palm(x, z);
  }
  // ---------- مخيم جنوب (٥ sheds + برج ٦م + حقول رملية) ----------
  house(-16, -66, 9, 7.6, 7, 6); house(-4, -78, 10, 4.0, 8, -4);
  house(12, -70, 8, 3.6, 7, 12); house(22, -84, 9, 4.0, 7, 0);
  house(-22, -88, 8, 3.6, 6, -8);
  deck(-24, -52, 7, 7, 6.0, 'stone'); stair(-24, -48.4, 16, 0.37, 0.62, -1);
  deckLegs(-24, -52, 7, 7, 6.0, 'stone'); stairRail(-24, -48.4, 16, 0.37, 0.62, -1, 0.8);   // ٨٩٩: نفس الحاجة في المخيم
  wall(-24, -52, 7, 1.0, 0.3, 'wood', 0); wall(-20.6, -52, 0.3, 1.0, 7, 'wood', 0); wall(-27.4, -52, 0.3, 1.0, 7, 'wood', 0);
  // أسوار مكسورة حوالين المخيم
  for (let i = 0; i < 10; i++) { if (i % 4 === 3) continue; wall(-28 + i * 6.4, -40, 5.6, 1.1, 0.35, 'wood', (i % 2) * 4); }

  // ---------- غطا: ورا حيطة / جوه غرفة / ورا صخرة + شبكة كل ١٢م ----------
  // جوه البيوت (أركان الغرف)
  cover(-21.5, 81, 1.3, 1.2, 1.3, 'crate', 0); cover(-18.5, 83.4, 1.2, 1.1, 1.2, 'barrel', 0);
  cover(-7.4, 83, 1.4, 1.3, 1.4, 'crate', 12); cover(-4.6, 84.2, 1.1, 1.0, 1.1, 'barrel', 0);
  cover(9.2, 81, 1.3, 1.2, 1.3, 'crate', 0); cover(11.4, 83, 1.2, 1.1, 1.2, 'barrel', 0);
  cover(21, 77, 1.4, 1.2, 1.4, 'crate', 20);
  cover(18, 24, 2.4, 1.4, 1.0, 'concrete', 0); cover(22, 10, 2.4, 1.4, 1.0, 'concrete', 90);
  cover(5, 17, 1.6, 1.3, 1.6, 'crate', 0); cover(-15, -65, 1.3, 1.2, 1.3, 'crate', 0);
  cover(-3, -77, 1.4, 1.2, 1.4, 'crate', 8); cover(13, -69, 1.2, 1.1, 1.2, 'barrel', 0);
  // حواجز على الطرق والمداخل (ورا حيطة)
  for (let i = 0; i < 12; i++) {
    const z = -80 + i * 14;
    cover(8.5 + (i % 2) * 2.2, z, 2.4, 1.4, 0.9, 'concrete', (i % 2) * 90);
    if (i % 2 === 0) cover(-9.5, z + 6, 2.2, 1.3, 0.9, 'concrete', 0);
  }
  // شبكة الغطا: كل ~١٢م في الوادي — يبقى فيه حاجة على ١٠م من أي مكان
  for (let gz = -92; gz <= 92; gz += 12) {
    for (let gx = -30; gx <= 30; gx += 12) {
      const h = ((gx * 7 + gz * 13) % 100 + 100) % 100;
      if (h < 26) continue;                       // مش كل نقطة، عشان مايبقاش شبكة ظاهرة
      const px = gx + (h % 7) - 3, pz = gz + ((h / 7) % 7) - 3;
      if (Math.abs(px + 2) < 6) continue;         // سيب الممر المائي فاضي
      const kind = h % 3 === 0 ? 'barrel' : (h % 3 === 1 ? 'crate' : 'concrete');
      cover(px, pz, kind === 'barrel' ? 0.9 : (kind === 'crate' ? 1.3 : 2.2), kind === 'barrel' ? 1.0 : 1.3, kind === 'barrel' ? 0.9 : 1.0, kind, (h * 3) % 180);
    }
  }
  // عربيات قديمة: الأماكن هنا، والشكل الحقيقي بيتولد في loadMapInto (وحدة العربيات)
  const carSpots = [[10, 40], [16, -14], [-10, 34], [6, -30], [-14, -22], [18, -58]];
  j.parked_cars = j.parked_cars || [];
  for (let i = 0; i < carSpots.length; i++) {
    j.parked_cars.push({ x: X(carSpots[i][0]), z: X(carSpots[i][1]), ry: (20 + i * 27) * Math.PI / 180 });
  }
  // جدران مهترئة في الشريط الوسطي — ممرات وسترات مش أرض فاضية
  for (let i = 0; i < 14; i++) {
    const x = -26 + (i % 5) * 12, z = -34 + Math.floor(i / 5) * 11;
    wall(x, z, 4.5 + (i % 3) * 1.6, 1.4 + (i % 2) * 1.1, 0.4, 'mud_brick', (i * 23) % 180);
    if (i % 2 === 0) cover(x + 1.6, z + 1.4, 1.2, 1.1, 1.2, 'crate', (i * 31) % 90);
  }
  // نخيل على أطراف البلدة (مش في نصها)
  for (let i = 0; i < 10; i++) palm(-86 + (i % 2) * 172, -88 + i * 18);
  // أشجار ناشفة على الجناب
  for (let i = 0; i < 14; i++) dryTree(-33 + (i % 2) * 66 + (i % 3) * 2, -90 + i * 13);

  // ---------- نقاط البداية: شمال/جنوب على طرفي الوادي ----------
  // ---------- لوت: ٤٨ نقطة موزعة على المناطق التلاتة ----------
  j.loot_points = (j.loot_points || []).slice(0, 48).map((lp, i) => {
    const pv = lp && lp.position ? lp.position : lp;
    let x, z;
    if (i < 16) { x = -22 + (i % 4) * 11; z = 66 + Math.floor(i / 4) * 5; }
    else if (i < 32) { const k = i - 16; x = 4 + (k % 4) * 7; z = 6 + Math.floor(k / 4) * 5; }
    else { const k = i - 32; x = -22 + (k % 4) * 11; z = -86 + Math.floor(k / 4) * 6; }
    if (pv) { pv[0] = X(x); pv[1] = 0; pv[2] = X(z); }
    return lp;
  });
  // ---------- عربيات ----------
  j.vehicle_spawns = (j.vehicle_spawns || []).slice(0, 4).map((v, i) => {
    const pv = v.position || v;
    const spots = [[12, 60], [-12, 20], [10, -20], [-8, -70]];
    if (pv) { pv[0] = X(spots[i % 4][0]); pv[2] = X(spots[i % 4][1]); }
    return v;
  });

  j.buildings = blds;
  if (typeof window !== 'undefined') window.__CATWALK = { floors };
  if (j.bounds) {
    j.bounds.min = [-half, -half]; j.bounds.max = [half, half];
    if (Array.isArray(j.bounds.size_m)) { j.bounds.size_m[0] = +(900 * s).toFixed(2); j.bounds.size_m[1] = +(900 * s).toFixed(2); }
  }
  j.__mapScale = s; j.__mapVariant = 3;
  j.__townR = half * 0.9;
  j.__clusters = [{ x: 0, z: X(72), n: 8 }, { x: X(18), z: X(16), n: 3 }, { x: X(0), z: X(-72), n: 5 }];
  placeSpawnsNearBuildings(j);   // الوادي: ٩–١١م من وش مبنى (بعد ما المباني النهائية اتحددت)
  dressBuildings(j);
  if (typeof window !== 'undefined') window.__SCALED_MAP = j;
  return j;
}


// ===========================================================================
// خريطة «واو» (variant=4، كانت اسمها الساحل): ٢٠٠×٢٠٠ — بحر في الجنوب، شط رملي، رصيف بمراكب،
// بيوت صيادين بأزقة ضيقة، وتل المنارة شمال. نفس نظام الإحداثيات والمفاتيح.
// ===========================================================================
export function buildCoastMap(j, s) {
  s = Math.max(s, 200 / 900);                    // الساحل ٢٠٠م على الأقل
  const half = +(450 * s).toFixed(2);
  const M = half / 100;
  const X = (v) => +(v * M).toFixed(2);
  const SZ = (v) => +Math.max(0.2, v * M).toFixed(2);
  const pool = (j.buildings || []).filter((b) => b.size[1] >= 2.6 && b.size[1] <= 9 &&
    b.size[0] >= 6 && b.size[0] <= 26 && b.size[2] >= 6 && b.size[2] <= 26);
  let bi = 0;
  const blds = [];
  const house = (x, z, w, h, d, r) => {
    const b = pool[bi++] || (j.buildings || [])[bi] || { id: 'cb_' + bi, size: [w, h, d], position: [0, 0, 0] };
    b.position = [X(x), 0, X(z)];
    b.size = [SZ(w), SZ(h), SZ(d)];
    b.rotation_y = r || 0;
    b.__cluster = 0;
    blds.push(b);
    return b;
  };
  j.walls = []; j.cover = []; j.trees = []; j.catwalk = [];
  const floors = [];
  const wall = (x, z, w, h, d, mat, r, solid) => {
    const o = { id: 'cw_' + j.walls.length, position: [X(x), 0, X(z)], size: [SZ(w), SZ(h), SZ(d)], rotation_y: r || 0, material: mat || 'mud_brick' };
    if (solid === false) o.solid = false;
    j.walls.push(o);
    return o;
  };
  const cover = (x, z, w, h, d, type, r) => j.cover.push({ id: 'cc_' + j.cover.length, position: [X(x), 0, X(z)], size: [SZ(w), SZ(h), SZ(d)], rotation_y: r || 0, type: type || 'crate' });
  /* ٨٨٠: النخل كان ٧٫٥م والتاج ٤٫٢ — التاج فوق مجال النظر فالشجرة بتقرا عمود. ٥٫٤م/٣٫٦ */
  const palm = (x, z) => j.trees.push({ id: 'ct_' + j.trees.length, type: 'palm', position: [X(x), 0, X(z)], height_m: 5.4, canopy_m: 3.6, trunk_m: 0.6 });
  const dryTree = (x, z) => j.trees.push({ id: 'ct_' + j.trees.length, type: 'dry', position: [X(x), 0, X(z)], height_m: 4.5, canopy_m: 3, trunk_m: 0.4 });
  const rockCluster = (x, z, w, h, d, r) => {
    const hh = ((Math.abs(x) * 13 + Math.abs(z) * 7) % 100);
    for (let k = 0; k < 3; k++) {
      const f = 0.5 + ((hh + k * 37) % 48) / 100;
      const dx = (((hh + k * 53) % 9) - 4) * 0.09 * w;
      const dz = (((hh + k * 29) % 9) - 4) * 0.09 * d;
      wall(x + dx, z + dz, w * f, h * (0.55 + ((hh + k * 17) % 45) / 100), d * f, 'rock', (r + k * 37 + hh) % 180);
    }
  };

  const deck = (x, z, w, d, y, mat) => { j.catwalk.push({ position: [X(x), SZ(y) - SZ(0.14), X(z)], size: [SZ(w), SZ(0.28), SZ(d)], material: mat || 'wood', solid: false }); floors.push({ x: X(x), z: X(z), w: SZ(w), d: SZ(d), r: 0, y: SZ(y) }); };
  const stair = (x, z, steps, rise, run, dir) => {
    for (let i = 0; i < steps; i++) {
      const zz = X(z) + dir * SZ(run) * i;
      j.catwalk.push({ position: [X(x), SZ(rise) * (i + 0.5), zz], size: [SZ(1.4), SZ(rise), SZ(run)], material: 'wood', solid: false, floor: true });
      floors.push({ x: X(x), z: zz, w: SZ(1.4), d: SZ(run), r: 0, y: SZ(rise) * (i + 1) });
    }
  };

  // ---------- الأرض: رمل + ميه + شط مبلول ----------
  j.ground = [
    { id: 'ground_main', position: [0, 0, 0], size: [SZ(200), SZ(0.4), SZ(200)], rotation_y: 0, type: 'ground', material: 'sand' },
    { id: 'ground_coast_sea', position: [0, 0.14, X(72.5)], size: [SZ(200), SZ(0.12), SZ(55)], rotation_y: 0, type: 'ground', material: 'water' },
    { id: 'ground_coast_wetsand', position: [0, 0.03, X(40)], size: [SZ(200), SZ(0.1), SZ(22)], rotation_y: 0, type: 'ground', material: 'dirt_road' },
    { id: 'ground_coast_road', position: [0, 0.02, X(-10)], size: [SZ(14), SZ(0.1), SZ(120)], rotation_y: 0, type: 'ground', material: 'dirt_road' },
    { id: 'ground_coast_plaza', position: [0, 0.02, X(-52)], size: [SZ(70), SZ(0.1), SZ(44)], rotation_y: 0, type: 'ground', material: 'dirt_road' },
  ];

  // ---------- حدود: صخور شمال وغرب، والبحر جنوب ----------
  for (let x = -100; x <= 100; x += 30) {
    const jx = ((Math.abs(x) * 7) % 9) / 9;
    rockCluster(x + jx * 3, -80 - jx * 6, 14 + jx * 5, 7 + jx * 5, 15 + jx * 6, (x * 11) % 23);
  }
  for (let z = -78; z <= 60; z += 28) {
    const jz = ((Math.abs(z) * 5) % 11) / 11;
    rockCluster(-92 - jz * 4, z, 16 + jz * 6, 8 + jz * 6, 15 + jz * 5, (z * 13) % 19);
    rockCluster(92 + jz * 4, z, 16 + jz * 6, 8 + jz * 6, 15 + jz * 5, (z * 17) % 29);
  }
  // صخور الشط
  for (let i = 0; i < 5; i++) rockCluster(-70 + i * 32, 44 + (i % 3) * 2, 4 + (i % 3), 2.2 + (i % 2), 3.4, (i * 29) % 180);

  // ---------- الميناء: رصيف خشب بدعامات ودرابزين ----------
  // كان الرصيف ٤×٣٠ على ارتفاع متر ومفيش تحته غير ٦ قوائم — بيقرا كترابيزة خشب
  // طايرة على الرمل. دلوقتي: دعامات كل ٣٫٥م + كمرات عرض + درابزين قوائم مش حيطة.
  const pier = (x, z, w, h, d, mat, y, solid) => {
    const o = { id: 'cw_' + j.walls.length, position: [X(x), SZ(y), X(z)], size: [SZ(w), SZ(h), SZ(d)], rotation_y: 0, material: mat || 'wood' };
    if (solid === false) o.solid = false;
    j.walls.push(o);
  };
  const PX = -2, PW = 3.4, PZ0 = 44, PZ1 = 72, PDECK = 1.0;
  deck(PX, (PZ0 + PZ1) / 2, PW, PZ1 - PZ0, PDECK, 'wood');
  for (let z = PZ0; z <= PZ1; z += 3.5) {
    for (const sx of [-1, 1]) pier(PX + sx * (PW / 2 - 0.22), z, 0.26, PDECK, 0.26, 'wood', 0, false);
    pier(PX, z, PW + 0.3, 0.16, 0.22, 'wood', PDECK - 0.2, false);
  }
  for (const sx of [-1, 1]) {
    const rx = PX + sx * (PW / 2 - 0.06);
    for (let z = PZ0; z <= PZ1; z += 1.6) pier(rx, z, 0.12, 0.95, 0.12, 'wood', PDECK + 0.12, false);
    pier(rx, (PZ0 + PZ1) / 2, 0.14, 0.14, PZ1 - PZ0, 'wood', PDECK + 1.0, false);
  }
  // مراكب: بدن + كابينة + مقدمة — كانت بوكس معدني غامق ٣×١.٤×٨ طايح في المية
  // وبتقرا من بعيد كلوح أسود فلات (شكوى البوابة: «البلاط الأسود»)
  const boat = (cx, cz, rot) => {
    const a = (rot || 0) * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a);
    const part = (ox, oz, w, h, d, mat, y, solid) => {
      const px = cx + ox * ca - oz * sa, pz = cz + ox * sa + oz * ca;
      const o = { id: 'cw_' + j.walls.length, position: [X(px), SZ(y), X(pz)], size: [SZ(w), SZ(h), SZ(d)], rotation_y: rot || 0, material: mat };
      if (!solid) o.solid = false;
      j.walls.push(o);
    };
    part(0, 0, 3.0, 1.15, 7.6, 'metal', 0.25, true);     // البدن (تصادم)
    part(0, 0, 2.5, 0.3, 6.2, 'wood', 1.0, false);       // سطح خشب جوّه البدن
    part(0, 2.9, 1.1, 0.9, 1.6, 'metal', 0.35, false);   // المقدمة
    part(0, -2.1, 1.7, 1.05, 2.4, 'metal', 1.3, false);  // الكابينة
    part(0, -2.1, 1.3, 0.22, 1.9, 'wood', 2.35, false);  // سقف الكابينة
    part(0, 2.3, 0.2, 1.7, 0.2, 'metal', 1.4, false);    // عمود
  };
  boat(-12, 70, 8);
  boat(8, 66, -10);
  house(-16, 36, 16, 5.4, 10, 0);              // مخزن
  house(2, 34, 14, 5.0, 9, 4);                 // مخزن
  house(18, 30, 12, 4.6, 8, -6);               // مخزن
  // صناديق الميناء
  for (let i = 0; i < 10; i++) cover(-10 + (i % 5) * 4.5, 30 + Math.floor(i / 5) * 4, 1.6, 1.3, 1.6, i % 3 === 0 ? 'barrel' : 'crate', (i * 27) % 180);

  // ---------- مجمعات سكنية: ٤–٦ بيوت صغيرة حوالين فناء واحد + سور بفتحتين ----------
  {
    const HH = [3.4, 6.8, 3.8, 10.2, 3.4, 6.8];      // ارتفاعات مختلفة: دور / دورين / تلاتة
    let hi = 0;
    const cluster = (cx, cz, n, seed) => {
      const HW0 = 8.4 + (seed % 2) * 1.2;             // عرض البيت ٨.٤–٩.٦م (مرجع Miramar ٨–١٢)
      const HD = 8.0 + (seed % 2) * 1.0;              // عمق البيت ٨–٩م (مرجع ٨–١٠)
      const gap = 2.2 + (seed % 3) * 0.9;             // فراغ بين البيوت ٢.٢–٤م
      const nN = Math.ceil(n / 2), nS = n - nN;
      const CW = Math.max(nN, nS) * HW0 + (Math.max(nN, nS) - 1) * gap;   // عرض الفناء
      const CD = 8 + (seed % 2) * 2;                  // عمق الفناء
      for (const [side, cnt] of [[-1, nN], [1, nS]]) {
        const rowW = cnt * HW0 + (cnt - 1) * gap;
        for (let i = 0; i < cnt; i++) {
          const hx = cx - rowW / 2 + HW0 / 2 + i * (HW0 + gap);
          const hz = cz + side * (CD / 2 + HD / 2 + 0.4);
          house(hx, hz, HW0, HH[(hi++) % HH.length], HD, side > 0 ? 180 : 0);
        }
      }
      // سور المجمع: شرق وغرب، كل واحد بفتحة ٥م في النص
      const WZ = CD / 2 + HD + 0.7, GW = 5.0;
      for (const sx of [-1, 1]) {
        const wx = cx + sx * (CW / 2 + 1.1), segL = WZ - GW / 2;
        wall(wx, cz - (GW / 2 + segL / 2), 0.45, 2.6, segL, 'mud_brick', 0);
        wall(wx, cz + (GW / 2 + segL / 2), 0.45, 2.6, segL, 'mud_brick', 0);
      }
      // ٨٧٤: الحيطة الشمالية والجنوبية — كانت فاضية، فالمجمع كان فناء خاص في نص الصحرا
      // ومفيش شارع في البلد. بنقفلهم بنفس الفتحة ٥م، فبقى بين كل مجمعين حارة مسوّرة.
      {
        const WX = CW / 2 + 1.1;
        for (const sz of [-1, 1]) {
          const wz = cz + sz * WZ, segL2 = WX - GW / 2;
          wall(cx - (GW / 2 + segL2 / 2), wz, segL2, 2.6, 0.45, 'mud_brick', 0);
          wall(cx + (GW / 2 + segL2 / 2), wz, segL2, 2.6, 0.45, 'mud_brick', 0);
        }
      }
      // صناديق وبراميل جوه الفناء
      cover(cx - CW / 2 + 1.4, cz - CD / 2 + 1.2, 1.2, 1.1, 1.2, seed % 2 ? 'barrel' : 'crate', 0);
      cover(cx + CW / 2 - 1.6, cz + CD / 2 - 1.3, 1.4, 1.2, 1.4, 'crate', 20);
      // حبل غسيل بين بيتين
      wall(cx, cz - CD / 2 - HD * 0.5, CW - 3, 0.06, 0.06, 'cloth', 0, false);
    };
    cluster(-60, 6, 5, 1);
    cluster(-20, 6, 6, 2);
    cluster(20, 6, 6, 3);
    cluster(60, 6, 5, 4);
    cluster(-46, -32, 4, 5);
    cluster(46, -32, 4, 6);
    // ٨٧٤: أرضية الحارة بين المجمعات — تراب مش رمل، عشان الحارة تبان حارة مش فضاء
    for (const [ax, bx] of [[-60, -20], [-20, 20], [20, 60]]) {
      const mx = (ax + bx) / 2, lw = Math.max(6, (bx - ax) - 30);
      j.ground.push({ id: 'lane_' + Math.round(mx), position: [mx, 0.02, 6], size: [lw, 0.02, 34], rotation_y: 0, type: 'ground', material: 'dirt_road' });
    }
  }

  // ---------- تل المنارة شمال ----------
  house(-6, -70, 9, 10.8, 8, 0);
  house(8, -66, 8, 4.0, 7, 8);
  house(-24, -62, 9, 4.2, 8, -6);
  house(22, -72, 10, 13.2, 8, 4);
  house(-38, -50, 8, 3.8, 7, 0);
  house(34, -52, 9, 4.0, 7, -12);
  // المنارة: برج ١٢م + منصة مشي ٩م + درج
  /* ٨٩٩: قوائم درابزين للسلم ودعامات تحت البلاطة + كسوة حجرية تحت سلم المنارة (٢٤ درجة، ٩م)
     اللي كان بيقف على الهوا. مش solid عشان اللعب ما يتغيّرش. */
  const stairLegs = (x, z, steps, rise, run, dir, w) => {
    for (let i = 3; i < steps; i += 4) {
      const y = rise * (i + 1), zz = z + dir * run * i;
      if (y < 0.4) continue;
      wall(x, zz, w || 1.5, y - 0.05, 0.3, 'stone', 0, false);
    }
  };
  const deckLegs = (x, z, w, d, y, mat) => {
    const h = y - 0.28;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      wall(x + sx * (w / 2 - 0.4), z + sz * (d / 2 - 0.4), 0.35, h, 0.35, mat || 'stone', 0, false);
    }
  };
  const stairRail = (x, z, steps, rise, run, dir, halfW) => {
    for (let i = 0; i < steps; i += 3) {
      const y = rise * (i + 1), zz = z + dir * run * i;
      for (const sgn of [-1, 1]) wall(x + sgn * (halfW || 0.8), zz, 0.09, y + 1.0, 0.09, 'wood', 0, false);
    }
  };

  wall(0, -52, 5, 12, 5, 'concrete', 0);
  deck(0, -52, 7.4, 7.4, 9.0, 'stone');
  wall(0, -48.4, 7.4, 1.1, 0.3, 'metal', 0); wall(0, -55.6, 7.4, 1.1, 0.3, 'metal', 0);
  wall(-3.6, -52, 0.3, 1.1, 7.4, 'metal', 0); wall(3.6, -52, 0.3, 1.1, 7.4, 'metal', 0);
  stair(6, -45, 24, 0.375, 0.62, -1);
  stairLegs(6, -45, 24, 0.375, 0.62, -1); stairRail(6, -45, 24, 0.375, 0.62, -1, 0.8);   // ٨٩٩: السلم اللي في الكادر بقى له كسوة حجرية وقوائم
  /* ٨٨٠: صخور التل كانت ٨ كتل ٣٫٤–٥٫٤م على خط z=-40..-48 — جوه الميدان (z -30..-74)
     نفسه، يعني ٨ حجارة واقفة في نص الشارع. اتشالت. */

  // ---------- غطا: شبكة كل ١٢م + غطا معنوي ----------
  /* ٨٨٠: الغطا كان شبكة كل ١٢م على البلدة كلها (تخطي ٢٤٪ بس) — ~١٢٠ صندوق،
     منها اللي واقف في نص الحارة والميدان فبيقرا الشارع مخزن. دلوقتي: تخطي ٦٢٪
     + ممنوع على الطريق/الميدان/الحارات/الميناء (نفس مستطيلات j.ground تحت). */
  const onLane = (x, z) => (
    (Math.abs(x) <= 7.5 && z >= -70 && z <= 50) ||   // ground_coast_road
    (Math.abs(x) <= 35 && z >= -74 && z <= -30) ||   // ground_coast_plaza
    (z >= -11 && z <= 23) ||                          // lane_* بين المجمعات
    (z >= 28 && z <= 44)                              // الميناء
  );
  for (let gz = -76; gz <= 24; gz += 12) {
    for (let gx = -60; gx <= 60; gx += 12) {
      const h = ((gx * 7 + gz * 13) % 100 + 100) % 100;
      if (h < 62) continue;
      const px = gx + (h % 7) - 3, pz = gz + ((h / 7) % 7) - 3;
      if (onLane(px, pz)) continue;
      const kind = h % 3 === 0 ? 'barrel' : (h % 3 === 1 ? 'crate' : 'concrete');
      cover(px, pz, kind === 'barrel' ? 0.9 : (kind === 'crate' ? 1.3 : 2.2), kind === 'barrel' ? 1.0 : 1.3, kind === 'barrel' ? 0.9 : 1.0, kind, (h * 3) % 180);
    }
  }
  // شبك صيد ممدود (بصري) وحواجز على الشط
  for (let i = 0; i < 6; i++) cover(-40 + i * 16, 38, 3.4, 1.5, 0.8, 'concrete', (i * 17) % 90);
  // عربيات قديمة
  /* ٨٨٠: الستة «عربيات قديمة» كانوا صناديق ٢×١٫٥×٤٫٤ بمادة metal — والميتال في الخامات
     غامق جداً (metal_color.jpg) فكانوا بيقراوا مسلات سودا واقفة في نص الميدان.
     ده اللي كان «الصندوق الأسود» في ST-3. دلوقتي: جسم + كابينة + ٤ عجلات بارتفاع عربية. */
  /* ٨٨٠/٩٧٦: كانت ٦ صناديق (جسم + كابينة + ٤ عجل) — وده اللي كان بيقرا «بلوكات مسطحة».
     دلوقتي بنسجّل الأماكن بس، وloadMapInto بيبني عربية 3D حقيقية من وحدة العربيات. */
  const carSpots = [[-20, -20, 15], [12, -14, 46], [-34, 12, 77], [26, 14, 108], [-2, -30, 139], [40, -24, 170]];
  j.parked_cars = j.parked_cars || [];
  for (const [cx, cz, rot] of carSpots) {
    j.parked_cars.push({ x: X(cx), z: X(cz), ry: rot * Math.PI / 180 });
  }
  // نخيل: صف على الشط + خصلات على الأطراف (جوّه البلدة قليل)
  for (let i = 0; i < 11; i++) palm(-56 + i * 11, 62);
  for (let i = 0; i < 8; i++) palm(-88 + (i % 2) * 176, -60 + i * 16);
  for (let i = 0; i < 12; i++) dryTree(-54 + i * 9, -34 + (i % 4) * 9);

  // ---------- لوت ٤٨ + عربيات ----------
  j.loot_points = (j.loot_points || []).slice(0, 48).map((lp, i) => {
    const pv = lp && lp.position ? lp.position : lp;
    let x, z;
    if (i < 16) { x = -30 + (i % 4) * 12; z = 2 + Math.floor(i / 4) * 5; }        // بيوت الصيادين
    else if (i < 32) { const k = i - 16; x = -18 + (k % 4) * 10; z = 30 + Math.floor(k / 4) * 3; }  // الميناء
    else { const k = i - 32; x = -34 + (k % 4) * 16; z = -72 + Math.floor(k / 4) * 5; }             // التل
    if (pv) { pv[0] = X(x); pv[1] = 0; pv[2] = X(z); }
    return lp;
  });
  j.vehicle_spawns = (j.vehicle_spawns || []).slice(0, 4).map((v, i) => {
    const pv = v.position || v;
    const spots = [[-6, -8], [8, -34], [-30, -30], [16, 20]];
    if (pv) { pv[0] = X(spots[i % 4][0]); pv[2] = X(spots[i % 4][1]); }
    return v;
  });

  j.buildings = blds;
  if (typeof window !== 'undefined') window.__CATWALK = { floors };
  if (j.bounds) {
    j.bounds.min = [-half, -half]; j.bounds.max = [half, half];
    if (Array.isArray(j.bounds.size_m)) { j.bounds.size_m[0] = +(900 * s).toFixed(2); j.bounds.size_m[1] = +(900 * s).toFixed(2); }
  }
  j.__mapScale = s; j.__mapVariant = 4;
  j.__townR = half * 0.9;
  /* ٨٨٠: ترتيب الكلاسترز = ترتيب المناطق. worldart بيحط الصوامع على أول منطقة «farm»
     (worldart.js:852-856: farm.x+8, farm.z-6) — وكانت أول واحدة مركز الحارة (0,8)،
     فالصومعة ٩م واقفة في نص الشارع. الميناء (0,34) بقى أول واحد: الصومعة جنب المخازن. */
  j.__clusters = [{ x: X(0), z: X(34), n: 3 }, { x: X(0), z: X(8), n: 10 }, { x: X(0), z: X(-62), n: 6 }];
  placeSpawnsNearBuildings(j);   // الساحل: ٩–١١م من وش مبنى
  dressBuildings(j);
  if (typeof window !== 'undefined') window.__SCALED_MAP = j;
  return j;
}


// ===========================================================================
// سبانات اللاعبين: كل سبان قدام وش مبنى حقيقي على ٩–١١ متر، والوش ناحية المبنى.
// بيتنادى في آخر أي تحويل خريطة عشان المسافة تتحسب على المقاسات النهائية.
// ===========================================================================

// ===========================================================================
// تفاصيل المباني (world.js): سور سطحي + خزان ميه + تكييف + بيت درج + بلكونات
// + درجة مدخل ومظلة. كلها solid:false عشان مايبقاش فيه حيطة غير مرئية على الأرض.
// ===========================================================================
export function dressBuildings(j) {
  const all = (j.buildings || []).filter(b => b && b.size && b.size[1] >= 3 && b.size[0] >= 5);
  // ٨٥٠: الخريطة فيها مبنى جوّه مبنى أطول بنفس المركز (مثال: town_b_004 عند (-3,15.2) عنده
  // جار 7.7×3.4×8.4 فوقه). القصير مش بيترسم أصلًا لأنه متدفّن، لكن بارابيته كانت بتطلع شرايح
  // أسمنت عايمة على وش الجار. بنجهّز الأطول بس.
  const inside = (o, i) => Math.abs(o.position[0] - i.position[0]) <= (o.size[0] - i.size[0]) / 2 + 0.6
    && Math.abs(o.position[2] - i.position[2]) <= (o.size[2] - i.size[2]) / 2 + 0.6;
  const bs = all.filter(b => !all.some(o => o !== b && o.size[1] > b.size[1] + 0.5 && inside(o, b)));
  // ٨٩٣: بالِت جص — كريمي، أوكر، رمادي فاتح، أبيض وسخ، رملي دافي، رمادي مزرق.
  const PLASTER = PLASTER_PALETTE;
  const keepMat = (b) => !!(b && b.dress_material === true && b.material && MAT[b.material] != null);
  const tinted = bs.filter(b => !keepMat(b));
  j.__bTint = tinted.map((b, i) => {
    // ٨٩٣: لون لكل مبنى على حدة. الخطوة ٥ متبادلة مع ٦ (٦ ألوان)، يعني كل مبنيين ورا بعض
    // مستحيل ياخدوا نفس اللون، والستة ألوان كلها بتظهر في أول ٦ مباني — أهون وأضمن من الهاش
    // اللي كان بيدي ٤ ألوان من ٨.
    return { x: b.position[0], z: b.position[2], hw: b.size[0] / 2 + 0.6, hd: b.size[2] / 2 + 0.6, c: new THREE.Color(PLASTER[(i * 5) % PLASTER.length]).multiplyScalar(PLASTER_NORM) };
  });
  if (!bs.length) return j;
  const M = (j.bounds && j.bounds.max && j.bounds.max[0]) ? Math.max(0.3, j.bounds.max[0] / 100) : 1;
  const S = (v) => +(v * M).toFixed(2);
  const mats = ['mud_brick', 'concrete', 'stone', 'mud_brick'];
  bs.forEach((b, i) => {
    b.material = keepMat(b) ? b.material : mats[i % mats.length];   // ٨٨٨: كل المباني جصّية — ١٤ مبنى كانوا خشب وبيتقروا ألواح رأسية
    const w = b.size[0], h = b.size[1], d = b.size[2];
    const ry = (b.rotation_y || 0) * Math.PI / 180, cs = Math.cos(ry), sn = Math.sin(ry);
    // put() بيمرّر كل مقاس على S() (×M) والمواضع لأ، وb.size أصلاً بالمتر النهائي — فالـW()
    // بتقسّم على M عشان الناتج يطلع بالمتر المضبوط مهما كان مقاس الخريطة.
    const W = (v) => v / M;
    const put = (lx, ly, lz, ww, hh, dd, m, sh, det) => {
      const x = b.position[0] + lx * cs + lz * sn, z = b.position[2] - lx * sn + lz * cs;
      const w2 = { id: 'dw_' + j.walls.length, position: [+x.toFixed(2), +ly.toFixed(2), +z.toFixed(2)], size: [S(ww), S(hh), S(dd)], rotation_y: b.rotation_y || 0, material: m, solid: false, shade: sh };
      if (det) { w2.det = 1; w2.bid = b.id; }   // ٨٨٦: تفاصيل واجهة — بتعرف مبنىها عشان تتشال لو المبنى له هيكل من interiors
      j.walls.push(w2);
    };
    // ١) سور سطحي (parapet) على الأربع حواف
    // ٨٨٥: السور كان بيمرّر w خام على S() (×M) — طوله M × عرض المبنى وسمكه 0.22×M.
    // على arena_yard (M=1.25) بيطلع 9.5م على مبنى 7.6م (0.95م طايرة لكل ناحية)،
    // وعلى classic_falcon_b (M=1.5) 11.4م (1.90م لكل ناحية). دلوقتي كل مقاس بالمتر النهائي.
    const t = 0.22, ph = 0.85;
    put(0, h + ph / 2, d / 2 - t / 2, W(w), W(ph), W(t), 'concrete');
    put(0, h + ph / 2, -(d / 2 - t / 2), W(w), W(ph), W(t), 'concrete');
    put(w / 2 - t / 2, h + ph / 2, 0, W(t), W(ph), W(d), 'concrete');
    put(-(w / 2 - t / 2), h + ph / 2, 0, W(t), W(ph), W(d), 'concrete');
    // ٢) خزان ميه + تكييف + بيت درج — حسب النموذج
    if (i % 3 !== 2) put(w * 0.2, h + S(0.65), -d * 0.2, 1.5, 1.3, 1.5, 'metal');
    if (i % 2 === 0) put(-w * 0.25, h + S(0.4), d * 0.16, 1.1, 0.75, 0.85, 'metal');
    if (i % 4 === 1) put(-w * 0.3, h + S(0.95), -d * 0.3, 1.9, 1.9, 1.9, 'concrete');
    /* ٣) بلكونة على خط دور حقيقي.
       ٨٩٠: كانت على `h * 0.52` — يعني ٥٢٪ من ارتفاع المبنى. لمبنى ١٣.٢م دي بلاطة 3.4×1×0.16
       ملزوقة على نص حيطة فاضية، من غير باب وراها ولا أي سند تحتها → بتتقري طبق طاير، وهي
       البلاطة اللي في كل لقطات البلدة (تتأكد من جوه اللعبة: صندوق dw_ عند y 6.86).
       دلوقتي: على أعلى خط دور (مضاعفات ٣٫٢م) بسقف 0.12، وبكابولي (كوربل) تحتها من الناحيتين
       وسور صاج بإيد واحد وقوايم أركان بس. */
    if (h >= 6.0) {
      /* ٨٩١: عرض البلاطة ≤ نص الحيطة، وجسم سفلي صلب (فاشية + كوربلين) عشان من تحت
         متتقريش لوح رفيع، وسور إيد رفيع + ٣ قوايم رفيعة بدل صاج سادة. */
      const bw = Math.min(w * 0.45, 2.6);
      const by = Math.max(3.2, Math.floor((h - 2.4) / 3.2) * 3.2);
      put(0, by, d / 2 + S(0.5), bw, 0.16, 1.0, 'concrete');                                  // البلاطة
      put(0, by - 0.16, d / 2 + S(0.98), bw, 0.24, 0.14, 'concrete');                          // فاشية الحد الخارجي
      put(-bw / 2 + 0.22, by - 0.34, d / 2 + S(0.34), 0.34, 0.34, 0.7, 'concrete');           // كوربل
      put(bw / 2 - 0.22, by - 0.34, d / 2 + S(0.34), 0.34, 0.34, 0.7, 'concrete');
      for (const lx2 of [-bw / 2 + 0.04, 0, bw / 2 - 0.04])
        put(lx2, by + 0.16, d / 2 + S(0.98), 0.045, 0.88, 0.045, 'metal');                    // قوايم رفيعة
      put(0, by + 1.02, d / 2 + S(0.98), bw, 0.05, 0.05, 'metal');                             // إيد رفيع
    }
    /* ٤) عند الأرض: درجة مدخل + مظلة مايلة مسنودة على الحيطة.
       ٨٩١: كانت لوح أفقي 2.4×1.6 على قايمتين رفيعتين → بتتقري طرابيزة. القوايم اتشالت،
       واللوح بقى ٤ شرائح نازلة بره الحيطة 0.13 كل واحدة (الصندوق محوريّ فالميل بيتعمل شرائح). */
    put(0, 0.12, d / 2 + S(0.55), 1.9, 0.24, 1.1, 'concrete');
    /* ٨٩٢: الشرائح كانت متلاصقة (عمق 0.46 وخطوة 0.42) فكل واحدة بتوري حرفها = ٤ ألواح
       بيتقروا رفوف من قريب. بقت متداخلة (عمق 0.40 وخطوة 0.28) فالوش تحت متصل وميل واحد. */
    /* ٨٩٢: ٤ شرائح = ٤ حروف بتتقري رفوف من قريب مهما تداخلت. بقت شريحتين كبار
       (كل واحدة 0.68 عمق، فرق 0.24) — ميل واحد بكسرة واحدة. */
    // ٨٩٦: المظلة كانت نوع 'wood' — متوسط خامة الخشب (89,51,19) sRGB، ففي ظل المظلة نفسها
    // بتقرا أسود. بقت مادة مسطّحة بلون خشب مقصود (138,106,69).
    for (let k = 0; k < 2; k++) put(0, S(2.72 - k * 0.24), d / 2 + S(0.30 + k * 0.62), 2.4, 0.09, S(0.68), 'awning_wood');

    /* ٨٨٧: فتحات — شبابيك وباب. البوكس العادي مالوش ولا فتحة، فوشّه بيقرا حيطة مش مبنى.
       كوادات مجمّعة في نفس مادة المبنى والغمق من الفيرتكس (0.18 زجاج / 0.10 باب) = صفر draw call زيادة.
       المقاسات بالمتر النهائي (W)، والمواضع خام زي باقي الدالة. الواجهة +z عليها الباب تحت المظلة،
       فالمظلة بقت مدخل بدل ما كانت لوح خشب طاير على حيطة مفيهاش باب. */
    {
      const wsh = 0.18;
      const rows = h >= 6.0 ? [1.75, 4.35] : [1.75];
      const nw = Math.max(1, Math.floor((w - 2.0) / 2.6) + 1);
      const nd = Math.max(1, Math.floor((d - 2.0) / 2.6) + 1);
      for (const yy of rows) {
        for (let i = 0; i < nw; i++) {
          const xx = -w / 2 + (w / (nw + 1)) * (i + 1);
          put(xx, yy, d / 2 - 0.01, W(0.85), W(0.95), W(0.04), 'glass', wsh, 1);
          put(xx, yy, -(d / 2 - 0.01), W(0.85), W(0.95), W(0.04), 'glass', wsh, 1);
        }
        for (let i = 0; i < nd; i++) {
          const zz = -d / 2 + (d / (nd + 1)) * (i + 1);
          put(w / 2 - 0.01, yy, zz, W(0.04), W(0.95), W(0.85), 'glass', wsh, 1);
          put(-(w / 2 - 0.01), yy, zz, W(0.04), W(0.95), W(0.85), 'glass', wsh, 1);
        }
      }
      put(0, 1.03, d / 2 - 0.01, W(0.95), W(2.05), W(0.04), 'door_wood', 0.10, 1);
    }
    /* ٨٨٤: تفاصيل الواجهة — بتكسر «حيطة = مستوى واحد» من غير draw call زيادة: كلها بتتدمج
       في نفس مادة المبنى، والغمق بيجي من الـvertex colour (0.78) مش من مادة تانية.
       put() بيمرّر كل مقاس على S() (×M) والمواضع لأ، وb.size أصلاً بالمتر النهائي — فالـW()
       بتقسّم على M عشان الناتج يطلع بالمتر المضبوط (٦سم/١٢سم) ومطابق لعرض المبنى نفسه. */
    const trim = b.material, SH = 0.78;
    if (h >= 2.9) {
      const by = 2.5, bh = W(0.12), bo = W(0.06);
      put(0, by, d / 2 + 0.03, W(w + 0.12), bh, bo, trim, SH, 1);
      put(0, by, -(d / 2 + 0.03), W(w + 0.12), bh, bo, trim, SH, 1);
      put(w / 2 + 0.03, by, 0, bo, bh, W(d + 0.12), trim, SH, 1);
      put(-(w / 2 + 0.03), by, 0, bo, bh, W(d + 0.12), trim, SH, 1);
    }
    {
      const cy = h - 0.08, ch = W(0.16), co = W(0.12);
      put(0, cy, d / 2 + 0.06, W(w + 0.24), ch, co, trim, SH, 1);
      put(0, cy, -(d / 2 + 0.06), W(w + 0.24), ch, co, trim, SH, 1);
      put(w / 2 + 0.06, cy, 0, co, ch, W(d + 0.24), trim, SH, 1);
      put(-(w / 2 + 0.06), cy, 0, co, ch, W(d + 0.24), trim, SH, 1);
    }
    {
      const pw = W(0.22);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) put(sx * w / 2, h / 2, sz * d / 2, pw, W(h), pw, trim, SH, 1);
    }
  });
  return j;
}

/* 939: النقط المكررة في قايمة سبان - بنشيل التكرار بس، مش بنحرك حد. */
export function dedupeSpawns(list) {
  const seen = new Set(); const out = [];
  for (const sp of (list || [])) {
    const pos = (sp && (sp.position || sp.pos)) || null;
    if (!pos) continue;
    const k = (+pos[0]).toFixed(1) + ',' + (+pos[2]).toFixed(1);
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(sp.id ? sp : Object.assign({}, sp, { id: 'spawn_' + out.length }));
  }
  return out;
}

/* 939: أي خريطة بتعلن سبانات صريحة للفرق (team_a/team_b) بتتحترم زي ما هي.
   ممنوع نعدي على التوزيع المكتوب بـplaceSpawnsNearBuildings. */
export function hasExplicitTeamSpawns(j) {
  if (!j || !j.spawns) return false;
  return Object.keys(j.spawns).some(t => /^team_/.test(t) && Array.isArray(j.spawns[t]) && j.spawns[t].length > 0);
}

export function placeSpawnsNearBuildings(j, teams) {
  if (!teams && hasExplicitTeamSpawns(j)) {
    for (const t of Object.keys(j.spawns)) {
      if (/^team_/.test(t) && Array.isArray(j.spawns[t])) j.spawns[t] = dedupeSpawns(j.spawns[t]);
    }
    j.spawnsExplicit = true;
    return j;
  }
  const bs = (j.buildings || []).filter(b => b && b.size && b.size[0] > 4 && b.size[2] > 4);
  if (!bs.length || !j.spawns) return j;
  const names = teams || Object.keys(j.spawns).filter(t => Array.isArray(j.spawns[t]) && j.spawns[t].length);
  // مراسي السبانات: أكبر المباني القريبة من مركز البلدة (مش أي مبنى بعيد)
  let tcx = 0, tcz = 0;
  for (const b of bs) { tcx += b.position[0]; tcz += b.position[2]; }
  tcx /= bs.length; tcz /= bs.length;
  const anchors = bs.slice()
    .sort((a, b) => (Math.hypot(a.position[0] - tcx, a.position[2] - tcz) - Math.min(a.size[0], a.size[2]) * 0.5)
                   - (Math.hypot(b.position[0] - tcx, b.position[2] - tcz) - Math.min(b.size[0], b.size[2]) * 0.5))
    .slice(0, 8);
  const solids = [];
  for (const b of bs) solids.push([b.position[0], b.position[2], b.size[0] / 2, b.size[2] / 2]);
  for (const w of (j.walls || [])) if (w.solid !== false && w.size) solids.push([w.position[0], w.position[2], w.size[0] / 2, w.size[2] / 2]);
  for (const c of (j.cover || [])) if (c.size) solids.push([c.position[0], c.position[2], c.size[0] / 2, c.size[2] / 2]);
  // فراغ ٢٫٥م حوالين نقطة السبان من كل صندوق صلب في أي اتجاه (كان ١.٢م وبس على المحورين)
  const PAD = 2.5;
  const clear = (x, z) => { for (const s2 of solids) if (Math.abs(x - s2[0]) < s2[2] + PAD && Math.abs(z - s2[1]) < s2[3] + PAD) return false; return true; };
  // أقرب نقطة نضرة: دوامة حوالين النقطة — السبان مايفضلش جوّه علبة أبدًا
  const nearestClear = (x, z, lim) => {
    if (clear(x, z)) return [x, z];
    for (let r = 0.5; r <= 9; r += 0.5) {
      for (let k = 0; k < 24; k++) {
        const a = (k / 24) * Math.PI * 2;
        const nx = +(x + Math.cos(a) * r).toFixed(2), nz = +(z + Math.sin(a) * r).toFixed(2);
        if (Math.abs(nx) > lim || Math.abs(nz) > lim) continue;
        if (clear(nx, nz)) return [nx, nz];
      }
    }
    return [x, z];
  };
  // أقرب مبنى (مسافة من الوش) — عشان السبان مايبقاش لازق في مبنى تاني
  const nearestBld = (x, z) => {
    let best = 1e9;
    for (const b of bs) {
      const ex = Math.max(0, Math.abs(x - b.position[0]) - b.size[0] / 2);
      const ez = Math.max(0, Math.abs(z - b.position[2]) - b.size[2] / 2);
      const d = Math.hypot(ex, ez);
      if (d < best) best = d;
    }
    return best;
  };
  const half = (j.bounds && j.bounds.max && j.bounds.max[0]) ? j.bounds.max[0] - 1.5 : 1e9;
  names.forEach((team, ti) => {
    const arr = j.spawns[team] || [];
    arr.forEach((sp, i) => {
      const a = anchors[(ti * 3 + Math.floor(i / 4)) % anchors.length];
      const ry = (a.rotation_y || 0) * Math.PI / 180;
      const cs = Math.cos(ry), sn = Math.sin(ry);
      const side = i % 4;
      const off = (i < 4 ? -0.3 : 0.3) * ((side % 2) ? a.size[2] : a.size[0]) / 2;
      let lx = 0, lz = 0, nx = 0, nz = 0;
      if (side === 0) { lz = a.size[2] / 2; nz = 1; lx = off; }
      else if (side === 1) { lx = a.size[0] / 2; nx = 1; lz = off; }
      else if (side === 2) { lz = -a.size[2] / 2; nz = -1; lx = off; }
      else { lx = -a.size[0] / 2; nx = -1; lz = off; }
      const wx = lx * cs + lz * sn, wz = -lx * sn + lz * cs;
      const wnx = nx * cs + nz * sn, wnz = -nx * sn + nz * cs;
      let px = a.position[0] + wx + wnx * 9.5, pz = a.position[2] + wz + wnz * 9.5, ok = false;
      for (let d = 8.5; d <= 12.0 && !ok; d += 0.25) {
        const cx2 = +(a.position[0] + wx + wnx * d).toFixed(2), cz2 = +(a.position[2] + wz + wnz * d).toFixed(2);
        if (!clear(cx2, cz2) || Math.abs(cx2) > half || Math.abs(cz2) > half) continue;
        const nd = nearestBld(cx2, cz2);
        if (nd >= 8.5 && nd <= 11.5) { px = cx2; pz = cz2; ok = true; }
      }
      if (!ok) {
        // مفيش مكان مظبوط على الوش ده: ندور على أي مبنى تاني وعلى ٣٦ زاوية × ٤ أنصاف أقطار
        for (let ai = 0; ai < anchors.length && !ok; ai++) {
          const b2 = anchors[(ai + ti * 3 + Math.floor(i / 4)) % anchors.length];
          for (let k = 0; k < 36 && !ok; k++) {
            const ang = (k / 36) * Math.PI * 2;
            for (const rr3 of [9, 9.75, 10.5, 11.25]) {
              const cx2 = +(b2.position[0] + Math.cos(ang) * (b2.size[0] / 2 + rr3)).toFixed(2);
              const cz2 = +(b2.position[2] + Math.sin(ang) * (b2.size[2] / 2 + rr3)).toFixed(2);
              if (!clear(cx2, cz2) || Math.abs(cx2) > half || Math.abs(cz2) > half) continue;
              const nd = nearestBld(cx2, cz2);
              if (nd >= 8.5 && nd <= 11.5) { px = cx2; pz = cz2; ok = true; break; }
            }
          }
        }
      }
      [px, pz] = nearestClear(px, pz, half);
      const pv = sp.position || sp;
      pv[0] = +px.toFixed(2); pv[2] = +pz.toFixed(2);
      const dx = a.position[0] - px, dz = a.position[2] - pz;
      const yaw = +(Math.atan2(-dx, -dz) * 180 / Math.PI).toFixed(1);
      // اتجاه النظر = نفس اتجاه الكاميرا اللي اللاعب بيبدأ بيها
      const yr = yaw * Math.PI / 180;
      pv.sight = [+(-Math.sin(yr)).toFixed(3), +(-Math.cos(yr)).toFixed(3)];
      if (sp && typeof sp === 'object') sp.rotation_y = yaw;
    });
  });

  /* ---- تنظيف وش السبان: مفيش شجرة/صندوق جوه ٣م، ولا على خط النظر لأول ١٥م ---- */
  const allSpawns = [];
  for (const t of Object.keys(j.spawns || {})) for (const p of (j.spawns[t] || [])) {
    const px = p.position ? p.position[0] : p[0], pz = p.position ? p.position[2] : p[2];
    if (typeof px === 'number' && typeof pz === 'number') allSpawns.push({ p, x: px, z: pz, s: p.sight });
  }
  const segDist = (x, z, x0, z0, dx, dz, L) => {
    let t = (x - x0) * dx + (z - z0) * dz;
    t = Math.max(0, Math.min(L, t));
    return Math.hypot(x - (x0 + dx * t), z - (z0 + dz * t));
  };
  const propBlock = (x, z, r, rad) => {
    const R0 = (rad == null ? 3.0 : rad);
    for (const s3 of allSpawns) {
      if (Math.hypot(x - s3.x, z - s3.z) < R0 + r) return true;
      if (s3.s && segDist(x, z, s3.x, s3.z, s3.s[0], s3.s[1], 15) < 2.0 + r) return true;
    }
    return false;
  };
  const t0 = (j.trees || []).length;
  j.trees = (j.trees || []).filter(t => !propBlock(t.position[0], t.position[2], 0.5, 6.0));
  const c0 = (j.cover || []).length;
  j.cover = (j.cover || []).filter(c => !c.size || !propBlock(c.position[0], c.position[2], Math.max(c.size[0], c.size[2]) / 2, 4.0));
  j.__spawnPruned = { trees: t0 - j.trees.length, cover: c0 - j.cover.length };
  j.__spawnMetrics = allSpawns.map(s3 => {
    let best = 1e9;
    for (const t of (j.trees || [])) best = Math.min(best, Math.hypot(t.position[0] - s3.x, t.position[2] - s3.z) - 0.5);
    for (const c of (j.cover || [])) if (c.size) best = Math.min(best, Math.hypot(c.position[0] - s3.x, c.position[2] - s3.z) - Math.max(c.size[0], c.size[2]) / 2);
    const sightOK = !s3.s ? true : !(j.trees || []).some(t => segDist(t.position[0], t.position[2], s3.x, s3.z, s3.s[0], s3.s[1], 15) < 2.0);
    return { x: s3.x, z: s3.z, prop: +Math.max(0, best).toFixed(2), sight: sightOK };
  });
  return j;
}

export function scaleSmall(j, s, variant) {
  if (s < 0.12) { const r = scaleTiny(j, s, variant); r.__path = r.__path || 'tiny'; return r; }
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
  // ===== إصلاح ٨/١٢: تقليل عدد بس — مفيش ضغط مواضع ومفيش حلقات =====
  // قبل: المواضع ×s والأحجام ثابتة → الكثافة ×٤٫٥، وبعدها كل مبنى بيتزقّ في ٥ حلقات
  // حوالين ٥ مراكز ثابتة، والحيطان والنخل والبروبس مش بتتزقّ → تخطيطين فوق بعض في نفس المكان.
  // دلوقتي: المواضع والأحجام والدوران زي ما المؤلف كتبهم، ونص الخريطة (bounds) زي ما هو في الملف.
  j.__pre = {
    buildings: (j.buildings || []).length, walls: (j.walls || []).length, trees: (j.trees || []).length,
    cover: (j.cover || []).length, props: (j.props || []).length,
    loot_points: (j.loot_points || []).length, vehicle_spawns: (j.vehicle_spawns || []).length,
  };
  // التجمعات: واحدة على مركز البلدة الحقيقي — worldart بيقراها للخضرة والنثر
  {
    const bs2 = j.buildings || [];
    let cx = 0, cz = 0;
    for (const b of bs2) { cx += b.position[0]; cz += b.position[2]; }
    if (bs2.length) { cx /= bs2.length; cz /= bs2.length; }
    j.__clusters = [{ x: +cx.toFixed(2), z: +cz.toFixed(2), n: bs2.length }];
  }
  placeSpawnsNearBuildings(j);   // ٩–١١م من وش مبنى، والوش ناحية المبنى
  dressBuildings(j);
  if (j.bounds && j.bounds.max && j.bounds.max[0] <= 40) arenaRing(j);
  // النص بيتحدد من المحتوى نفسه: max(نص الملف, أبعد حاجة اللاعب بيشوفها)
  // عشان اللاعب ميمشيش في رمل فاضي ويخبط في حيطة غير مرئية قبل الحيطة اللي شايفها
  {
    let far = (j.bounds && j.bounds.max && j.bounds.max[0]) || 0;
    for (const k of ['buildings', 'walls', 'trees', 'cover', 'props', 'loot_points']) {
      for (const o of (j[k] || [])) {
        const p = (o && o.position) || o;
        if (!p || typeof p[0] !== 'number') continue;
        const sz = o && (o.size || o.scale);
        const hx = (sz && typeof sz[0] === 'number') ? sz[0] / 2 : 0;
        const hz = (sz && typeof sz[2] === 'number') ? sz[2] / 2 : hx;
        // أبعد ركن في الصندوق (مش المركز + نصف القطر — ده بيخمّن أكتر من الحقيقة)
        const d = Math.hypot(Math.abs(p[0]) + hx, Math.abs(p[2]) + hz);
        if (d > far) far = d;
      }
    }
    far = Math.ceil(far);
    j.__halfFromContent = far;
    if (j.bounds) {
      j.bounds.min = [-far, -far];
      j.bounds.max = [far, far];
      if (Array.isArray(j.bounds.size_m)) { j.bounds.size_m[0] = far * 2; j.bounds.size_m[1] = far * 2; }
    }
  }
  j.__townR = townRadius(j);
  j.__droppedBuildings = bs.length - j.buildings.length;
  if (typeof window !== 'undefined') window.__SCALED_MAP = j;
  return j;
}

export function scaleMapJson(j, s, variant) {
  if (!j || !(s > 0) || s === 1) return j;
  const V = +(variant || (typeof window !== 'undefined' && window.__MAP_VARIANT) || 1);
  /* ٩٣٢: كل فرع بيسجّل مساره على الخريطة (__path) — من غيره مش بنعرف الخريطة اللي
     buildMapGeometry شايفها دي مولّدة (coast/valley) ولا مصغّرة ولا الأصل. */
  if (V === VARIANT_VALLEY) { const r = buildValleyMap(j, s); r.__path = 'valley'; return r; }
  if (V === VARIANT_WAW) { const r = buildCoastMap(j, s); r.__path = 'coast'; return r; }
  if (s < 0.35) { const r = scaleSmall(j, s, variant); r.__path = r.__path || 'small'; return r; }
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
  placeSpawnsNearBuildings(j);   // كان بيحط السبانات في الركن بعد الضغط — دلوقتي قدام وش مبنى
  return j;
}

// تثبيت الحجم على ctx (من غير إعادة بناء)
export function applyMapScale(ctx) {
  if (ctx.mapVariant == null && typeof location !== 'undefined') {
    try { ctx.mapVariant = +(new URLSearchParams(location.search).get('variant') || 1) || 1; } catch (e) { ctx.mapVariant = 1; }
  }
  const n = Number(ctx.maxPlayers);
  ctx.maxPlayers = isFinite(n) && n > 0 ? n : 20;
  const named = mapSizeScale(ctx.mapSize);
  ctx.mapScale = named != null ? named : mapScaleFor(ctx.maxPlayers, ctx.mapJsonRaw);
  ctx.mapScaleFor = mapScaleFor;
  return ctx.mapScale;
}

// إعادة بناء الخريطة بحجم تاني (لو عدد اللاعبين اتغير بعد التحميل)
export function rescaleMap(ctx, n, size) {
  if (typeof n === 'number' && n > 0) ctx.maxPlayers = n;
  if (size) ctx.mapSize = size;
  const s = applyMapScale(ctx);
  if (ctx.mapJsonRaw) {
    const j = JSON.parse(JSON.stringify(ctx.mapJsonRaw));
    scaleMapJson(j, s, ctx.mapVariant);   // نفس النسخة بتاعة البناء الأول
    clearMapGeometry(ctx);
    buildMapGeometry(ctx, j);
  }
  return s;
}

// ٨٦٠: تلاحم المباني — حد أدنى ٣٫٥م بين أي مبنيين: زق أقصى ٣م، وبعدها شيل.
// مقاس قبل التنفيذ على مقياس ٩ لاعبين: أضيق مسافة ٠٫٠٠م و٦ أزواج تحت ١م.
// الترتيب: الأقرب لقلب البلدة يفضل الأول، والباقي بيتزق أو بيتشال لو مش قادر.
function spaceOutBuildings(j, MIN, CAP) {
  MIN = MIN || 3.5; CAP = CAP == null ? 3.0 : CAP;
  const all = j.buildings || [];
  if (all.length < 2 || all.length > 140) return null;
  const rect = (b, x, z) => ({ x, z, w: b.size[0], d: b.size[2], r: (b.rotation_y || 0) * Math.PI / 180 });
  const dRect = (px, pz, b) => {
    const c = Math.cos(b.r), s = Math.sin(b.r), dx = px - b.x, dz = pz - b.z;
    const lx = dx * c + dz * s, lz = -dx * s + dz * c;
    return Math.hypot(Math.max(0, Math.abs(lx) - b.w / 2), Math.max(0, Math.abs(lz) - b.d / 2));
  };
  const edges = (b) => {
    const out = [], hw = b.w / 2, hd = b.d / 2, c = Math.cos(b.r), s = Math.sin(b.r);
    const L = (lx, lz) => [b.x + lx * c - lz * s, b.z + lx * s + lz * c];
    const st = Math.max(0.35, Math.max(b.w, b.d) / 6);
    for (let t = -hw; t <= hw + 1e-6; t += st) { out.push(L(t, -hd)); out.push(L(t, hd)); }
    for (let t = -hd; t <= hd + 1e-6; t += st) { out.push(L(-hw, t)); out.push(L(hw, t)); }
    return out;
  };
  const gap = (A, C) => {
    let m = 1e9;
    for (const [x, z] of edges(A)) { const d = dRect(x, z, C); if (d < m) m = d; }
    for (const [x, z] of edges(C)) { const d = dRect(x, z, A); if (d < m) m = d; }
    return m;
  };
  const n = all.length;
  const P = all.map(b => ({ x: b.position[0], z: b.position[2] }));
  const cur = i => rect(all[i], P[i].x, P[i].z);
  // استرخاء: كل زوج أقرب من الحد الأدنى بيتزق بعيد عن التاني شوية بشوية
  for (let it = 0; it < 40; it++) {
    let worst = 0;
    for (let i = 0; i < n; i++) for (let k = i + 1; k < n; k++) {
      const d = gap(cur(i), cur(k));
      if (d >= MIN) continue;
      const need = MIN - d; if (need > worst) worst = need;
      let dx = P[i].x - P[k].x, dz = P[i].z - P[k].z;
      const L2 = Math.hypot(dx, dz) || 1; dx /= L2; dz /= L2;
      const push = Math.min(0.5, need * 0.5);
      P[i].x += dx * push; P[i].z += dz * push;
      P[k].x -= dx * push; P[k].z -= dz * push;
    }
    if (worst < 0.02) break;
  }
  // الزق الأكبر من السقف بيترجع لمكانه، وبعدين: اللي لسه بيتلاحم بيتشال
  const order = [...Array(n).keys()].sort((i, k) => Math.hypot(all[i].position[0], all[i].position[2]) - Math.hypot(all[k].position[0], all[k].position[2]));
  const keep = [], drop = [];
  let moved = 0, maxDisp = 0;
  for (const i of order) {
    const disp = Math.hypot(P[i].x - all[i].position[0], P[i].z - all[i].position[2]);
    if (disp > CAP) { P[i].x = all[i].position[0]; P[i].z = all[i].position[2]; }
    const ok = keep.every(k => gap(cur(i), cur(k)) >= MIN * 0.85);
    if (ok) { keep.push(i); const d2 = Math.hypot(P[i].x - all[i].position[0], P[i].z - all[i].position[2]); if (d2 > 0.05) { moved++; if (d2 > maxDisp) maxDisp = d2; } }
    else drop.push(i);
  }
  const out = [];
  for (const i of keep) { const b = all[i]; b.position = [+P[i].x.toFixed(3), b.position[1], +P[i].z.toFixed(3)]; out.push(b); }
  let minGap = 1e9;
  for (let a = 0; a < out.length; a++) for (let b2 = a + 1; b2 < out.length; b2++) minGap = Math.min(minGap, gap(rect(out[a], out[a].position[0], out[a].position[2]), rect(out[b2], out[b2].position[0], out[b2].position[2])));
  j.buildings = out;
  const st = { kept: out.length, moved, dropped: drop.length, minGap: +minGap.toFixed(2), maxDisp: +maxDisp.toFixed(2), min: MIN };
  if (typeof window !== 'undefined') window.__SPACE = st;
  return st;
}

// ٨٦١: حيطة بتتقاطع مع مبنى — بتتقصّ عند وش المبنى بدل ما تطلع من نص البيت.
// قياس قبل: ٢٨ حيطة بتتقاطع، ١٤ منها باينة من برّه.
export function trimWallsOutOfBuildings(j) {
  const B = j.buildings || [], W = j.walls || [];
  if (!B.length || !W.length) return 0;
  const inside = (px, pz, b, pad) => {
    const c = Math.cos(b.r || 0), s = Math.sin(b.r || 0), dx = px - b.position[0], dz = pz - b.position[2];
    const lx = dx * c + dz * s, lz = -dx * s + dz * c;
    return Math.abs(lx) <= b.size[0] / 2 + pad && Math.abs(lz) <= b.size[2] / 2 + pad;
  };
  const out = [];
  let fixed = 0, removed = 0;
  for (const w of W) {
    if (!w || !w.size || !w.position || w.size[1] < 1.2) { out.push(w); continue; }
    // ٨٨٦: تفاصيل الواجهة معرّفة نسبةً لمبناها (العمود على الركن بالظبط) — مش حيطة شاردة، متتشالش
    if (w.det) { out.push(w); continue; }
    const r = (w.rotation_y || 0) * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
    const alongX = w.size[0] >= w.size[2];
    const L = alongX ? w.size[0] : w.size[2];
    const th = alongX ? w.size[2] : w.size[0];
    const pad = th / 2 + 0.12;
    const dir = alongX ? [c, s] : [-s, c];
    const step = Math.min(0.25, Math.max(0.1, L / 8));
    const runs = [];
    let run = null;
    for (let t = -L / 2; t <= L / 2 + 1e-6; t += step) {
      const px = w.position[0] + dir[0] * t, pz = w.position[2] + dir[1] * t;
      const hit = B.some(b => inside(px, pz, b, pad));
      if (hit && !run) run = { a: t };
      else if (!hit && run) { run.b = t - step; runs.push(run); run = null; }
    }
    if (run) { run.b = L / 2; runs.push(run); }
    if (!runs.length) { out.push(w); continue; }
    fixed++;
    const pieces = [];
    let cur = -L / 2;
    for (const hr of runs) { if (hr.a - cur > 0.3) pieces.push([cur, hr.a]); if (hr.b > cur) cur = hr.b; }
    if (L / 2 - cur > 0.3) pieces.push([cur, L / 2]);
    if (!pieces.length) { removed++; continue; }
    pieces.forEach((pc, k) => {
      const mid = (pc[0] + pc[1]) / 2, len = pc[1] - pc[0];
      const nw = Object.assign({}, w);
      nw.id = (w.id || 'cw') + '_t' + k;
      nw.position = [w.position[0] + dir[0] * mid, w.position[1], w.position[2] + dir[1] * mid];
      nw.size = alongX ? [len, w.size[1], w.size[2]] : [w.size[0], w.size[1], len];
      out.push(nw);
    });
  }
  j.walls = out;
  const st = { trimmed: fixed, removedWhole: removed };
  if (typeof window !== 'undefined') window.__WALLTRIM = st;
  return fixed;
}

// ٨٥٨: بلاطة مربعة على أي أرضية مش مربعة — mapFor بيحط نفس التكرار على المحورين،
// فبحر ٢٠٠×٥٥ كان بلاطته ٣م × ٠٫٨٢م (استطالة ٣٫٦:١) وبيبان قماش مخطط.
function groundTex(kind, w, d) {
  const base = mapFor(kind, Math.max(3, w / 3));
  const ar = w > 0.01 ? d / w : 1;
  if (Math.abs(ar - 1) < 0.08) return base;
  const r = Math.max(3, Math.round(w / 3));
  const t = base.clone();
  t.needsUpdate = true;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(r, Math.max(1, r * ar));
  return t;
}

// ٨٥٩: شجر جوّه بصمة مبنى (النخلة بتطلع من السقف) أو لازق في حيطة.
// بنحاول نزقّه لبره البصمة؛ لو مكانه الجديد لسه مش فاضي، بيتشال.
function clearTreesInBuildings(j) {
  const B = j.buildings || [], T = j.trees || [];
  if (!B.length || !T.length) return 0;
  const hit = (x, z, pad) => B.find(b => {
    const r = (b.rotation_y || 0) * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
    const dx = x - b.position[0], dz = z - b.position[2];
    const lx = Math.abs(dx * c - dz * s), lz = Math.abs(dx * s + dz * c);
    return lx < b.size[0] / 2 + pad && lz < b.size[2] / 2 + pad;
  });
  const out = [];
  let moved = 0, dropped = 0;
  for (const t of T) {
    const x = t.position[0], z = t.position[2];
    const b = hit(x, z, 0.7);
    if (!b) { out.push(t); continue; }
    const r = (b.rotation_y || 0) * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
    const dx = x - b.position[0], dz = z - b.position[2];
    let lx = dx * c - dz * s, lz = dx * s + dz * c;
    const ex = b.size[0] / 2 + 1.6, ez = b.size[2] / 2 + 1.6;
    if (Math.abs(lx) / ex < Math.abs(lz) / ez) lz = (lz < 0 ? -1 : 1) * ez;
    else lx = (lx < 0 ? -1 : 1) * ex;
    const nx = b.position[0] + lx * c + lz * s, nz = b.position[2] - lx * s + lz * c;
    if (!hit(nx, nz, 1.2)) { t.position = [nx, t.position[1] || 0, nz]; out.push(t); moved++; }
    else dropped++;
  }
  j.trees = out;
  if (typeof window !== 'undefined') window.__TREES_FIX = { moved, dropped };
  return moved + dropped;
}

/* ٩١١: التلبيس بقى دالة واحدة يستخدمها الـpass الأول والتلبيس المتأخر مع بعض.
   المشكلة كانت وقت مش مادة: الـpass شغال مرة واحدة جوه pbrProbe().then، وأي ميش بيتدفع في
   worldMeshes بعد كده (أبواب interiors بتبني على MAP_LOADED، العربيات، اللوت) عمره ما اتلبّس —
   ٥٦ ميش خشب فضلوا بلا map. الحَكَم على التلبيس المزدوج: userData.pbrDressed، مرة واحدة في العمر. */
let LAST_CTX = null;

export function needsPbrDress(m, list) {
  if (!m || !m.userData) return false;
  if (m.userData.pbrDressed) return false;
  return pbrOwnsMesh(m, list);
}

export function dressMeshPBR(m, list, nmIn) {
  if (!needsPbrDress(m, list)) return false;
  const k = m.userData.kind;
  const nm = (nmIn !== undefined) ? nmIn : pbrMaterial(k);
  if (!nm) return false;
  const bm = nm.clone();
  bm.vertexColors = geomHasColors(m.geometry);
  if (GRIME_KINDS[k] && !(m.userData && m.userData.ground)) grimeHook(bm);
  for (const slot of ['map', 'normalMap', 'roughnessMap']) {
    if (bm[slot] && !(m.userData && m.userData.ground)) { bm[slot] = bm[slot].clone(); bm[slot].repeat.set(1, 1); bm[slot].needsUpdate = true; }
  }
  if (bm.normalScale) bm.normalScale.set(0.45, 0.45);
  if (m.userData && m.userData.ground) {
    try {
      const gp = m.geometry && m.geometry.parameters;
      if (gp) {
        const wM = gp.width || 1, dM = gp.depth || gp.height || 1, TILE_G = 5;
        for (const slot of ['map', 'normalMap', 'roughnessMap']) {
          if (bm[slot]) {
            bm[slot] = bm[slot].clone();
            bm[slot].repeat.set(Math.max(1, Math.round(wM / TILE_G)), Math.max(1, Math.round(dM / TILE_G)));
            bm[slot].needsUpdate = true;
          }
        }
      }
    } catch (e) {}
  }
  /* ٩٨٦: ميشات الدمج كانت بتاخد مادة PBR من غير map لما بروب الـPBR ميجيبش
     تكستشر للنوع ده، فبتطلع صفيحة رمادية فلات (#7e8087). لو الخامة خرجت من غير
     map، بنلبّسها كانفس النوع نفسه — نفس اللي كانت هتاخده الجيومتري الأصلية. */
  if (!bm.map && FLAT_KINDS[k] == null) {
    try { const cm = mapFor(k, 1); if (cm) { bm.map = cm; if (bm.color) bm.color.setHex(0xffffff); } } catch (e) {}
  }
  m.material = bm; m.material.needsUpdate = true;
  m.userData.pbrDressed = true;
  return true;
}

/* الميشات اللي بتوصل بعد الـpass الأول. نفس الدالة ونفس القاعدة (pbrOwnsMesh)، مش قاعدة تانية. */
export function dressLateMeshes(list) {
  const L = list || (LAST_CTX && LAST_CTX.worldMeshes);
  if (!L || !L.length) return 0;
  let n = 0;
  for (const m of L) { try { if (dressMeshPBR(m, L)) n++; } catch (e) {} }
  if (n) { try { console.log('[world] late PBR dressed:', n); } catch (e) {} }
  return n;
}

export function buildMapGeometry(ctx, j) {
  /* ٩٣٢: سجل بناء — كل نداء بيسجّل الخريطة اللي شافها والمسار اللي ولّدها وطول ليستة
     بيوت البلدة قبل الاختيار. لزم لأن على variant 4 بناء ٣ و٤ اشتغلوا بليستة فاضية. */
  try {
    const lg = (ctx.__bgLog = ctx.__bgLog || []);
    lg.push({ n: lg.length + 1, path: (j && j.__path) || '?', variant: ctx.mapVariant == null ? null : ctx.mapVariant,
      scale: ctx.mapScale, b: ((j && j.buildings) || []).length,
      ids: ((j && j.buildings) || []).slice(0, 3).map(o => o.id),
      townBefore: Array.isArray(ctx.townHouses) ? ctx.townHouses.length : 'absent',
      hasTown: hasTownJson(j), picked: null });
    if (lg.length > 10) lg.shift();
    if (typeof window !== 'undefined') window.__BGLOG = lg;
  } catch (e) {}
  LAST_CTX = ctx;
  /* 942: authored arena buildings load whole. spaceOutBuildings drops touching
     buildings; the authored warehouse pieces (walls + a 26x18 roof over them)
     touch on purpose, so it was dropping 7 of 10. Intentional drop stays on
     classic town maps only. */
  const _authored = !!(j.meta && /^map_arena/.test(String(j.meta.map_id || '')));
  if (_authored) { j.__spaceSkipped = 'authored-arena'; }
  else try { spaceOutBuildings(j); } catch (e) {}
  try { trimWallsOutOfBuildings(j); } catch (e) {}
  try { clearTreesInBuildings(j); } catch (e) {}
  let groundMat = 'sand';
  const BND = j.bounds.max[0];
  // حدود الخريطة بمحورين (الساحة ٤٥×٧٨ مش مربّعة) — player.js بيقراها في blocked()
  {
    const sm = (j.bounds && j.bounds.size_m) || null;
    const hx = (j.bounds && j.bounds.max ? j.bounds.max[0] : (sm ? sm[0] / 2 : 125));
    const hz = sm && sm[1] ? sm[1] / 2 : hx;
    if (typeof window !== 'undefined') window.__MAP_BOUNDS = { hx: +hx.toFixed(2), hz: +hz.toFixed(2) };
  }
  const batch = boxBatch();
  for (const g of j.ground) {
    const kind = MAT[g.material] ? g.material : 'default';
    if (g.id === 'ground_main') {
      // الأرض الأساسية: صندوق رفيع زي ما هو
      groundMat = g.material || 'sand';
      const m0 = new THREE.Mesh(new THREE.BoxGeometry(g.size[0], g.size[1], g.size[2]),
        new THREE.MeshLambertMaterial({ color: mcol(g.material), map: groundTex(kind, g.size[0], g.size[2]) }));
      m0.receiveShadow = true; m0.userData.kind = g.material || 'sand'; m0.userData.ground = true;
      ctx.worldMeshes.push(m0);
      m0.position.set(g.position[0], g.position[1] - g.size[1] / 2 - .02, g.position[2]);
      ctx.scene.add(m0);
      continue;
    }
    // طبقات الأرض التانية (طرق/ساحات): مستوي مسطّح ملزوق بالأرض، بحافة مخففة — مش صندوق بارز
    const geo = new THREE.PlaneGeometry(g.size[0], g.size[2]);
    const mat = new THREE.MeshLambertMaterial({
      color: mcol(g.material), map: groundTex(kind, g.size[0], g.size[2]),
      transparent: true, opacity: 0.95, depthWrite: false,
      alphaMap: edgeFade(), polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2
    });
    const m = new THREE.Mesh(geo, mat);
    m.rotation.x = -Math.PI / 2;
    m.position.set(g.position[0], 0.02, g.position[2]);
    m.receiveShadow = true; m.userData.kind = g.material || 'sand'; m.userData.ground = true;
    ctx.worldMeshes.push(m);
    ctx.scene.add(m);
  }
  // مباني البلدة اللي اللاعب هيدخلها: interiors.js بتبنيها كهيكل كامل (حوائط بباب + سقف + أرضية)
  // بنفس البصمة بالحرف. الباقي بيفضل صندوق زي ما هو.
  {
    ctx.tintWall = (j.meta && typeof j.meta.tint_wall === 'number') ? j.meta.tint_wall : null;
    ctx.wallTex = (j.meta && j.meta.wall_tex) || null;   // تكستشر حيطة لكل نوع مبنى — من الماب بس   // وزن لون الحيطة من الماب (مش من tintweights العالمية)
    const cand = (j.buildings || []).filter(o => o.size[1] >= 2.6 && o.size[0] >= 6 && o.size[2] >= 6);
    cand.sort((a, b) => Math.hypot(a.position[0], a.position[2]) - Math.hypot(b.position[0], b.position[2]));
    const TOWN_HOUSES_N = 40;   // عدد المباني اللي اللاعب يدخلها
    // على الخريطة الصغيرة: البيوت القابلة للدخول بتتوزع على التجمعات بالتساوي (٧ لكل تجمع)
    let ordered = cand;
    if (j.__clusters && j.__clusters.length) {
      const byCl = new Map();
      for (const o of cand) { const k = (o.__cluster === undefined ? -2 : o.__cluster); if (!byCl.has(k)) byCl.set(k, []); byCl.get(k).push(o); }
      // بنفرّغ القوايم كلها (مش بنقصّها على ٤٠) — الـ dedupe اللي بعدها هو اللي بيختار
      ordered = []; let more = true;
      while (more) {
        more = false;
        for (const arr of byCl.values()) { const nx = arr.shift(); if (nx) { ordered.push(nx); more = true; } }
      }
    }
    // dedupe بالمسافة: المجمّعات فيها كذا بوكس على نفس البقعة، وكلهم كانوا بياخدوا
    // هيكل كامل من interiors + سقف من worldart → ٤٠ سقف فوق بعض. الإصلاح هنا في
    // ctx.townHouses نفسه عشان الاتنين ياخدوا نفس الليستة.
    const picked = [];
    for (const o of ordered) {
      const gap = Math.max(2.5, Math.min(o.size[0], o.size[2]) * 0.6);
      let ok = true;
      for (const p of picked) {
        if (Math.hypot(o.position[0] - p.position[0], o.position[2] - p.position[2]) < gap) { ok = false; break; }
      }
      if (ok) picked.push(o);
      if (picked.length >= TOWN_HOUSES_N) break;
    }
    // عدّاد تحقق: أسوأ زوج في اللي اتقبل لازم يكون بعيد >= الـ gap المطلوب
    let worst = { d: null, need: null, margin: null };
    for (let i = 1; i < picked.length; i++) {
      const o = picked[i];
      const need = Math.max(2.5, Math.min(o.size[0], o.size[2]) * 0.6);
      for (let k = 0; k < i; k++) {
        const p = picked[k];
        const dd = Math.hypot(o.position[0] - p.position[0], o.position[2] - p.position[2]);
        if (worst.margin === null || dd - need < worst.margin) worst = { d: +dd.toFixed(2), need: +need.toFixed(2), margin: +(dd - need).toFixed(2) };
      }
    }
    if (typeof window !== 'undefined') window.__TOWNHOUSE_STATS = { cand: cand.length, ordered: ordered.length, picked: picked.length, worst };
    /* ٩٣١: لو الاختيار رجع فاضي على خريطة كان فيها بلدة، منسيبش الليستة تتفضّى —
       بنرجع لنفس البيوت بالـid من النسخة الجديدة. العدّاد اللي بيكدب على الهندسة
       أسوأ من مفيش عدّاد، وليستة فاضية بتشيل هيكل ٣٤ بيت. */
    if (!picked.length && Array.isArray(ctx.townPickIds) && ctx.townPickIds.length) {
      const byId = new Map(((j.buildings) || []).map(o => [o.id, o]));
      for (const id of ctx.townPickIds) { const o = byId.get(id); if (o) picked.push(o); }
      try { console.warn('[world] town pick empty at scale ' + ctx.mapScale + ' — رجعنا ' + picked.length + ' بيت بالـid'); } catch (e) {}
    }
    if (picked.length) ctx.townPickIds = picked.map(o => o.id);
    try { const lg = ctx.__bgLog; if (lg && lg.length) lg[lg.length - 1].picked = picked.length; } catch (e) {}
    ctx.townHouses = picked.map(o => ({
      id: o.id, x: o.position[0], z: o.position[2], w: o.size[0], d: o.size[2], h: o.size[1],
      r: (o.rotation_y || 0) * Math.PI / 180, mat: o.material
    }));
    const shelled = new Set(ctx.townHouses.map(t => t.x + '|' + t.z));
    // ٨٨٦: البيوت اللي interiors بتبنيها هيكل كامل عندها أصلاً بلاطة أساس وكورنيش وأركان وشبابيك —
    // تفاصيل الواجهة بتاعتنا عليها بتبقى مكرّرة (أو بتقطع شباك/باب). فبتتشال من دول بس.
    {
      const shellIds = new Set(picked.map(o => o.id));
      const n0 = j.walls.length;
      j.walls = j.walls.filter(w => !(w.det && shellIds.has(w.bid)));
      if (typeof window !== 'undefined') window.__TRIMSKIP = n0 - j.walls.length;
    }
    // الباقي: واجهة بس (solid:false) — مباني الخريطة مش الحيطان
    ctx.townFacades = (j.buildings || []).filter(o => !shelled.has(o.position[0] + '|' + o.position[2]))
      .map(o => ({ id: o.id, x: o.position[0], z: o.position[2], w: o.size[0], d: o.size[2], h: o.size[1], r: (o.rotation_y || 0) * Math.PI / 180 }));
  }
  for (const o of j.buildings) {
    if ((ctx.townHouses || []).some(t => t.x === o.position[0] && t.z === o.position[2])) continue;
    addBox(ctx, batch, o, mcol(o.material), true, o.material || 'default', o.shade);
  }
  if (typeof window !== 'undefined') {
    window.__BOXES = ctx.boxes; window.__WS = ctx.scene; window.__MAT = MAT; window.__PBRFOR = PBR_FOR;
    /* ٨٨٠: هوكس الريندرر/الكاميرا كمان من هنا لو الـctx جاي بيهم — مش معتمدين على موديول واحد. */
    if (ctx.renderer) window.__REN = ctx.renderer;
    if (ctx.camera) window.__CAMOBJ = ctx.camera;
  }
  // الحيطان: الصلب بس اللي بيتحسب كوليجن — الحلق/البروزات/الأسطح (solid:false) ما تعملش حيطة غير مرئية
  // ٨٥٧: الصخور الكبيرة (≥٢م) بتترسم مجسم صخرة تحت — هنا بنسجّل التصادم بس
  const isBoulder = (o) => o && o.size && /rock|stone/i.test(o.material || '')
    && Math.max(o.size[0], o.size[1], o.size[2]) >= 2;
  for (const o of j.walls) {
    if (isBoulder(o)) {
      if (o.solid !== false) ctx.boxes.push({ x: o.position[0], z: o.position[2], w: o.size[0], d: o.size[2], r: (o.rotation_y || 0) * Math.PI / 180, h: o.size[1], k: 'rock' });
      continue;
    }
    const wcol = new THREE.Color(mcol(o.material));
    const wt = tintAt(j, o.position[0], o.position[2]);
    if (wt) wcol.multiply(wt);
    addBox(ctx, batch, o, wcol, o.solid !== false, o.material || 'stone', o.shade, wt);   // ٨٩٨: wt = تلوينة المبنى لوحدها
  }
  for (const o of (j.catwalk || [])) addBox(ctx, batch, o, mcol(o.material), o.solid !== false, o.material || 'wood');

  // كان هنا استثناء بيشيل أي غطا جوّه ١٤م من سبان team_a الأول — يعني من ناحية واحدة بس:
  // قاعدة A كانت من غير غطا ولا كوليجن، وقاعدة B فيها الغطا. اتشال، والقاعدة دلوقتي
  // إن مفيش غطا جوّه ٣م من أي سبان — ومقيسة على الـ٨ سبانات (spawnClear).
  for (const o of j.cover) {
    const _kind = o.material || 'default';
    const _col = o.material ? mcol(o.material) : 0x8a7a5a;
    /* ٩٥١: الكوفر المابي من نوع container كان بيتحول صندوق أملس واحد. دلوقتي بيتبني بجيومتري
       الحاوية — ٥ أجزاء (جسم، كاب سقف بارز، عمودين طرف، وش باب غاطس) — نفس فكرة CAT.container
       في cover.js. التصادم بيفضل صندوق واحد بنفس البصمة، فمفيش تغيير في اللعب. */
    if (o.type === 'container' && o.size) {
      const w = o.size[0], h = o.size[1], d = o.size[2];
      const ry = (o.rotation_y || 0) * Math.PI / 180, cs = Math.cos(ry), sn = Math.sin(ry);
      const X = o.position[0], Y = o.position[1], Z = o.position[2];
      const put = (lx, ly, lz, sw, sh, sd) => addBox(ctx, batch,
        { position: [X + lx * cs + lz * sn, Y + ly, Z - lx * sn + lz * cs], size: [sw, sh, sd], rotation_y: o.rotation_y || 0 },
        _col, false, _kind);
      put(0, 0, 0, w * 0.97, h - 0.18, d * 0.92);                   // الجسم
      put(0, h - 0.14, 0, w, 0.14, d);                              // كاب السقف (بروز ٣سم)
      put(w / 2 - 0.11, 0.02, 0, 0.22, h - 0.12, d * 0.99);         // عمود طرف يمين
      put(-(w / 2 - 0.11), 0.02, 0, 0.22, h - 0.12, d * 0.99);      // عمود طرف شمال
      put(0, 0.06, d / 2 - 0.04, w * 0.93, h * 0.86, 0.08);         // وش الباب غاطس
      ctx.boxes.push({ x: X, z: Z, w, d, r: ry, h, k: _kind });
      continue;
    }
    // لون الغطا: لو العنصر له مادة بنستخدمها، وإلا اللون القديم — عشان الصندوق يبان مختلف عن البرميل
    addBox(ctx, batch, o, _col, true, _kind);
  }
  // دمج كل صناديق النوع الواحد في ميش واحد
  // ٨٥٧: مجسمات الصخور الكبيرة — ميش واحد لكل الخريطة، الشكل صخرة والتصادم فضل بوكس فوق
  {
    /* ٩٦٢: مش صخور saqr الطايرة — دي صخور خريطة تانية قاعدة في المشهد.
       القياس: المشهد فيه InstancedMesh اسمه map_boulders ×٨٣ نسخة على إحداثيات
       لحد ±١٦٠م (مش saqr، حدوده ±٧٦)، وواحدة تانية ×٢٠ على صخور saqr نفسها.
       الإخفاء التجريبي للاسم ده شال كل الكتل البيضا من الكادر. يعني ميش قديم
       ما اتشالش لما الخريطة اتغيّرت (clearMapGeometry بينضّف ctx الجديد مش القديم). */
    try {
      const stale = [];
      ctx.scene.traverse(o => { if (o.name === 'map_boulders') stale.push(o); });
      for (const o of stale) { ctx.scene.remove(o); if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }
      if (stale.length) { try { console.log('[world] boulders stale removed', stale.length); } catch (e0) {} }
    } catch (e1) {}
    /* ٩٦٣: جدران الأرينا الأربعة (arena_wall_0..3) مادتها rock ومقاسها ١٠٤×٩×١.٦،
       فكانت بتدخل مسار الصخور وتطلع صخرة واحدة بعرض ١٠٤م (scale = size×0.48 = ٤٩.٩)
       واقفة على خط الجدار — مسطح رملي باهت بيقطع الكادر كله من (60,-60).
       الجدار ليه صندوقه العادي، فبيتشال من مسار الصخور بالاسم، وكمان
       بحاجز لأي عنصر طويل رفيع (أطول من ٤٠م أو نسبة أضلاعه فوق ١٠). */
    const _wallRock = (o) => {
      if (/^arena_wall/.test(String(o.id || ''))) return true;
      const mx = Math.max(o.size[0], o.size[1], o.size[2]);
      const mn = Math.min(o.size[0], o.size[1], o.size[2]);
      return mx > 40 || (mn > 0 && mx / mn > 10);
    };
    const rocks = (j.walls || []).filter(o => o && o.size && /rock|stone/i.test(o.material || '')
      && Math.max(o.size[0], o.size[1], o.size[2]) >= 2 && !_wallRock(o));
    if (rocks.length) {
      try {
        const rg = boulderGeo();
        const rm = new THREE.MeshStandardMaterial({ color: 0xbdb6a8, roughness: 0.95, metalness: 0.0, map: mapFor('stone', 3) });
        const im = new THREE.InstancedMesh(rg, rm, rocks.length);
        im.name = 'map_boulders'; im.castShadow = true; im.receiveShadow = true;
        const m4 = new THREE.Matrix4(), qq = new THREE.Quaternion(), vv = new THREE.Vector3(), ss = new THREE.Vector3();
        const upv = new THREE.Vector3(0, 1, 0);
        rocks.forEach((o, i) => {
          qq.setFromAxisAngle(upv, (o.rotation_y || 0) * Math.PI / 180);
          vv.set(o.position[0], o.position[1] + o.size[1] * 0.38, o.position[2]);
          ss.set(o.size[0] * 0.48, o.size[1] * 0.48, o.size[2] * 0.48);
          m4.compose(vv, qq, ss);
          im.setMatrixAt(i, m4);
        });
        im.instanceMatrix.needsUpdate = true;
        if (typeof im.computeBoundingSphere === 'function') { try { im.computeBoundingSphere(); } catch (e4) { } }
        ctx.scene.add(im);
        // ٨٥٨: مش في worldMeshes — pass خامات الأرض في worldart بيلقط أي ميش في القايمة
        // وبيحطّ عليه Lambert أبيض (ده اللي كان بيلغي مادة الصخرة). قايمة مستقلة وبتتنضف معاها.
        (ctx.boulderMeshes = ctx.boulderMeshes || []).push(im);
        try { console.log('[world] boulders', rocks.length); } catch (e3) { }
      } catch (e) { try { console.warn('[world] boulders failed', e && e.message); } catch (e2) { } }
    }
  }
  for (const [kind, geos] of batch.map) {
    if (!geos.length) continue;
    const merged = geos.length === 1 ? geos[0] : mergeGeometries(geos, false);
    if (!merged) continue;
    // ٨٩٥: الفتحات مادة مسطّحة من غير تكستشر — ألابيدوها محسوب بالظبط، مش مضروب في متوسط خامة الحيطة
    const lam = FLAT_KINDS[kind] != null
      ? new THREE.MeshLambertMaterial({ vertexColors: true, color: FLAT_KINDS[kind] })
      : new THREE.MeshLambertMaterial({ vertexColors: true, map: mapFor(kind, 1) });
    if (GRIME_KINDS[kind]) grimeHook(lam);   // ٨٩٤: الحيطة بس، والأرض/الطرق معدّية النورمال فمش بتاخد حاجة
    const mesh = new THREE.Mesh(merged, lam);
    mesh.castShadow = true; mesh.receiveShadow = true; mesh.userData.kind = kind; mesh.userData.batched = true;
    ctx.worldMeshes.push(mesh); ctx.scene.add(mesh);
    if (geos.length > 1) for (const g of geos) g.dispose();
  }

  // ٧٨٦ / ٩١١: الـpass الأول بيلفّ على القايمة كلها بنفس دالة التلبيس اللي التلبيس المتأخر بيستخدمها
  pbrProbe().then(on2 => {
    if (!on2) return;
    let n = 0;
    for (const m of ctx.worldMeshes) { try { if (dressMeshPBR(m, ctx.worldMeshes)) n++; } catch (e) {} }
    try { console.log('[world] PBR materials applied:', n); } catch (e) {}
  }).catch(() => {});

  palmInstances(ctx, j.trees);
  return { BND, groundMat };
}

// تحميل ملف الخريطة + بناء هندستها في المشهد (المرحلة ٣: التحميل جوه الموديول)
// ٨٢٥: تنظيف شجر الخريطة وقت التحميل — الداتا فيها نخل متكدّس (٤ نخل في ٨م)
// وtrunk_m ٠٫٦–٠٫٧ (جذع ٦٠–٧٠سم). بنشيل أي شجرة أقرب من ٦م من شجرة محفوظة، وبنرفّع الجذع لـ٠٫٢٢–٠٫٣٠
export function normalizeTrees(j) {
  const t = (j && j.trees) || [];
  if (!t.length) return { before: 0, after: 0 };
  const kept = [];
  for (const tr of t) {
    const p = tr.position || [0, 0, 0];
    let clash = false;
    for (const k of kept) { const q = k.position || [0, 0, 0]; if (Math.hypot(p[0] - q[0], p[2] - q[2]) < 6.0) { clash = true; break; } }
    if (clash) continue;
    let h = 0; const id2 = String(tr.id || 'x');
    for (let i = 0; i < id2.length; i++) h = (h * 31 + id2.charCodeAt(i)) & 1023;
    tr.trunk_m = +(0.22 + (h % 9) * 0.01).toFixed(2);
    kept.push(tr);
  }
  j.trees = kept;
  try { console.log('[world] trees normalized:', t.length, '->', kept.length); } catch (e) {}
  return { before: t.length, after: kept.length };
}

/* ٩٢١: السبان بيانات مؤلَّفة والبلدة إجرائية — البلدة تتنحى، والسبان بيتختبر مش بيتفتكر.
   ثمانية أشعة على تلات مناسيب ضد صناديق التصادم. كام نقطة، مرة لكل تحميل، من غير فهرس مكاني. */
const SPAWN_RAY = 12, SPAWN_KNEE = 0.6, SPAWN_CHEST = 1.4;
function spawnRayHit(boxes, x, z, y, dx, dz) {
  let best = SPAWN_RAY;
  for (const b of boxes) {
    if ((b.h || 0) < y) continue;
    const r = -(b.r || 0), c = Math.cos(r), sn = Math.sin(r);
    const ox = x - b.x, oz = z - b.z;
    const lx = ox * c - oz * sn, lz = ox * sn + oz * c;
    const ldx = dx * c - dz * sn, ldz = dx * sn + dz * c;
    const hw = (b.w || 0) / 2, hd = (b.d || 0) / 2;
    let t0 = 0, t1 = best, ok = true;
    const slabs = [[lx, ldx, hw], [lz, ldz, hd]];
    for (const sl of slabs) {
      const o = sl[0], dd = sl[1], hh = sl[2];
      if (Math.abs(dd) < 1e-6) { if (o < -hh || o > hh) { ok = false; break; } continue; }
      let a = (-hh - o) / dd, bb = (hh - o) / dd;
      if (a > bb) { const t = a; a = bb; bb = t; }
      if (a > t0) t0 = a;
      if (bb < t1) t1 = bb;
      if (t0 > t1) { ok = false; break; }
    }
    if (ok && t0 < best) best = t0;
  }
  return best < SPAWN_RAY ? best : null;
}
function spawnRays(boxes, x, z, y) {
  let blocked = 0;
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    if (spawnRayHit(boxes, x, z, y, Math.cos(a), Math.sin(a)) !== null) blocked++;
  }
  return blocked;
}
function spawnEnclosedAt(boxes, x, z) {
  return spawnRays(boxes, x, z, SPAWN_KNEE) >= 7 && spawnRays(boxes, x, z, SPAWN_CHEST) >= 5;
}
function spawnOpenAt(boxes, x, z) {
  return spawnRays(boxes, x, z, SPAWN_KNEE) <= 4 && spawnRays(boxes, x, z, SPAWN_CHEST) <= 3;
}
export function snapSpawnsToOpen(ctx, spawns) {
  const out = { tested: 0, moved: [] };
  const boxes = (ctx && ctx.boxes) || [];
  if (!boxes.length || !spawns) return out;
  for (const team of Object.keys(spawns)) {
    for (const sp of (spawns[team] || [])) {
      const p = sp && sp.position;
      if (!p || typeof p[0] !== 'number') continue;
      out.tested++;
      if (!spawnEnclosedAt(boxes, p[0], p[2])) continue;   // مفتوح = مايتحركش بالحرف (idempotent)
      let found = null;
      for (let rr = 1; rr <= 30 && !found; rr += 1) {
        for (let i = 0; i < 16; i++) {
          const a = i * Math.PI / 8;
          const nx = p[0] + Math.cos(a) * rr, nz = p[2] + Math.sin(a) * rr;
          if (spawnOpenAt(boxes, nx, nz)) { found = [nx, nz]; break; }
        }
      }
      if (!found) continue;
      const d = Math.hypot(found[0] - p[0], found[1] - p[2]);
      out.moved.push({ team: team, from: [+p[0].toFixed(2), +p[2].toFixed(2)], to: [+found[0].toFixed(2), +found[1].toFixed(2)], d: +d.toFixed(2) });
      p[0] = +found[0].toFixed(2); p[2] = +found[1].toFixed(2);
    }
  }
  if (typeof window !== 'undefined') window.__SPAWN_SNAP = out;
  if (out.moved.length) {
    const mx = Math.max.apply(null, out.moved.map(m => m.d));
    console.log('[world] spawn snapped: ' + out.moved.length + '/' + out.tested + ' moved, max ' + mx.toFixed(1) + 'm');
  }
  return out;
}

export async function loadMapInto(ctx, id) {
  clearMapGeometry(ctx);
  const url = 'assets/maps/' + id + '.json';
  const res = await fetch(url);
  if (!res.ok) throw new Error('map ' + id + ': HTTP ' + res.status);
  const j = await res.json();
  setGroundLook(j.meta && j.meta.ground_look);   // الأرض: الماب بيقول شكلها، وإلا قاعدة الساحة زي الأصل
  // نحتفظ بالأصل عشان نقدر نصغّر/نكبّر الخريطة بعد كده من غير ما نعيد التحميل
  ctx.mapJsonRaw = JSON.parse(JSON.stringify(j));
  try { normalizeTrees(ctx.mapJsonRaw); } catch (e) {}
  applyMapScale(ctx);
  scaleMapJson(j, ctx.mapScale, ctx.mapVariant);   // النسخة من الـctx مش من global — مصدر واحد
  const g = buildMapGeometry(ctx, j);
  /* عربيات مركونة 3D: الخريطة بتقول الأماكن، ووحدة العربيات بتبني الشكل (ميش واحد لكل عربية).
     لو الوحدة مش جاهزة أو الدالة مش موجودة → بلوك بسيط بدل ما الصفحة تقع. */
  try {
    const cars = Array.isArray(j.parked_cars) ? j.parked_cars : [];
    if (cars.length && ctx.scene) {
      const vmod = get('vehicles');
      const mk = vmod && typeof vmod.parkedCarMesh === 'function' ? vmod.parkedCarMesh : null;
      for (const c of cars) {
        if (!c || !isFinite(c.x) || !isFinite(c.z)) continue;
        let m = null;
        try { if (mk) m = mk(c.x, c.z, c.ry || 0); } catch (e) { m = null; }
        if (!m) {
          m = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.5, 4.3), new THREE.MeshLambertMaterial({ color: 0x6f6f66 }));
          m.position.set(c.x, 0.75, c.z); m.rotation.y = c.ry || 0; m.name = 'parked_car_fallback';
        }
        m.castShadow = true; m.receiveShadow = true;
        ctx.scene.add(m);
        if (Array.isArray(ctx.worldMeshes)) ctx.worldMeshes.push(m);
        if (Array.isArray(ctx.boxes)) ctx.boxes.push({ x: c.x, z: c.z, w: 1.9, d: 4.3, r: c.ry || 0, h: 1.5, k: 'metal' });
      }
    }
  } catch (e) { try { console.warn('[world] parked cars:', (e && e.message) || e); } catch (x) {} }
  /* ٩١٦: بيوت البلدة (٤٠) بتتحدد جوّه buildMapGeometry، وworld.js بيشيل تفاصيل واجهتها كلها
     على أساس إن interiors هيبني هيكلها. لو interiors بنت قبل كده (قبل ما الليستة تتحدد) كانت
     بتقع على fallback أقرب ٥ مبانٍ، فـ٣٥ بيت بيفضلوا صناديق فاضية بلا شبابيك ولا باب ولا حيطة.
     النداء ده متزامن، بعد ما الليستة والصناديق وworldMeshes جاهزين، وقبل أي متابعة async —
     وworldart بيبني على fetch فمستحيل يسبقه. */
  try {
    const I = get('interiors');
    if (I && I.dressTownNow) I.dressTownNow(ctx);
  } catch (e) { try { console.warn('[world] interiors reddress:', e && e.message || e); } catch (x) {} }
  /* ٩٢٢: نقل السبان اتشال من مسار التحميل. الخريطة بتختار variant 4 افتراضيًا وسبانه بيعدّي
     كل اختبارات الخلوص، والنقل كان مش مستقر (تحميلين لنفس البيلد على variant 1 أدّوا لسبانين
     بينهم ٢٫٨م، والتاني لزق في كلاتر على ٠٫٢م). الدالة snapSpawnsToOpen فضلت مصدّرة
     كأداة قياس (probe) — مفيش نداء ليها في مسار التحميل. */
  if (typeof window !== 'undefined') {
    const th = ctx.townHouses || [];
    /* ٩٢٧: هوية الخريطة المحمّلة بتتكتب هنا، في المكان اللي بيعرف الـid فعلاً.
       __WORLDART.stats().map مكانتش دليل: بترجع اختيار المنيو من localStorage وبترجع
       الحرف 'map_arena_yard' لو مفيش حاجة — fallback شكله قياس، وضيّع نص ساعة في مقارنة صفحتين.
       من دلوقتي: __MAPLOADED.id + variant + houses، وfallback بيبقى null مش اسم خريطة. */
    /* ٩٣٠: العدّاد بيتحسب من الهياكل المبنيّة فعلاً (interiors.townParts)، مش من علم
       b.dressed. على variant 4 العلم قال ٣٩ والهندسة كان فيها ٥ بيوت — العدّاد اللي بيكدب
       على الهندسة أسوأ من مفيش عدّاد. */
    let built = 0;
    try { const I = get('interiors'); const tp = (I && I.townParts) ? I.townParts() : []; built = tp.length; } catch (e) {}
    window.__MAPLOADED = { id: String(id), variant: (ctx.mapVariant == null ? null : ctx.mapVariant),
      scale: (ctx.mapScale == null ? null : ctx.mapScale), houses: th.length, shells: built };
    /* ٩٣٣: العدّاد حيّ مش لقطة وقت التحميل — بيقرا الهياكل المبنيّة لحظة السؤال، عشان
       العلم والهندسة مايقدروش يتناقضوا تاني لو حصل بناء بعد التحميل. */
    window.__TOWN_SHELLS = {};
    try {
      Object.defineProperty(window.__TOWN_SHELLS, 'want', { get: () => th.length, enumerable: true });
      Object.defineProperty(window.__TOWN_SHELLS, 'dressed', { get: () => { try { const I = get('interiors'); return (I && I.townParts) ? I.townParts().length : 0; } catch (e) { return 0; } }, enumerable: true });
      Object.defineProperty(window.__TOWN_SHELLS, 'by', { get: () => 'interiors.townParts()', enumerable: true });
      /* الدالة دي للقياس: قيم عادية (data) — الـgetters بتضيع لو حد عمل structured clone
         للكائن، فكانت بتقرا ٠ وهي ٣٩. */
      window.__TOWN_SHELLS.now = () => { let n = 0; try { const I = get('interiors'); n = (I && I.townParts) ? I.townParts().length : 0; } catch (e) {} return { want: th.length, dressed: n }; };
    } catch (e) { window.__TOWN_SHELLS = { want: th.length, dressed: built, by: 'interiors.townParts()' }; }
    if (th.length && built < th.length) {
      try { console.warn('[world] town shells: ' + built + '/' + th.length + ' — ' + (th.length - built) + ' بيت بلا هيكل'); } catch (e) {}
    }
  }
  return { json: j, BND: g.BND, groundMat: g.groundMat, url };
}

export function clearMapGeometry(ctx) {
  // ٩٠٠: نمرّة الخريطة — perf بيشوفها وبيفكّي دفعاته القديمة (كانت بتفضل عايمة في المشهد)
  ctx.mapEpoch = (ctx.mapEpoch || 0) + 1;
  for (const m of ctx.worldMeshes) { ctx.scene.remove(m); if (m.geometry) m.geometry.dispose(); }
  for (const m of (ctx.boulderMeshes || [])) { ctx.scene.remove(m); if (m.geometry) m.geometry.dispose(); }
  ctx.worldMeshes.length = 0; ctx.boxes.length = 0; if (ctx.boulderMeshes) ctx.boulderMeshes.length = 0;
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

/* ٩١١: أبواب interiors (والعربيات واللوت) بتتدفع في worldMeshes بعد الـpass الأول — بنلبّسها هنا. */
try { if (EV && EV.MAP_LOADED) on(EV.MAP_LOADED, () => { setTimeout(() => { try { dressLateMeshes(); } catch (e) {} }, 0); }); } catch (e) { /* ignore */ }

// src/modules/character.js — شخصية اللاعب/البوتات (assets-character + assets-anims)
// ---------------------------------------------------------------------------
// ملف واحد char_saqr_base.glb (النسخة اللي فيها ١٨ كليب أنيميشن) + ٢٠ تنويعة ألوان.
// الألوان بتتحط على material.color فوق التكستشرات الأصلية (baseColorFactor).
//   preload()            -> يحمّل الملف والتنويعات مرة واحدة
//   variants()           -> قائمة التنويعات
//   make(i, opts)        -> THREE.Group لتنويعة رقم i (مقاسها ١.٧٥م) + ميكسر
//   update(dt)           -> يحرّك الميكسرات ويبدّل idle/walk/run حسب حركة المجموعة
//   play(obj, name)      -> يشغّل كليب بالاسم (idle/walk/run/aim/fire/death/...)
//   applyVariant(obj, v) -> يلوّن موديل موجود
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { clone as skeletonClone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import * as chargear from './chargear.js';
import { emit, on, register } from '../shared.js';

const DIR = 'assets/chars/';
// الميش الوحيد للجندي (٨ بريميتيف، فيه شريط الفريق) + الكليبات من ملف الأنيميشن.
// العشرين تنويعة بقوا نسخ من الميش ده بتكستشرات العائلة + التلوين من variants.json،
// بدل عشرين GLB كل واحد فيهم نفس الـBIN بالحرف (كان ١٠.٧ ميجا و١٨٠ ريكوست).
const BODY_FILE = DIR + 'humanoid/variants/char_01.glb';
const BODY_FALLBACK = DIR + 'humanoid/char_rocketbox.glb';
const ANIMS_FILE = DIR + 'humanoid/char_rocketbox_anims.glb';
const ANIMS_FALLBACK = DIR + 'char_saqr_base_anims.glb';
const TEX_DIR = DIR + 'humanoid/tex/';
const FAM_DIR = { desert: '', olive: 'olive/', urban: 'urban/', black: 'urban/', night: 'night/' };
const TINT_KEYS = ['shemagh', 'jacket', 'pants', 'litham'];

let base = null;          // THREE.Group الأصلي (كليب سورس)
let clips = [];           // كليبات الأنيميشن
let BONE_INDEX = {};      // اسم العظمة -> ترتيبها في السكلتون (للعتاد)
const varScenes = new Map(); // id -> THREE.Group (تنويعة مستقلة)
// ألوان الملابس اللي مش في variants.json — قيم ثابتة من نفس عائلة ألوان الجيش
const VAR_FALLBACK = { white: '#E9E9E9', iris: '#4A3626', pupil: '#0A0A0A',
  boots: '#4A3C30', gloves: '#3A3530', strap: '#8B7B5D', buckle: '#A98B4E',
  shirt: '#9AA08A', jacket: '#B4B49A', pants: '#A8A88E', vest: '#8E9478',
  pouch: '#9C9C82', cap: '#8E9478', beard: '#2A2118', team: '#1F6FE0' };
// تلوين التنويعة: عوامل baseColorFactor في ملفات الـGLB وصلت صفر تقريبًا فالموديل بيطلع أسود.
// بنرمي الألوان من variants.json على المواد بنفس الاسم (التكستشرات فاتحة = تفاصيل بس).
// السكن (صحراوي/ليلي/مدينة): كل سكن بيغيّر تلوين المواد على نفس الجسم + تكستشرات العائلة.
function skinOf(v, skinId) {
  if (!v) return { family: 'desert', tint: {}, colors: {} };
  const s = v.skins || null;
  if (s && skinId && s[skinId]) return s[skinId];
  if (s && s.desert) return s.desert;
  return { family: v.family, tint: v.tint, colors: v.colors || {} };
}
export function skinIds(v) { return v && v.skins ? Object.keys(v.skins) : ['desert']; }

export function paintVariant(sc, v, skinId) {
  if (!sc || !v) return sc;
  const sk = skinOf(v, skinId);
  const cols = sk.colors || {};
  const tintAll = sk.tint || {};
  sc.traverse(o => {
    if (!o.isMesh || !o.material) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    const out = mats.map(m => {
      const key = (m.name || '').toLowerCase();
      if (key === 'mil_team') { const c = m.clone(); c.color = new THREE.Color(v.team_color || '#1F6FE0'); c.needsUpdate = true; return c; }
      if (key === 'skin' || key === 'face') return m;
      if (key.startsWith('mil_')) {                 // albedo lives in the texture; tint carries the skin factor
        const t = tintAll[key];
        if (!Array.isArray(t)) return m;
        const c = m.clone(); c.color = new THREE.Color(t[0], t[1], t[2]); c.needsUpdate = true; return c;
      }
      let hex = cols[key] || VAR_FALLBACK[key];
      if (!hex && key === 'team' && v.team_color) hex = v.team_color;
      if (!hex) hex = '#9A9A82';
      const tint = tintAll[key];
      if (Array.isArray(tint)) {
        const base = new THREE.Color(hex);
        hex = base.multiply(new THREE.Color(tint[0], tint[1], tint[2])).getHexString();
        hex = '#' + hex;
      }
      const c = m.clone();
      c.color = new THREE.Color(hex);
      c.needsUpdate = true;
      return c;
    });
    o.material = Array.isArray(o.material) ? out : out[0];
  });
  return sc;
}
let variantsList = [];
let loading = null;
let baseHeight = 1.75;
const rigs = [];          // { root, mixer, actions, cur, last }

function measure(obj) {
  const b = new THREE.Box3().setFromObject(obj);
  const h = b.max.y - b.min.y;
  return h > 0.1 ? h : 1.75;
}

export function preload() {
  if (loading) return loading;
  const gl = new GLTFLoader();
  const loadBody = () => new Promise((res, rej) => gl.load(BODY_FILE, g => res(g), undefined, () => {
    gl.load(BODY_FALLBACK, g => res(g), undefined, rej);
  }));
  // الكليبات بس من ملف الأنيميشن — الميش بتاعه مش مستخدم
  const loadAnims = () => new Promise((res) => gl.load(ANIMS_FILE, g => res(g), undefined, () => {
    gl.load(ANIMS_FALLBACK, g => res(g), undefined, () => res(null));
  }));
  loading = Promise.all([
    loadBody(),
    loadAnims(),
    fetch(DIR + 'variants.json').then(r => r.json()).catch(() => ({ variants: [] })),
  ]).then(([gltf, anims, json]) => {
    base = gltf.scene || gltf.scenes[0];
    clips = (anims && anims.animations) || gltf.animations || [];
    // ملف الأنيميشن بناخد منه الكليبات بس — ميشه وتكستشراته بتترمي (الكليبات بتتربط بالاسم مش بالكائن)
    if (anims && anims.scene && anims.scene !== base) disposeScene(anims.scene);
    baseHeight = measure(base);
    // البوت نفسه (الكابسولة) هي اللي بترمي الظل، فالجلد ما يرميش ظل تاني (توفير draw calls)
    base.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; o.frustumCulled = false; } });
    let sk0 = null;
    base.traverse(o => { if (!sk0 && o.isSkinnedMesh && o.skeleton) sk0 = o.skeleton; });
    if (sk0) sk0.bones.forEach((b, i) => { if (b && b.name) BONE_INDEX[b.name] = i; });
    variantsList = (json && json.variants) || [];
    let built = 0;
    try { built = buildVariants(); } catch (e) { console.warn('[character] buildVariants', e); }
    return { ok: true, height: baseHeight, variants: variantsList.length, clips: clips.length, built };
  }).catch(e => {
    console.warn('[character] preload failed', e);
    return { ok: false, error: String(e && e.message || e) };
  });
  return loading;
}

// تكستشرات العائلات: تتقرا مرة واحدة لكل (عائلة، مادة) وتتشارك بين كل التنويعات.
// desert مش محتاجة تحميل — الميش الأساسي شايل تكستشراتها.
const famTex = new Map();
const texLoader = new THREE.TextureLoader();

function familyOf(v) {
  const f = v && v.family;
  if (typeof f === 'string' && FAM_DIR[f] !== undefined) return FAM_DIR[f];
  const n = parseInt(String((v && v.id) || '').replace(/\D+/g, ''), 10) || 0;
  return n >= 11 ? 'urban/' : n >= 6 ? 'olive/' : '';
}

function familyTexture(dir, file) {
  const key = dir + file;
  if (famTex.has(key)) return famTex.get(key);
  const t = texLoader.load(TEX_DIR + key);
  t.colorSpace = THREE.SRGBColorSpace;
  t.flipY = false;                       // glTF UVs
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  famTex.set(key, t);
  return t;
}

// بدل ما نحمّل GLB لكل تنويعة: نفس الميش، وتكستشرات العائلة على المواد الملوّنة بس
// (الراس والنورمال ماب مشتركة بين كل العائلات فمش بنلمسها).
const FAM_SLOT = { mil_body: 'mil_body_base.jpg', mil_helmet: 'mil_helmet_base.jpg', mil_equip: 'mil_equip_base.jpg' };
// تكستشر وش نضيف (بشرة) بدل atlas الوش الفوتوغرافي اللي الـUVs مش متطابقة معاه
const HEAD_TEX = TEX_DIR + 'face_clean.jpg';
let headTex = null;

function applyCleanHead(sc) {
  if (!headTex) { headTex = texLoader.load(HEAD_TEX); headTex.colorSpace = THREE.SRGBColorSpace; headTex.flipY = false; }
  sc.traverse(o => {
    if (!o.isMesh || !o.material) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    const out = mats.map(m => {
      if (!m || (m.name || '').toLowerCase() !== 'mil_head') return m;
      const c = m.clone(); c.map = headTex; c.needsUpdate = true; return c;
    });
    o.material = Array.isArray(o.material) ? out : out[0];
  });
  return sc;
}

function swapFamilyTextures(sc, v, skinId) {
  const dir = FAM_DIR[skinOf(v, skinId).family];
  if (dir === undefined) return sc;
  if (!dir) return sc;                   // desert = تكستشرات الميش نفسه
  sc.traverse(o => {
    if (!o.isMesh || !o.material) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    const out = mats.map(m => {
      const file = m && FAM_SLOT[(m.name || '').toLowerCase()];
      if (!file || !m.map) return m;
      const c = m.clone();
      c.map = familyTexture(dir, file);
      c.needsUpdate = true;
      return c;
    });
    o.material = Array.isArray(o.material) ? out : out[0];
  });
  return sc;
}

// العشرين تنويعة بتتبني من الميش الواحد (٠.٦ مللي لكل واحدة) بدل ما تتحمّل من الشبكة.
function buildVariants() {
  if (!base || !variantsList.length) return 0;
  const t0 = nowMs();
  let n = 0;
  for (const v of variantsList) {
    if (!v || varScenes.has(v.id)) continue;
    const sc = skeletonClone(base);
    sc.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; o.frustumCulled = false; } });
    paintVariant(sc, v);
    swapFamilyTextures(sc, v);
    healMaplessParts(sc);
    applyHeadFlags(sc, v);
    fixNormals(sc);
    sc.userData.bodyH = baseHeight;   // طول الجسم لوحده (من غير العتاد اللي بيتعلق بعدين)
    varScenes.set(v.id, sc);
    n++;
  }
  try { window.__CHARVARS = { total: variantsList.length, loaded: varScenes.size, builtMs: Math.round(nowMs() - t0) }; } catch (e) {}
  return n;
}

/* ٧٦٠: char_rocketbox_7 جاي من الـGLB بمادة لون صريح #b03426 ومن غير map،
   فبيبان أحمر/وردي على ضهر اللاعب تحت شمس الصحرا. بناخد مادة جزء rocketbox تاني
   عنده تكستشر عشان يلبس نفس شكل باقي الأجزاء. مفيش جزء تاني بيتمس. */
const BROKEN_HEX = 0xb03426;
function healMaplessParts(sc) {
  if (!sc || !sc.traverse) return 0;
  let donor = null;
  sc.traverse(o => {
    if (donor || !o.isMesh || !o.material) return;
    const m = Array.isArray(o.material) ? o.material[0] : o.material;
    if (m && m.map && /rocketbox/i.test(o.name || '')) donor = m;
  });
  if (!donor) return 0;
  let n = 0;
  sc.traverse(o => {
    if (!o.isMesh || !o.material) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    let hit = false;
    const out = mats.map(m => {
      if (!m) return m;
      const hex = (m.color && typeof m.color.getHex === 'function') ? m.color.getHex() : null;
      const broken = /rocketbox_?7/i.test(o.name || '') || hex === BROKEN_HEX;
      if (!broken || m.map) return m;
      const c = donor.clone();
      c.name = m.name || c.name;
      c.needsUpdate = true;
      hit = true; n++;
      return c;
    });
    if (hit) o.material = Array.isArray(o.material) ? out : out[0];
  });
  return n;
}

function disposeScene(sc) {
  if (!sc) return;
  sc.traverse(o => {
    if (!o.isMesh) return;
    if (o.geometry) o.geometry.dispose();
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of mats) {
      if (!m) continue;
      for (const k of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'aoMap', 'emissiveMap']) {
        if (m[k] && m[k].dispose) m[k].dispose();
      }
      m.dispose();
    }
  });
}

function nowMs() {
  try { return (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now(); } catch (e) { return Date.now(); }
}

export function variants() { return variantsList; }
export function variantsLoaded() { return varScenes.size; }
export function variantLoaded(id) { return varScenes.has(id); }
export function ready() { return !!base; }
export function clipNames() { return clips.map(c => c.name); }
export function randomIndex() { return variantsList.length ? Math.floor(Math.random() * variantsList.length) : 0; }

export function applyVariant(root, v) {
  if (!root || !v) return root;
  root.traverse(o => {
    if (!o.isMesh || !o.material) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    const out = mats.map(m => {
      const key = (m.name || '').toLowerCase();
      const hit = TINT_KEYS.find(k => key.indexOf(k) >= 0);
      if (!hit || !v[hit]) return m;
      const c = m.clone();
      c.color = new THREE.Color(v[hit]);
      c.needsUpdate = true;
      return c;
    });
    o.material = Array.isArray(o.material) ? out : out[0];
  });
  return root;
}

// دمج أجزاء الشخصية (١١ مادة) في SkinnedMesh واحد بألوان vertex — -١٠ draw calls لكل بوت
function mergeSkinned(root) {
  const parts = [];
  root.traverse(o => { if (o.isSkinnedMesh && o.geometry) parts.push(o); });
  if (parts.length < 2) return root;
  const skel = parts[0].skeleton;
  const bones = skel && skel.bones ? skel.bones : null;
  // كل جزء عنده كائن Skeleton خاص بيه بس العظام نفسها مشتركة — نتحقق من العظام مش من الكائن
  const sameRig = !!bones && parts.every(p => p.skeleton && p.skeleton.bones && p.skeleton.bones.length === bones.length && p.skeleton.bones.every((b, i) => b === bones[i]));
  if (!sameRig) { root.userData.mergeSkip = 'rig'; return root; }
  const geos = [];
  for (const p of parts) {
    const g = p.geometry.clone();
    g.morphAttributes = {};
    const n = g.attributes.position.count;
    if (!g.attributes.normal) g.computeVertexNormals();
    // نوحّد السمات: mergeGeometries بيرجع null لو مجموعة السمات مختلفة
    for (const k of Object.keys(g.attributes)) {
      if (!['position', 'normal', 'uv', 'skinIndex', 'skinWeight', 'color'].includes(k)) g.deleteAttribute(k);
    }
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    if (!g.attributes.skinIndex || !g.attributes.skinWeight) { for (const x of geos) x.dispose(); root.userData.mergeSkip = 'skinattrs'; return root; }
    g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(new Uint16Array(g.attributes.skinIndex.array), 4));
    g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.skinWeight.array), 4));
    const col = new Float32Array(n * 3);
    const mats = Array.isArray(p.material) ? p.material : [p.material];
    const c = (mats[0] && mats[0].color) || new THREE.Color(0xffffff);
    for (let i = 0; i < n; i++) { col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.clearGroups();
    geos.push(g);
  }
  let merged = null;
  try { merged = mergeGeometries(geos, false); } catch (e) { merged = null; }
  for (const g of geos) if (g !== merged) g.dispose();
  if (!merged) { root.userData.mergeSkip = 'merge'; console.warn('mergeSkinned: mergeGeometries returned null, keeping original parts'); return root; }
  root.userData.diag = parts.map(p => ({ par: (p.parent && (p.parent.name || p.parent.type)), pos: p.position.toArray(), bm: p.bindMatrix.elements.slice(12, 15), bmi: p.bindMatrixInverse.elements.slice(12, 15), n: p.geometry.attributes.position.count, si: p.geometry.attributes.skinIndex.array.constructor.name, mode: p.bindMode }));
  const sk = new THREE.SkinnedMesh(merged, new THREE.MeshLambertMaterial({ vertexColors: true }));
  const parent = parts[0].parent || root;
  sk.bindMode = parts[0].bindMode || 'attached';
  parent.add(sk);
  try { sk.bind(skel, parts[0].bindMatrix); } catch (e) {}
  sk.frustumCulled = false; sk.castShadow = true; sk.receiveShadow = true;
  for (const p of parts) { if (p.parent) p.parent.remove(p); }
  root.userData.merged = true;
  root.userData.mergedCount = parts.length;
  return root;
}

function findRig(root) {
  for (let i = 0; i < rigs.length; i++) if (rigs[i].root === root) return rigs[i];
  return null;
}

export function play(obj, name, fade) {
  const rig = findRig(obj);
  if (!rig) return null;
  return playRig(rig, name, fade);
}

function playRig(rig, name, fade) {
  const next = rig.actions[name];
  if (!next || rig.cur === name) return null;
  const prev = rig.actions[rig.cur];
  next.reset();
  next.setEffectiveTimeScale(1);
  next.setEffectiveWeight(1);
  next.play();
  if (prev && prev !== next) {
    const f = fade === undefined ? 0.18 : fade;
    if (f > 0) { try { prev.crossFadeTo(next, f, false); } catch (e) { prev.stop(); } }
    else prev.stop();
  }
  rig.cur = name;
  return name;
}

// GLB normalizes stored as UNSIGNED_BYTE: WebGL maps them to [0..1] not [-1..1],
// so every normal points one way and the body shades black. Convert to float here.
function fixNormals(root) {
  root.traverse(o => {
    if (!o.isMesh || !o.geometry) return;
    const g = o.geometry, na = g.attributes.normal;
    if (!na || !(na.array instanceof Uint8Array)) return;
    const a = na.array, f = new Float32Array(a.length);
    for (let i = 0; i < a.length; i++) f[i] = (a[i] / 255) * 2 - 1;
    g.setAttribute('normal', new THREE.BufferAttribute(f, 3));
    g.attributes.normal.needsUpdate = true;
  });
  return root;
}


// ظل تلامس: بلوب ناعم تحت القدمين، مش معتمد على زاوية الشمس.
let _blobTex = null;
function blobTex() {
  if (_blobTex) return _blobTex;
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  const rg = g.createRadialGradient(64, 64, 6, 64, 64, 62);
  rg.addColorStop(0, 'rgba(28,22,14,0.55)');
  rg.addColorStop(0.55, 'rgba(28,22,14,0.26)');
  rg.addColorStop(1, 'rgba(28,22,14,0)');
  g.fillStyle = rg; g.beginPath(); g.arc(64, 64, 62, 0, Math.PI * 2); g.fill();
  _blobTex = new THREE.CanvasTexture(c);
  return _blobTex;
}
function addBlob(root, s) {
  if (!root || root.userData.blob) return;
  const k = 1 / (s || 1);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1),
    new THREE.MeshBasicMaterial({ map: blobTex(), transparent: true, depthWrite: false, opacity: 0.9 }));
  m.rotation.x = -Math.PI / 2;
  m.position.y = 0.02 * k;
  m.scale.setScalar(k);
  m.renderOrder = 3;
  m.frustumCulled = false;
  const _wv = new THREE.Vector3();
  m.onBeforeRender = () => {
    root.getWorldPosition(_wv);
    m.material.opacity = _wv.y > 0.35 ? 0 : 0.9;
  };
  root.add(m);
  root.userData.blob = m;
}

// ---------- غطا الراس: بريميتيفات ميش الجسم ----------
// الخوذة والقناع والنظارة كل واحد بريميتيف لوحده، فبنقدر نخفي اللي مش من طقم الشخصية.
// قبل كده العشرين كانوا كلهم بنفس الخوذة ونفس القناع الأسود، وده أكبر سبب إن الشكل متكرر.
const HEAD_HIDE = {
  helmet:         { helmet: false, mask: false, goggles: false },
  helmet_bare:    { helmet: false, mask: true,  goggles: true  },
  cap:            { helmet: true,  mask: true,  goggles: true  },
  boonie:         { helmet: true,  mask: true,  goggles: true  },
  beret:          { helmet: true,  mask: true,  goggles: true  },
  turban:         { helmet: true,  mask: true,  goggles: true  },
  shemagh:        { helmet: true,  mask: true,  goggles: true  },
  shemagh_litham: { helmet: true,  mask: true,  goggles: true  },
  balaclava:      { helmet: true,  mask: true,  goggles: true  },
  halfmask:       { helmet: true,  mask: true,  goggles: true  },
  visor:          { helmet: false, mask: true,  goggles: true  },
};

function applyHeadFlags(sc, v) {
  const h = HEAD_HIDE[(v && v.head) || 'helmet'] || HEAD_HIDE.helmet;
  const covered = !!(v && v.cover && v.cover !== 'none');
  sc.traverse(o => {
    if (!o.isMesh || !o.material) return;
    const key = (o.material.name || '').toLowerCase();
    if (key === 'mil_helmet' && h.helmet) o.visible = false;
    if (key === 'mil_mask' && (h.mask || covered)) o.visible = false;
    if (key === 'mil_goggles' && (h.goggles || covered)) o.visible = false;
  });
  return sc;
}

// ---------- العتاد الإضافي ----------
// جيومتري واحد لكل (تنويعة، سكن) بيتشارك بين كل نسخ الشخصية، وبيتعلّق على الـrig
// كـSkinnedMesh واحد بأوزان صلبة (كل رأس ليه عظمة واحدة بوزن ١). الأنيميشن بيمشي
// على العتاد زي الجسم بالحرف، من غير أي إعادة تارجت، والدرا كول +٢ للشخصية.
const gearCache = new Map();
const gearMat = new THREE.MeshLambertMaterial({ vertexColors: true, color: 0xffffff });
let gearBuilt = 0;

function gearFor(v, skinId) {
  const key = v.id + '|' + skinId;
  if (gearCache.has(key)) return gearCache.get(key);
  let g = null;
  try { g = chargear.build(v, skinId, BONE_INDEX); } catch (e) { g = null; console.warn('[character] gear build', e); }
  gearCache.set(key, g);
  if (g) gearBuilt++;
  return g;
}

export function gearStats() { return { built: gearBuilt, cached: gearCache.size }; }

function attachGear(root, v, skinId) {
  if (!v) return null;
  const built = gearFor(v, skinId);
  if (!built || !built.geometry) return null;
  let body = null;
  root.traverse(o => { if (!body && o.isSkinnedMesh && o.skeleton && o.geometry && o.geometry.attributes.skinWeight) body = o; });
  if (!body || !body.skeleton) return null;
  let material = gearMat;
  if (built.teamGroup >= 0) {
    const tm = gearMat.clone();
    tm.color = new THREE.Color(v.team_color || '#1F6FE0');
    material = [gearMat, tm];
  }
  const mesh = new THREE.SkinnedMesh(built.geometry, material);
  mesh.bindMode = body.bindMode || 'attached';
  try { mesh.bind(body.skeleton, body.bindMatrix); } catch (e) {}
  mesh.frustumCulled = false;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.userData.gear = true;
  mesh.userData.gearTeam = built.teamGroup >= 0;
  (body.parent || root).add(mesh);
  return mesh;
}

// لون الفريق وقت اللعب (البوتات بتتبدّل فرقها) — بيغطي شريط الجسم وقطع العتاد
// كان بيغطي شريط الجسم بس، فكان شريط الدراع في العتاد بيفضل بلون التنويعة.
/* ---------- 414: العتاد اللي بيتلبس بيبان على الموديل ---------- */
// الخوذة والسترة والشنطة والطاسة والتمويه اللي اللاعب لابسهم فعلاً (من lootinv)
// بيترسموا على الموديل: لون المستوى ١ رمادي / ٢ بنفسجي / ٣ دهبي.
// بيتعلّقوا على العظام (head / chest) عشان يتحركوا مع الأنيميشن، ولو العظام مش موجودة
// بيرجعوا على جذر الموديل بارتفاع محسوب من طول الجسم.
export const GAME_GEAR_COLORS = { 1: 0x8d8d8d, 2: 0x9b6bff, 3: 0xe8c060 };

function gearBones(root) {
  let sk = null;
  root.traverse(o => { if (!sk && o.isSkinnedMesh && o.skeleton) sk = o.skeleton; });
  const by = {};
  if (sk && sk.bones) {
    for (const b of sk.bones) {
      const n = String(b.name || '').toLowerCase();
      if (!by.head && /head/.test(n) && !/end|top|jaw|eye|neck/.test(n)) by.head = b;
      if (!by.chest && /(spine.?0?[2-3]|upperchest|chest|torso|ribcage)/.test(n)) by.chest = b;
      if (!by.hips && /(pelvis|hips|root|spine.?0?1)/.test(n)) by.hips = b;
    }
  }
  return by;
}

// بترجع عدد القطع اللي اتحطت. آمنة: لو حصل أي خطأ بترجع ٠ ومابتكسرش اللعبة.
// القطع بتتحسب بمتر في فضاء العالم وبعدين بتتعلّق بالعظمة بـattach (بتحوّل الإحداثيات
// لوحدها)، فبتفضل في مكانها الصح على الجسم وبتتحرك مع الأنيميشن.
export function attachGearVisual(root, gear) {
  if (!root) return 0;
  const old = root.userData && root.userData.gameGear;
  if (old && old.parent) old.parent.remove(old);
  if (root.userData) root.userData.gameGear = null;
  const g = gear || {};
  const hl = (g.helmet && g.helmet.lvl) | 0;
  const vl = (g.vest && g.vest.lvl) | 0;
  const pack = g.backpack | 0;
  if (!hl && !vl && !pack && !g.ghillie && !g.pan) return 0;
  let n = 0;
  try {
    const bones = gearBones(root);
    const H = root.userData.bodyH || 1.75;          // طول الجسم بالمتر
    const s = (root.scale && root.scale.y) || 1;   // تكبير الموديل
    root.updateMatrixWorld(true);
    const grp = new THREE.Group();
    grp.name = 'game-gear';
    const lam = c => new THREE.MeshLambertMaterial({ color: c });
    const at = (my, mz) => root.localToWorld(new THREE.Vector3(0, my / s, (mz || 0) / s));
    // mesh جاهز بمقاسه بالمتر → بيتحط في العالم عند النقطة → بيتعلّق بالعظمة
    const put = (bone, mesh, my, mz) => {
      mesh.position.copy(at(my, mz));
      mesh.rotation.copy(root.rotation);
      mesh.updateMatrixWorld(true);        // attach بيقرا matrixWorld — لازم تكون محدّثة
      (bone || root).attach(mesh);
      mesh.castShadow = false; mesh.receiveShadow = false;
      n++;
      return mesh;
    };
    const headP = bones.head || null, chestP = bones.chest || bones.hips || null;

    if (hl) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.135, 16, 12), lam(GAME_GEAR_COLORS[hl] || 0x8d8d8d));
      m.scale.set(1, 0.80, 1.08);
      put(headP, m, H * 0.912, 0.005);
    }
    if (vl) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.375, 0.40, 0.24), lam(GAME_GEAR_COLORS[vl] || 0x8d8d8d));
      put(chestP, m, H * 0.665, 0);
    }
    if (pack) {
      const w = [0.32, 0.36, 0.40][pack - 1] || 0.34;
      const h = [0.34, 0.40, 0.46][pack - 1] || 0.36;
      const d = [0.16, 0.19, 0.22][pack - 1] || 0.16;
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), lam(0x6b4f2a));
      put(chestP, m, H * 0.66, -0.17);
    }
    if (g.pan) {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.03, 16), lam(0x9e9e9e));
      m.rotation.x = Math.PI / 2;
      put(chestP, m, H * 0.56, -0.20);
    }
    if (g.ghillie) {
      // خيوط تمويه على الكتفين والظهر — بتتقري من بعيد كإن اللاعب شجرة صغيرة
      const gm = new THREE.MeshLambertMaterial({ color: 0x3f5a2f });
      // [إزاحة جانبية بالمتر، ارتفاع كنسبة من طول الجسم، إزاحة خلفية، ميل]
      const seeds = [[-0.15, 0.80, 0.02, -0.3], [0.15, 0.80, 0.02, 0.3], [-0.13, 0.74, -0.10, -0.25],
                     [0.13, 0.74, -0.10, 0.25], [0, 0.90, -0.06, 0], [0, 0.64, -0.14, 0.15]];
      for (const [x, fy, mz, rot] of seeds) {
        const m = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.07, 0.22), gm);
        m.rotation.z = rot;
        m.position.copy(at(H * fy, mz)).add(new THREE.Vector3(x, 0, 0));
        m.updateMatrixWorld(true);
        (chestP || root).attach(m);
        m.castShadow = false; m.receiveShadow = false;
        n++;
      }
    }
    if (root.userData) root.userData.gameGear = grp;
    if (grp.children.length) root.add(grp);
  } catch (e) { console.warn('[character] attachGearVisual', e); }
  return n;
}

// لون الفريق وقت اللعب (البوتات بتتبدّل فرقها) — بيغطي شريط الجسم وقطع العتاد
// كان بيغطي شريط الجسم بس، فكان شريط الدراع في العتاد بيفضل بلون التنويعة.
export function setTeam(root, hex) {
  if (!root) return;
  const col = new THREE.Color(hex);
  root.traverse(o => {
    if (!o.isMesh || !o.material) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    if (o.userData && o.userData.gearTeam) {
      const outT = mats.map(m => { if (!m || !m.color) return m; const c = m.clone(); c.color = col.clone(); c.needsUpdate = true; return c; });
      o.material = Array.isArray(o.material) ? outT : outT[0];
      return;
    }
    const out = mats.map(m => {
      if (!m || !/team/i.test(m.name || '')) return m;
      const c = m.clone();
      c.color = col.clone();
      c.needsUpdate = true;
      return c;
    });
    o.material = Array.isArray(o.material) ? out : out[0];
  });
}

// قشرة وش: نسخة مكبّرة شعاعيًا من ميش الراس نفسه، بلون قماش — بتتبع شكل الراس بالظبط
// (أغطية مصنوعة من صناديق كانت بتطلع صناديق سودة عايمة).
// القشرة بتغطي الجزء اللي تحت خط العين بس — العين والحاجب والجبهة بيفضلوا بشرة
// حقيقية ظاهرة. قبل كده كانت بتغطي الراس كله وتخفي الميش، فالوش كان بيبقى بقعة سودة.
const EYE_LINE = 1.622;
const FACE_SHELL = {
  balaclava: { y: EYE_LINE, lens: 1 },
  halfmask:  { y: EYE_LINE, lens: 1 },
  visor:     { y: EYE_LINE, lens: 1 },
};

function keepBelow(g, cutY) {
  const pos = g.attributes.position, idx = g.index;
  if (!idx) return;
  const keep = [];
  for (let i = 0; i < idx.count; i += 3) {
    const a = idx.getX(i), b = idx.getX(i + 1), c = idx.getX(i + 2);
    if (pos.getY(a) <= cutY && pos.getY(b) <= cutY && pos.getY(c) <= cutY) keep.push(a, b, c);
  }
  g.setIndex(keep);
}

function addFaceShell(sc, v) {
  const cfg = v && FACE_SHELL[v.cover];
  if (!cfg) return;
  let head = null;
  sc.traverse(o => { if (!head && o.isSkinnedMesh && o.material && (o.material.name || '').toLowerCase() === 'mil_head') head = o; });
  if (!head || !head.geometry) return;
  const g = head.geometry.clone();
  const pos = g.attributes.position;
  const k = 1.055, cy = 1.615, cz = 0.0;
  for (let i = 0; i < pos.count; i++) {
    pos.setXYZ(i, pos.getX(i) * k, cy + (pos.getY(i) - cy) * k, cz + (pos.getZ(i) - cz) * k);
  }
  pos.needsUpdate = true;
  if (cfg.y < 2) keepBelow(g, cfg.y);
  if (!g.index || g.index.count === 0) { g.dispose(); return; }
  const m = new THREE.MeshLambertMaterial({ color: new THREE.Color(0x1a1e23) });
  m.name = 'mil_faceshell';
  const mesh = new THREE.SkinnedMesh(g, m);
  try { mesh.bind(head.skeleton, head.bindMatrix); } catch (e) {}
  mesh.frustumCulled = false;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  (head.parent || sc).add(mesh);
  // الراس الأصلية بتفضل ظاهرة (بشرة + عينين + حواجب). القشرة بتغطي الجزء السفلي بس.
}

const paintedCache = new Map();
function paintedScene(v, skinId) {
  if (!v) return null;
  const key = v.id + '|' + skinId;
  if (paintedCache.has(key)) return paintedCache.get(key);
  const vScene = varScenes.get(v.id) || null;
  let sc = null;
  if (vScene) {
    try {
      sc = skeletonClone(vScene);
      paintVariant(sc, v, skinId);
      healMaplessParts(sc);
      swapFamilyTextures(sc, v, skinId);
      applyCleanHead(sc);
      addFaceShell(sc, v);
    } catch (e) { sc = null; console.warn('[character] paintedScene', e); }
  }
  paintedCache.set(key, sc);
  return sc;
}

export function make(index, opts) {
  const o = opts || {};
  if (!base) return null;
  const v = variantsList.length ? variantsList[((index | 0) % variantsList.length + variantsList.length) % variantsList.length] : null;
  const skinId = (o.skin && v && v.skins && v.skins[o.skin]) ? o.skin : ((v && v.default_skin) || 'desert');
  const vScene = (v && varScenes.get(v.id)) || null;
  // مشهد ملون واحد لكل (تنويعة، سكن) بيتعمل مرة واحدة، وكل بوت/لاعب بيعمل clone منه.
  // قبل كده كل make كانت بتعمل clone لـ~١٢ مادة، و٢٠ بوت = ~٢٤٠ مادة وبرامج شيدر زيادة على الموبايل.
  const pv = paintedScene(v, skinId);
  const root = skeletonClone(pv || vScene || base);
  const h0 = (vScene && vScene.userData.bodyH) || baseHeight;
  // الطول = المطلوب × فرق طول الشخصية (hscale)، والعرض لوحده (wscale) = بنية الجسم.
  // الاتنين في variants.json، فالفرق بين شخصية وتانية بيتشاف واقفين جانب بعض.
  const s = ((o.height || 1.75) / h0) * ((v && v.hscale) || 1);
  const w = (v && v.wscale) || 1;
  root.scale.set(s * w, s, s * w);
  if (!vScene) applyVariant(root, v);
  fixNormals(root);
  if (o.yaw !== undefined) root.rotation.y = o.yaw;
  root.userData.variant = v ? v.id : null;
  root.userData.skin = skinId;
  root.userData.bodyH = +(h0 * s).toFixed(3);
  try { attachGear(root, v, skinId); } catch (e) { console.warn('[character] gear', e); }
  // دمج الـ11 مادة اتجرب وطلع بيكسر الـskinning (البوت بيظهر كابسولة) — مرجوع لحد ما نلاقي طريقة آمنة
  // الدمج اتجرب: بينزل 88 skinned mesh لـ8 وdraw calls 297→206، بس التشوه بيطلع blob من قريب. متوقف لحد ما يتظبط
  // try { mergeSkinned(root); } catch (e) {}

  // ميكسر الأنيميشن: idle افتراضياً، والحركة بتتحدد من حركة المجموعة
  const rig = { root, mixer: null, actions: {}, cur: null, last: new THREE.Vector3().copy(root.position) };
  if (clips.length) {
    rig.mixer = new THREE.AnimationMixer(root);
    for (const c of clips) rig.actions[c.name] = rig.mixer.clipAction(c);
    rigs.push(rig);
    if (rig.actions.idle) playRig(rig, 'idle', 0);
    else if (rig.actions.walk) playRig(rig, 'walk', 0);
    // نطبّق الوضعية قبل ما make ترجّع: ريج بيستنى أول update كان بيترسم bind pose
    // (إيدين مفرودة) لأول فريم. فريم واحد صغير هنا بيحل الموضوع.
    try { rig.mixer.update(1 / 60); } catch (e) {}
  }
  root.userData.rig = rig;
  root.userData.play = (name, fade) => playRig(rig, name, fade);
  addBlob(root, s);
  registerModel(root, index, v, skinId);
  return root;
}

// تحريك كل الشخصيات: walk/run لو المجموعة بتتحرك، idle لو واقفة
// الفريم بعد الرجوع من الخلفية بيوصل صفر أو NaN أو قفزة كبيرة، و`!(dt > 0)` كان
// بيوقف كل الريجز الفريم ده — وأي موديل بيتبني فيه كان بيترسم في bind pose.
// بنحوّل أي dt غريب لخطوة آمنة بدل ما نوقف الميكسر خالص.
const MAX_STEP = 0.1;
function safeStep(dt) {
  const d = +dt;
  if (!isFinite(d) || d <= 0) return 1 / 60;
  return d > MAX_STEP ? MAX_STEP : d;
}

// ريج مالوش أي أكشن شغال بيترسم في bind pose (إيدين مفرودة). بنشوف الحالة الطبيعية
// بتشيك واحد، وبنعيد تشغيل الكليب الحالي بس لو مفيش حاجة شغالة فعلاً.
function ensureDriven(rig) {
  const cur = rig.actions[rig.cur];
  if (cur && cur.isRunning() && cur.getEffectiveWeight() > 0.001) return;
  for (const k in rig.actions) {
    const a = rig.actions[k];
    if (a && a.isRunning() && a.getEffectiveWeight() > 0.001) return;
  }
  const a = cur || rig.actions.idle || rig.actions.aim || rig.actions.walk;
  if (!a) return;
  try { a.reset(); a.setEffectiveWeight(1); a.play(); if (!rig.cur) rig.cur = a === rig.actions.idle ? 'idle' : (a === rig.actions.aim ? 'aim' : rig.cur); } catch (e) {}
}

/* ٧٦٠ (طلب علي ٣:٣١): الانبطاح والتزحلق — الموديل كان بياخد وضع القعدة بس.
   بنلف جذر الموديل حوالين محور x: ‎-١.٤٥ راديان = الجسم على بطنه (الرأس لقدام،
   مش قعدة مقلوبة)، والتزحلق ميل خفيف لورا مع نزول. الدوران حوالين نقطة القدمين
   فالارتفاع مش محتاج تعديل. */
const POSE = { prone: -1.45, slide: 0.34, slideDrop: 0.12 };
/* الكليب بيتحرّك على جذر الموديل، فلو كتبنا rotation.x في update() الميكسر بيمسحه
   في نفس الفريم (اتقاس: rotX رجع ٠ واللاعب واقف). بنكتب الوضع في onBeforeRender
   — بيتنادى بعد تحديث الميكسر وقبل الرسم بالظبط. */
function poseApply(pm) {
  const w = pm.userData.poseWant || 0;
  const node = pm.userData.poseNode || (pm.children && pm.children[0]);
  if (!node) return;
  const base = pm.userData.poseX || 0;
  node.rotation.x = base + w;
}
function posePlayer() {
  const pm = (typeof window !== 'undefined' && window.__PMODEL) ? window.__PMODEL() : null;
  const P = (typeof window !== 'undefined' && window.__PLAYER && window.__PLAYER.P) || null;
  if (!pm || !P) return;
  if (!pm.userData.poseSet) {
    pm.userData.poseSet = 1;
    // عقدة الـarmature (أول ولد) هي اللي بتتحرك عليها الكليبات — الجروب نفسه مش
    // بيتأثر بالانيميشن، فالدوران عليها بيثبت (اتقاس: rotX فضل ‎-١.٤٥ والطول ٠.٦٦م)
    const node = pm.children && pm.children[0];
    pm.userData.poseNode = node || null;
    pm.userData.poseX = (node && node.rotation.x) || 0;
    pm.userData.poseWant = 0;
  }
  poseApply(pm);
  try { window.__POSE = { n: ((window.__POSE && window.__POSE.n) || 0) + 1, want: pm.userData.poseWant, node: !!pm.userData.poseNode, rx: pm.userData.poseNode ? +pm.userData.poseNode.rotation.x.toFixed(2) : null }; } catch (e) {}
  pm.userData.poseWant = P.prone ? POSE.prone : (P.slideT > 0 ? POSE.slide : 0);
}

export function update(dt) {
  try { posePlayer(); } catch (e) {}
  if (!rigs.length) return;
  const step = safeStep(dt);
  for (let i = 0; i < rigs.length; i++) {
    const rig = rigs[i];
    if (!rig.mixer) continue;
    ensureDriven(rig);
    const p = rig.root.position;
    const d = p.distanceTo(rig.last);
    rig.last.copy(p);
    const spd = d / step;
    const want = spd > 3.4 ? 'run' : spd > 0.3 ? 'walk' : 'idle';
    if (rig.actions[want] && rig.cur !== want) playRig(rig, want, 0.16);
    else if (!rig.actions[want] && rig.cur === null) playRig(rig, 'idle', 0);
    rig.mixer.update(step);
  }
}

// إزالة شخصية من قائمة التحريك (لما البوت يختفي/يتبدّل)
export function forget(obj) {
  for (let i = rigs.length - 1; i >= 0; i--) if (rigs[i].root === obj) rigs.splice(i, 1);
  if (obj && obj.userData && obj.userData.modelId) builtModels.delete(obj.userData.modelId);
}

export const TINT = TINT_KEYS.slice();


// ---------- واجهة الأحداث للفرق التانية ----------
// character:built  →  { id, obj, index, variant, skin, reskin? }
//   بيتبعت كل ما موديل يتمرّب (بوت/لاعب) أو يتغيّر سكنه. `id` ثابت للموديل ده.
// character:skin   →  ابعت { id | obj, skin } والسكن بيتغيّر على الموديل في مكانه.
//   بيرجع يبعت character:built تاني بنفس الـid ومعاه reskin:true.
// باقي الفرق (اقتصاد/أوضاع/واجهة) بتسمع بس، مش بتلمس ملفاتي.
const builtModels = new Map();
let _modelSeq = 0;

export function modelId(obj) { return (obj && obj.userData && obj.userData.modelId) || null; }
export function modelById(id) { const r = builtModels.get(id); return r ? r.obj : null; }
export function modelSkin(id) { const r = builtModels.get(id); return r ? r.skin : null; }
export function modelList() { return [...builtModels.keys()]; }

function registerModel(obj, index, v, skin) {
  const id = 'ch-' + (++_modelSeq);
  obj.userData.modelId = id;
  builtModels.set(id, { obj, index, v, skin });
  emit('character:built', { id, obj, index, variant: v ? v.id : null, skin });
  return id;
}

// إعادة دهان موديل قائم بنفس التنويعة بسكن تاني (من غير clone جديد ومن غير عتاد مكرر)
function repaint(obj, v, skinId) {
  const drop = [];
  obj.traverse(o => {
    if (!o.isMesh) return;
    if (o.userData && o.userData.gear) drop.push(o);
    else if (o.material && (o.material.name || '').toLowerCase() === 'mil_faceshell') drop.push(o);
  });
  for (const m of drop) { if (m.parent) m.parent.remove(m); if (m.geometry) m.geometry.dispose(); }
  try { paintVariant(obj, v, skinId); } catch (e) { console.warn('[character] repaint', e); }
  try { swapFamilyTextures(obj, v, skinId); } catch (e) {}
  try { applyCleanHead(obj); } catch (e) {}
  try { addFaceShell(obj, v); } catch (e) {}
  try { attachGear(obj, v, skinId); } catch (e) {}
  obj.userData.skin = skinId;
}

/* ٧٦٠: الموديول كان بيصدّر بـexport بس ومش مسجّل في الـregistry — فـget('character')
   في lootinv.js:289 كان بيرجع undefined والعتاد ماكانش بيبان على الموديل. */
export const MOD = {
  init() { return true; },   // الموديول مكتبة دوال (main.js بيستوردها) — مفيش تهيئة محتاجة
  make, update, forget, modelId, modelById, modelSkin, modelList, attachGearVisual, healMaplessParts, TINT
};
try { register('character', MOD); } catch (e) {}
try { if (typeof window !== 'undefined') window.__CHARACTER = MOD; } catch (e) {}

// السمّاع اتحوّل لـchargear.js (v14): مكان واحد بس للـcharacter:skin

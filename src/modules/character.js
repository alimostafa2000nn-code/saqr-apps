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
import * as emoteLib from './emotes.js';
import * as poseLib from './poses.js';
import * as modelmap from './modelmap.js';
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
const IDENTITY4 = new THREE.Matrix4();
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
      if (key === 'mil_team') {
        // بقعة لون الفريق: العدو أحمر (قاعدة علي)؛ اللاعب والزميل من غير بقعة على الصدر
        const c = m.clone();
        const tb = sk.tint && sk.tint.mil_body;
        const isEnemy = Array.isArray(tb) && tb[0] > 1 && tb[1] < 0.5;
        if (isEnemy) c.color = new THREE.Color('#C0271D');
        else { c.transparent = true; c.opacity = 0; c.depthWrite = false; }
        c.needsUpdate = true; return c;
      }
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

// متوسط لون تكستشر الجسم على منطقة الدراع (0..1) — بيتقاس مرة واحدة في preload
let SLEEVE_TEX = null;

// لون الكبسولة = لون مادة الجسم × متوسط تكستشرها، من غير أي معامل إضافي:
// قِسنا في الرندر إن الكبسولة بتطلع أغمق من الكم بحوالي (٥٣،٤٤،٥٨) — الفرق ده
// مقبول، لأنه بيقرا كطي قماش مش كماسورة. أي معامل تكبير جربناه بيطلع صح على
// تنويعة وبيغلط على التانية (الدراعات بتبان سلمون في الصحراوي)، فسيبناها على
// القيمة المقاسة من المادة نفسها. الحل الكامل إن الكبسولة تاخد التكستشر نفسها،
// وده شغل الخامات الجاي.
const SLEEVE_GAIN = [1, 1, 1];
const LEG_GAIN = [1, 1, 1];

// لون الكم النهائي لموديل معيّن = لون مادته × متوسط التكستشر
function sleeveColorOf(root, gain) {
  if (!SLEEVE_TEX || !root) return null;
  const G = gain || SLEEVE_GAIN;
  let hex = null;
  root.traverse(o => {
    if (hex || !o.isMesh || !o.material) return;
    const ms = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of ms) {
      if (!m || !/mil_body/i.test(m.name || '') || !m.color) continue;
      const c = m.color;
      hex = '#' + [c.r * SLEEVE_TEX[0] * G[0], c.g * SLEEVE_TEX[1] * G[1], c.b * SLEEVE_TEX[2] * G[2]]
        .map(q => Math.round(Math.min(Math.max(q, 0), 1) * 255).toString(16).padStart(2, '0')).join('');
      return;
    }
  });
  return hex;
}

// الـGLB فيه ميش ديكال بمادة Basic بخريطة مش مرفقة في الملف، فبيترسم مستطيل أسود
// على الصدر والكتف والوسط. بنشيله بعد ما ندي التحميل فرصة، بدل ما يفضل خرم أسود.
function hideBrokenDecals(scene) {
  if (!scene) return 0;
  let n = 0;
  scene.traverse(o => {
    if (!o.isMesh || !o.material || !o.visible) return;
    const ms = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of ms) {
      if (m && m.isMeshBasicMaterial && m.map && !m.map.image) { o.visible = false; n++; break; }
    }
  });
  return n;
}

// ---------- تصحيح نورمالز الشخصية ----------
// المشكلة المقاسة: نورمالز الميشات الأصلية مخزّنة غلط. الوسيط بين نورمال الفيرتكس
// ونورمال الوش الحقيقي = ١١٩°، وفي mil_body ٣٦٥٠ فيرتكس من ٣٦٧٤ فوق ٧٥°.
// النتيجة: وشوش سودا حادة ونتوءات على الكتف والدراع — إضاءة على نورمالز غلط،
// مش أوزان ومش جيومتري (مفيش مثلث بيتطوّل أكتر من ٢٫٥×).
// الحل: نقيس الوسيط على عيّنة، ولو فوق ٢٥° نعيد حساب النورمالز من الجيومتري نفسه.
export const NORMAL_FIX = { meshes: 0, fixed: 0, worstBefore: 0 };
// مفيش علامة تخطّي مخزّنة: نسخ الجيومتري بتورّث نفس كائن userData، فالعلامة كانت
// بتتسرّب للنسخ اللي نورمالزها لسه مكسورة. الفحص نفسه رخيص (عيّنة ٤٠٠ مثلث).
function fixBrokenNormals(root) {
  if (!root) return NORMAL_FIX;
  const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3();
  const n = new THREE.Vector3(), u = new THREE.Vector3(), v = new THREE.Vector3(), vn = new THREE.Vector3();
  root.traverse(o => {
    const g = o && o.geometry;
    if (!g || !g.index || !g.attributes || !g.attributes.position || !g.attributes.normal) return;
    NORMAL_FIX.meshes++;
    const pos = g.attributes.position, nrm = g.attributes.normal, ix = g.index.array;
    const tris = ix.length / 3;
    const step = Math.max(1, Math.floor(tris / 400));
    const devs = [];
    for (let t = 0; t < tris; t += step) {
      const a = ix[t * 3], b = ix[t * 3 + 1], c = ix[t * 3 + 2];
      A.fromBufferAttribute(pos, a); B.fromBufferAttribute(pos, b); C.fromBufferAttribute(pos, c);
      u.subVectors(B, A); v.subVectors(C, A); n.crossVectors(u, v);
      if (n.lengthSq() < 1e-16) continue;
      n.normalize();
      vn.fromBufferAttribute(nrm, a);
      devs.push(Math.acos(Math.min(1, Math.max(-1, n.dot(vn)))) * 180 / Math.PI);
    }
    if (!devs.length) return;
    devs.sort((x, y) => x - y);
    const med = devs[Math.floor(devs.length / 2)];
    if (med > 25) {
      NORMAL_FIX.worstBefore = Math.max(NORMAL_FIX.worstBefore, +med.toFixed(1));
      g.computeVertexNormals();
      g.attributes.normal.needsUpdate = true;
      NORMAL_FIX.fixed++;
    }
  });
  try { window.__NRMFIX = NORMAL_FIX; } catch (e) {}
  return NORMAL_FIX;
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
    // نورمالز الميشات الأصلية مكسورة — تتصلّح قبل أي نسخ أو دمج
    try { fixBrokenNormals(base); } catch (e) { console.warn('[character] normals', e); }
    clips = (anims && anims.animations) || gltf.animations || [];
    // أي موديل جاي من برّه: نطبّع أسماء العظام والكليبات مرة واحدة هنا (no-op على
    // الموديل الحالي لأن أسماءه هي أسماء اللعبة). التقرير على window.__MODELMAP
    // بيقول إيه اللي اتطابق وإيه اللي ناقص، فاستبدال الموديل يبقى دقايق مش ساعات.
    try {
      const rep = modelmap.adapt(base, clips, {});
      window.__MODELMAP = rep;
      if (rep.missingBones && rep.missingBones.length) console.warn('[modelmap] عظام ناقصة:', rep.missingBones);
      if (rep.missingClips && rep.missingClips.length) console.warn('[modelmap] كليبات ناقصة:', rep.missingClips);
    } catch (e) { console.warn('[modelmap]', e); }
    // الرقصات: كليبات إجرائية على نفس الريج — بتتضاف لنفس قائمة الكليبات فالـmixer
    // بيشوفها زي أي كليب تاني. لازم ناخد وضعية الرست قبل أي أنيميشن يلعب.
    try {
      const rest = {};
      base.traverse(o => { if (o.isBone) rest[o.name] = o.quaternion.clone(); });
      const ex = emoteLib.buildClips(rest);
      if (ex.length) clips = clips.concat(ex);
      window.__EMOTECLIPS = ex.map(c => c.name);
      // وضعيات اللعب (idle...) بتتألف إجرائيًا وبتستبدل كليب الملف بنفس الاسم —
      // كليب الملف للـidle كان بيطبق الإيدين على الصدر. الفلترة قبل الـconcat
      // عشان ميبقاش في كليبين بنفس الاسم في الميكسر.
      const pz = poseLib.buildClips(rest);
      if (pz.length) {
        const mine = new Set(pz.map(c => c.name));
        clips = clips.filter(c => !mine.has(c.name)).concat(pz);
      }
      // walk/aim: الأرجل من كليب الملف، الإيدين من عندنا
      // الجري والقرفصاء والزحف كانوا على مسارات إيدين الملف، والملف مكسور فيهم
      // (الإيد بتطلع أفقية لقدام والارتفاع بيوصل 2.8م). بنعيد بناء إيدينهم من
      // مكتبة الوضعيات زي المشي — الأرجل تفضل من الملف.
      for (const n of ['walk', 'aim', 'run', 'crouch_idle', 'crouch_walk', 'prone_idle', 'prone_crawl']) {
        const i = clips.findIndex(c => c.name === n);
        if (i >= 0) { try { clips[i] = poseLib.patchArms(clips[i], rest, n); } catch (e) { console.warn('[character] patch', n, e); } }
      }
      window.__POSECLIPS = pz.map(c => c.name);
    } catch (e) { console.warn('[character] emote clips', e); }
    // ملف الأنيميشن بناخد منه الكليبات بس — ميشه وتكستشراته بتترمي (الكليبات بتتربط بالاسم مش بالكائن)
    if (anims && anims.scene && anims.scene !== base) disposeScene(anims.scene);
    try { upgradeBodyMaterials(base); } catch (e) { console.warn('[character] upgrade mats', e); }
    // ضغط الكم شعاعيًا على الجيومتري الأصلي (الكلونات بتشارك نفس الجيومتري)
    try {
      const sw0 = slimSleeves(base, SLEEVE_SLIM);
      window.__SLEEVE = sw0;
      console.log('[character] sleeve', JSON.stringify(sw0));
    } catch (e) { console.warn('[character] sleeve slim', e); }
    // شنطة أصغر + جوانتي جلد (شكوى علي على فريم الساحة)
    try { window.__SHAPE = fixShape(base); console.log('[character] shape', JSON.stringify(window.__SHAPE)); } catch (e) { console.warn('[character] shape', e); }
    baseHeight = measure(base);
    // البوت نفسه (الكابسولة) هي اللي بترمي الظل، فالجلد ما يرميش ظل تاني (توفير draw calls)
    base.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; o.frustumCulled = false; } });
    let sk0 = null;
    base.traverse(o => { if (!sk0 && o.isSkinnedMesh && o.skeleton) sk0 = o.skeleton; });
    if (sk0) sk0.bones.forEach((b, i) => { if (b && b.name) BONE_INDEX[b.name] = i; });
    // لون الكم الحقيقي = لون مادة الجسم × متوسط التكستشر على منطقة الدراع.
    // لون المادة لوحده (mil_body) فاتح، والتكستشر لوحده بيج؛ الرندر بيضرب
    // الاتنين في بعض، فالكبسولة لازم تاخد نفس الحاصل مش واحد منهم.
    try {
      let bm = null, bmat = null;
      base.traverse(o => {
        if (bm || !o.isMesh || !o.material || !o.geometry) return;
        const ms = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of ms) {
          if (m && /mil_body/i.test(m.name || '') && m.map && m.map.image) { bm = o; bmat = m; break; }
        }
      });
      if (bm && bm.geometry && bm.geometry.attributes.uv && bm.geometry.attributes.position) {
        const img = bmat.map.image;
        const W = 128, H = 128;
        const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
        const ctx2 = cv.getContext('2d'); ctx2.drawImage(img, 0, 0, W, H);
        const px = ctx2.getImageData(0, 0, W, H).data;
        const pos = bm.geometry.attributes.position, uv = bm.geometry.attributes.uv;
        let r = 0, g = 0, b = 0, n = 0;
        for (let i = 0; i < pos.count; i++) {
          if (Math.abs(pos.getX(i)) < 0.25 || pos.getY(i) < 1.15) continue;   // الدراعات بس
          const u = Math.min(Math.max(uv.getX(i), 0), 0.999);
          const v = Math.min(Math.max(uv.getY(i), 0), 0.999);
          const k = ((Math.floor((1 - v) * H) * W) + Math.floor(u * W)) * 4;
          r += px[k]; g += px[k + 1]; b += px[k + 2]; n++;
        }
        if (n > 30) SLEEVE_TEX = [r / n / 255, g / n / 255, b / n / 255];
      }
    } catch (e) { console.warn('[character] sleeve tex', e); }
    // مواضع العظام في الرست (مساحة الموديل) — العتاد بيربط كل قطعة بأقرب عظمة
    try {
      const bpos = {}; const wv = new THREE.Vector3();
      base.updateMatrixWorld(true);
      if (sk0) sk0.bones.forEach(b => { if (!b) return; b.getWorldPosition(wv); base.worldToLocal(wv); bpos[b.name] = [wv.x, wv.y, wv.z]; });
      chargear.setBonePos(bpos);
    } catch (e) { console.warn('[character] bone pos', e); }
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
  // لو التكستشر مش موجود على القرص لازم نعرف — كان الفشل بيتبلع والجسم بيطلع أبيض
  const t = texLoader.load(TEX_DIR + key, undefined, undefined,
    () => console.warn('[character] تكستشر مش موجود:', TEX_DIR + key));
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
  // desert كانت بترجع بدري وبتعتمد على تكستشر الـGLB — لو الـGLB من غير تكستشرات
  // الجسم بيطلع أبيض. بقت بتحمّل من TEX_DIR زي باقي العائلات.
  sc.traverse(o => {
    if (!o.isMesh || !o.material) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    const out = mats.map(m => {
      const file = m && FAM_SLOT[(m.name || '').toLowerCase()];
      if (!file) return m;                 // مفيش تكستشر للعائلة دي (knife/mask/goggles/team)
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
    applyHeadFlags(sc, v);
    fixNormals(sc);
    sc.userData.bodyH = baseHeight;   // طول الجسم لوحده (من غير العتاد اللي بيتعلق بعدين)
    varScenes.set(v.id, sc);
    n++;
  }
  try { window.__CHARVARS = { total: variantsList.length, loaded: varScenes.size, builtMs: Math.round(nowMs() - t0) }; } catch (e) {}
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


/* ================= 900: خامات الجندي — مش بلاستيك =================
   التكستشرات كانت على القرص (mil_body_n.png · mil_head_n.png · mil_helmet_n.png ·
   mil_equip_n.png) بس **مش مربوطة في الـGLB**، فالشخصية كانت بتترسم بـdiffuse بس
   وكل الخامات metallic=0 = دمية بلاستيك تحت الشمس.
   + ريم لايت (fresnel) في الشيدر بيفصل الشخصية عن الخلفية من غير أي ضوء جديد.
   + الخامات: قماش مطفي · خوذة معدن · حزام جلد · نظارة زجاج. */
const NRM = { mil_body: 'mil_body_n.png', mil_head: 'mil_head_n.png',
  mil_helmet: 'mil_helmet_n.png', mil_equip: 'mil_equip_n.png' };
const PBR = {
  mil_body:    { roughness: 0.95, metalness: 0.02 },   // قماش
  mil_head:    { roughness: 0.80, metalness: 0.00 },   // بشرة (كانت بتلمع زي البلاستيك)
  mil_helmet:  { roughness: 0.75, metalness: 0.12 },   // خوذة مطفية (كانت كروم لامع)
  mil_equip:   { roughness: 0.88, metalness: 0.04 },   // أحزمة/جير — كان لامع فبيبان شريط ملزوق
  mil_knife:   { roughness: 0.28, metalness: 0.85 },   // صلب
  mil_goggles: { roughness: 0.12, metalness: 0.55 },   // زجاج/بوليكربونات
  mil_mask:    { roughness: 0.96, metalness: 0.00 },
};
const RIM_POW = 2.6, RIM_STR = 0.15;
const RIM_COL = [1.0, 0.92, 0.78];   // دافي زي الشمس — يفصل الكتف والراس عن الرمل

const nrmCache = new Map();
// تكستشرات التفاصيل اللي بتدي القماش/المعدن نسيج بدل اللون الواحد
const detailCache = new Map();
function detailTex(file, repeat, srgb) {
  const k = file + '|' + repeat + '|' + (srgb ? 1 : 0);
  if (detailCache.has(k)) return detailCache.get(k);
  const t = texLoader.load(TEX_DIR + file, tt => { tt.needsUpdate = true; });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.anisotropy = 4;
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  detailCache.set(k, t);
  return t;
}

function nrmTex(file) {
  if (nrmCache.has(file)) return nrmCache.get(file);
  const t = texLoader.load(TEX_DIR + file);
  t.colorSpace = THREE.NoColorSpace;       // نورمال ماب = بيانات، مش لون
  t.flipY = false;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  nrmCache.set(file, t);
  return t;
}

// ريم لايت في الشيدر — بيشتغل على أي مادة بتستخدم normal + vViewPosition
function addRim(m) {
  if (!m || m.userData.__rim) return m;
  m.userData.__rim = true;
  m.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <dithering_fragment>',
      `#include <dithering_fragment>
      { float _rf = 1.0 - clamp(abs(dot(normalize(normal), normalize(vViewPosition))), 0.0, 1.0);
        float _rim = pow(_rf, ${RIM_POW.toFixed(2)});
        gl_FragColor.rgb += vec3(${RIM_COL[0].toFixed(2)}, ${RIM_COL[1].toFixed(2)}, ${RIM_COL[2].toFixed(2)}) * _rim * ${RIM_STR.toFixed(2)}; }`
    );
  };
  m.customProgramCacheKey = () => 'sqrim' + RIM_POW + '_' + RIM_STR;
  m.needsUpdate = true;
  return m;
}

// بتتنادى مرة واحدة على base قبل ما التنويعة تتنسخ — فكل النسخ بتورث النورمال والـPBR
// لون المادة بيتضرب في الخريطة، فلازم نقسم على اللون المرجعي للبدلة الرملية
// عشان اللون النهائي يبقى هو اللي في الخريطة بدل لونه × لون الخريطة.
const REF_BODY = new THREE.Color('#9a8a63');
function deTexColor(c) {
  c.setRGB(Math.min(1, c.r / REF_BODY.r), Math.min(1, c.g / REF_BODY.g), Math.min(1, c.b / REF_BODY.b));
}

export function upgradeBodyMaterials(root) {   // ٨٥١: اتصدّرت عشان الاختبار
  if (!root) return 0;
  let n = 0;
  root.traverse(o => {
    if (!o.isMesh || !o.material) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    const out = mats.map(m => {
      const key = (m.name || '').toLowerCase();
      const p = PBR[key], nf = NRM[key];
      if (!p && !nf) return m;
      if (m.userData.__up) return m;
      const c = m.clone();
      c.userData.__up = true;
      if (p) { c.roughness = p.roughness; c.metalness = p.metalness; }
      // ٨٥١: القماش مطفي — من غير انعكاس بيئة خالص. المشهد فيه PMREM environment
      // (lighting.js:1204) وكل StandardMaterial بيلمعه، فالدراعات والرِجل كانت بتقرأ كروم.
      if (key === 'mil_body' || key === 'mil_equip' || key === 'mil_mask' || key === 'mil_head') {
        c.metalness = 0; c.roughness = Math.max(0.9, c.roughness || 0.9); c.envMapIntensity = 0;
      }
      if (key === 'mil_helmet') {
        // علي: «الخوذة كروم لامع، ببجي مطفي زيتوني». خشونة عالية ومعدن قليل + تغميق.
        c.roughnessMap = detailTex('metal_rough.png', 2, false);
        c.roughness = 0.62; c.metalness = 0.12; c.envMapIntensity = 0.45;   // ٨٥١: نصف مطفي
        // لون الخوذة زيتوني بغض النظر عن السكن (كانت بتاخد صبغة السكن فتطلع كحلي/كروم).
        if (c.color) { c.color.lerp(new THREE.Color('#4A4A32'), 0.72); c.color.multiplyScalar(0.95); }
      }
      // الوش ببشرة: لون مادة الراس في الـGLB رمادي غامق فوش الجندي كان بيطلع بقعى.
      if (key === 'mil_head' && c.color) c.color.setRGB(1, 1, 1);
      if (key === 'mil_goggles') { c.transparent = true; c.opacity = 0.5; c.depthWrite = false; c.roughness = 0.06; c.metalness = 0.2; }
      if (nf && !c.normalMap) { c.normalMap = nrmTex(nf); c.normalScale = new THREE.Vector2(1.25, 1.25); }
      if (key === 'mil_body') {
        // الجاكيت والبنطلون: خشونة غير متساوية (لمعة القماش بتتغير) + نورمال أقوى.
        // خريطة التفاصيل هنا بتضرب في الخشونة بس، فلازم نعوّض الضلمة اللي بتنتج عنها.
        c.roughnessMap = detailTex('cloth_detail.png', 6, false);
        c.roughness = 1.0;
        // كان ١٫٢٦ تفتيح عشان يعوّض خريطة الخشونة — علي شاف الجسم «ذهبي ولامع».
        // بنشيل التفتيح ونغمّق شوية بدل ما نفتّح.
        if (c.color) c.color.multiplyScalar(0.92);
        // نورمال القماش كان ١٫٢٥ فبيخلق بقع غامقة حادة على البنطلون (بتبان تمويه عالي التباين).
        // ٠٫٤٥ بيسيب تجاعيد القماش من غير البقع.
        if (c.normalMap) c.normalScale = new THREE.Vector2(0.45, 0.45);
      }
      c.needsUpdate = true;
      n++;
      return c;
    });
    o.material = Array.isArray(o.material) ? out : out[0];
  });
  return n;
}

// الريم بيتحط على المواد النهائية بعد التلوين (clone بيضيّع onBeforeCompile)
function applyRim(sc) {
  if (!sc) return sc;
  sc.traverse(o => {
    if (!o.isMesh || !o.material) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    mats.forEach(addRim);
  });
  return sc;
}


/* ================= 901: طقم لبس لكل فريق =================
   علي: «كل فريق يخلي لبس عشان ما يتلخبطش… لونهم مختلف وشكلهم مختلف».
   مش شارة ملوّنة: كل فريق بياخد **قِطَع مختلفة** (بيريه/خوذة/كاب/شماغ + جير مختلف)
   ولوحة ألوان كاملة، فالفرق يبان من مسافة في السيلويت مش في اللون بس.
   make(idx, {teamColor:'red'|'green'|'blue'|'yellow'|'#hex'}) */
export const TEAM_ORDER = ['green', 'red', 'blue', 'yellow'];
export const TEAM_PALETTE = {
  red: {
    // العدو: أحمر مشبع يبان من ٣٠ متر في نور النهار وميتلخبطش مع الحيطة الطوب
    // (الحيط في الخريطة لونه طوبي/بني — فالأحمر هنا أدفى وأصفى وأغمق في نفس الوقت).
    hex: '#C0271D', head: 'beret', gear: 'chestrig',
    colors: { cloth: '#B02419', cloth2: '#8C1B13', web: '#6E1710', leather: '#3A1512', dark: '#2A100E' },
    tint: { mil_body: [1.12, 0.34, 0.32], mil_helmet: [1.02, 0.30, 0.28], mil_equip: [0.95, 0.32, 0.30] },
  },
  green: {
    hex: '#2E7D32', head: 'helmet', gear: 'pack',
    colors: { cloth: '#3F5A2E', cloth2: '#32471F', web: '#2A3A1C', leather: '#2B2417', dark: '#1E2616' },
    // زيتوني مطفأ مش أخضر فاقع: الأخضر الفاقع كان بيخلي الشنطة والجوانتي
    // يبانوا زي بلوك بلاستيك (شكوى علي على فريم الساحة)
    tint: { mil_body: [0.86, 0.94, 0.80], mil_helmet: [0.84, 0.90, 0.78], mil_equip: [0.90, 0.88, 0.72] },
  },
  blue: {
    hex: '#1565C0', head: 'cap', gear: 'satchel',
    colors: { cloth: '#2C4A6E', cloth2: '#223A57', web: '#1B2E44', leather: '#1A2230', dark: '#141C26' },
    tint: { mil_body: [0.56, 0.74, 1.08], mil_helmet: [0.52, 0.70, 1.02], mil_equip: [0.60, 0.78, 1.10] },
  },
  yellow: {
    hex: '#F2C230', head: 'shemagh', gear: 'bandolier',
    colors: { cloth: '#B8933A', cloth2: '#9A7A2C', web: '#6E5620', leather: '#4A3A18', dark: '#3A2E12' },
    tint: { mil_body: [1.18, 1.04, 0.46], mil_helmet: [1.10, 0.98, 0.44], mil_equip: [1.16, 1.02, 0.50] },
  },
};

const teamCache = new Map();
function teamKeyOf(tc) {
  if (tc === undefined || tc === null || tc === '') return null;
  if (typeof tc === 'string' && TEAM_PALETTE[tc]) return tc;
  const raw = String(tc).replace('#', '');
  if (!/^[0-9a-fA-F]{6}$/.test(raw)) return null;
  const c = new THREE.Color('#' + raw);
  let best = null, bd = 1e9;
  for (const k in TEAM_PALETTE) {
    const t = new THREE.Color(TEAM_PALETTE[k].hex);
    const d = (t.r - c.r) ** 2 + (t.g - c.g) ** 2 + (t.b - c.b) ** 2;
    if (d < bd) { bd = d; best = k; }
  }
  return best;
}

// تنويعة مشتقّة: نفس الجسم/التكستشر، بس قطع ولبس وألوان الفريق
function teamVariant(v, key) {
  const T = TEAM_PALETTE[key];
  if (!v || !T) return v;
  const id = v.id + '#' + key;
  if (teamCache.has(id)) return teamCache.get(id);
  const skinId = v.default_skin || 'desert';
  const base = (v.skins && (v.skins[skinId] || v.skins.desert)) || { family: v.family, tint: v.tint, colors: v.colors };
  const tint = Object.assign({}, base.tint || {});
  // لون الفريق مش بيوصل للجسم ولا العتاد ولا الخوذة (قرار علي: كل الشخصيات — لاعب
  // وزميل وعدو — بنفس الطقم الرملي/الكامو، والتمييز من العلامة اللي فوق الراس بس).
  // المفاتيح دي بتفضل على صبغة السكن المحايدة، وtoneBody بيثبّتها على MIL_BASE.
  const BODY_KEYS = { mil_body: 1, mil_equip: 1, mil_helmet: 1 };
  for (const k in T.tint) { if (BODY_KEYS[k]) continue; tint[k] = T.tint[k]; }
  const d = Object.assign({}, v, {
    id, __base: v.id, head: T.head, gear: T.gear, team_color: T.hex,
    default_skin: skinId,
    skins: Object.assign({}, v.skins, {
      [skinId]: { family: base.family || 'desert', tint, colors: Object.assign({}, base.colors || {}, T.colors) },
    }),
  });
  teamCache.set(id, d);
  return d;
}

function baseSceneOf(v) {
  if (!v) return null;
  return varScenes.get(v.id) || (v.__base ? varScenes.get(v.__base) : null) || null;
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
  try { fixBrokenNormals(sk); } catch (e) {}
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

// ---------- الإيموت: رقصة على نفس الريج ----------
// بترجع اسم الكليب لو اشتغلت. المدة الافتراضية = طول الكليب، والتكرار بيتشال
// أول ما اللاعب يتحرك أو يضرب (زي ببجي).
// السلاح اللي في الإيد بيتحط في userData.heldGun (main.js). وقت الإيموت بيختفي
// ويرجع لحالته اللي كان عليها بالظبط — من غير لمس الريج ولا weapons.js.
function heldGunOf(rig) {
  const r = rig && rig.root;
  return (r && r.userData && r.userData.heldGun) || null;
}
function hideHeldGun(rig) {
  const g = heldGunOf(rig); if (!g) return;
  if (g.userData.__emoteWas === undefined) g.userData.__emoteWas = g.visible ? 1 : 0;
  g.visible = false;
}
function showHeldGun(rig) {
  const g = heldGunOf(rig); if (!g) return;
  if (g.userData.__emoteWas !== undefined) { g.visible = g.userData.__emoteWas === 1; delete g.userData.__emoteWas; }
}

export function playEmote(obj, name, loops) {
  const rig = findRig(obj);
  if (!rig || !rig.actions[name]) return null;
  const clip = rig.actions[name].getClip();
  rig.emote = name;
  rig.emoteT = 0;
  rig.emoteDur = (clip && clip.duration) || 3;
  rig.emoteLoops = loops === undefined ? 1 : Math.max(1, loops | 0);
  const a = rig.actions[name];
  a.reset(); a.setLoop(THREE.LoopRepeat, Infinity); a.setEffectiveWeight(1); a.play();
  const prev = rig.actions[rig.cur];
  if (prev && prev !== a) { try { prev.crossFadeTo(a, 0.15, false); } catch (e) {} }
  rig.cur = name;
  try { hideHeldGun(rig); } catch (e) {}
  return name;
}
export function stopEmote(obj) {
  const rig = findRig(obj);
  if (!rig || !rig.emote) return false;
  rig.emote = null; rig.emoteT = 0;
  try { showHeldGun(rig); } catch (e) {}
  playRig(rig, 'idle', 0.2);
  return true;
}
export function emotes() { return emoteLib.emoteIds(); }
export function emoteLabel(id) { return emoteLib.emoteLabel(id); }

// الحالات اللي بتقطع الإيموت غصب عنه: الموت، الضربة، النار، إعادة التذخير.
// أي حالة تانية (idle/walk/run/aim/crouch) بتستنى الرقصة تخلص أو اللاعب يتحرك.
export const EMOTE_PREEMPT = ['death', 'hit', 'fire', 'reload'];

export function play(obj, name, fade) {
  const rig = findRig(obj);
  if (!rig) return null;
  // إيموت شغال؟ الحالة العادية (idle/walk/run/aim/crouch) مبتلغيهوش. من غير
  // الشرط ده main.js:1303 بينادي play('idle') كل فريم في المنظور التالت فبيقطع
  // الرقصة في أول فريم. اللي مسموح له يقطع الإيموت هو اللي في EMOTE_PREEMPT
  // بس — مكتوب بالاسم عشان اللي بعدي يشوف القرار مش يستنتجه.
  if (rig.emote && EMOTE_PREEMPT.indexOf(name) < 0) return null;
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
// وكمان: بعد التحويل لسه فيه ميشات نورمالزها مش مطابقة للجيومتري (وسيط الفرق ١٠٠-١٢٠°)،
// فالفحص والإعادة حساب بيتمّوا هنا عشان يمشوا على كل مسار بيبني شخصية.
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
  try { fixBrokenNormals(root); } catch (e) {}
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
  helmet:         { helmet: false, mask: true,  goggles: false },   // وش ظاهر ببشرة تحت الخوذة (ببجي)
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
const gearMat = new THREE.MeshStandardMaterial({ vertexColors: true, color: 0xffffff, roughness: 0.88, metalness: 0.02, envMapIntensity: 0.2 });

// نسخة العتاد اللي عليها نسيج القماش: خريطة تفاصيل رمادية بتتضرب في لون القطعة
// (vertexColors) فبتدي نسيج وخياطة واهتراء من غير ما تغيّر لون الزي.
let GEAR_DETAIL = null;
function gearDetailMat() {
  if (GEAR_DETAIL) return GEAR_DETAIL;
  const m = gearMat.clone();
  // بيانات تفاصيل مش لون: لو اتحوّلت من sRGB لخطي المناطق الغامقة بتبقى سودة
  m.map = detailTex('_white.png', 3, false);   // TEST
  // النورمال ماب على العتاد اتشال: الـUV مسقط فاتجاهات النورمال بتطلع غلط على
  // قطع كتير فبترندر مستطيلات سودة. التباين جاي من خريطة التفاصيل نفسها.
  // m.normalMap = detailTex('cloth_detail_n.png', 3, false);
  m.normalScale = new THREE.Vector2(0.85, 0.85);
  m.needsUpdate = true;
  GEAR_DETAIL = m;
  return m;
}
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
  // صفر أخضر (طلب علي): مجموعة العتاد اللي كانت بتاخد لون الفريق المسطّح
  // (شنطة/جوانتي/واقي ركبة) بقت بتاخد نفس مادة العتاد المنسوجة. تمييز الفريق
  // بقى على شريط mil_team الصغير والعلامة اللي فوق الراس بس.
  const material = gearMat;
  const mesh = new THREE.SkinnedMesh(built.geometry, material);
  mesh.bindMode = body.bindMode || 'attached';
  try { mesh.bind(body.skeleton, IDENTITY4); } catch (e) {}
  mesh.frustumCulled = false;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.userData.gear = true;
  mesh.userData.gearTeam = built.teamGroup >= 0;
  // لازم ميش العتاد يبقى *تحت* ميش الجسم بالظبط، مش تحت أبوه: في bindMode
  // 'attached' three بيعيد حساب bindMatrixInverse من matrixWorld بتاع الميش نفسه،
  // وأي فرق في تحويل الجسم (GLB بيدّي عقدة الميش تحويل) بيخلّي العتاد يتحرك
  // بتدوير حوالين محور مختلف — فالقطع البعيدة (البوت، واقي الركبة) بتطير.
  // لما يتعلّق جوه الجسم، matrixWorld بيتساوى والعتاد بيلزم العظام صح.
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
// صبغة العدو: لمعة حمرا خفيفة على الجسم كله — نفس فكرة ببجي (الخصم بيتقري
// أحمر من غير ما يبقى فاقع). مش صارخة: ٠٫٣٥ شدة.
// درجة لون الجسم النهائية على الميش المركّب نفسه.
// ليه دي موجودة: التلوين في paintVariant بيتم على مشهد التنويعة قبل أي كلون،
// ولما التنويعة بتبقى طقم فريق (teamVariant) بتتولد من غير تدرجات، فالجسم
// كان بيرجع أبيض ويفضل غامق جدًا مهما اتغيّر في variants.json.
// لون عسكري ثابت لأي ميش بييجي من الـGLB بـbaseColorFactor قريب من الأبيض.
// اللاعب (سكن desert) مكانش بياخد صبغة فريق، فكان color بتاعه #efecdf/#ffffdd
// والتكستشر بيطلع مغسول وأبيض. البوتات بتاخد صبغة فريق فمكانتش بتتأثر.
const MIL_BASE = { mil_body: 0x9a8a63, mil_equip: 0x8a8a72, mil_helmet: 0x8a7c5c };

function toneBody(root, v, skinId) {
  if (!root) return 0;
  const sk = skinOf(v, skinId);
  const t = (sk && sk.tint) || {};
  let n = 0;
  root.traverse(o => {
    if (!o.isMesh || !o.material) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    const out = mats.map(m => {
      if (!m) return m;
      const k = (m.name || '').toLowerCase();
      const tt = t[k];
      if (!Array.isArray(tt) || !m.color) return m;
      const c = m.clone();
      // صبغة محايدة (كل المكوّنات ≈ ١) = مفيش لون فريق → لون عسكري ثابت
      const neutral = (Math.max(tt[0], tt[1], tt[2]) - Math.min(tt[0], tt[1], tt[2]) < 0.18)
        && Math.max(tt[0], tt[1], tt[2]) > 0.75;
      const forced = (k === 'mil_body' || k === 'mil_equip' || k === 'mil_helmet');
      if ((neutral || forced) && MIL_BASE[k] !== undefined) c.color = new THREE.Color(MIL_BASE[k]);
      else c.color = new THREE.Color(tt[0], tt[1], tt[2]);
      // الخوذة زيتونية مطفية دايمًا مهما كان السكن (علي: «ببجي level 2 زيتوني مطفي،
      // مش كروم»). صبغة السكن بتتطبق بعد upgradeBodyMaterials فبتغلب لونه، فبنعيد
      // الزيتوني هنا كمان.
      // الخوذة: زيتوني غامق للبوتات، ورملي فاتح للاعب (سكن محايد) زي البودي
      // التكستشر بيتضرب في اللون: خريطة الجسم متوسّطها #877658، فاللون الرملي
      // فوقها بيطلع #513F22 (بنّي غامق). بنقسم على المرجع الرملي فيطلع الجسم
      // بلون الخريطة، وأي صبغة فريق/عدو بتتقسم على نفس المرجع فبتفضل شغالة.
      if (k === 'mil_head') { c.color.setRGB(1, 1, 1); }   // الوش ببشرة: لون المادة في الـGLB كان رمادي فوش الجندي كان بيطلع رمادي
      if (k === 'mil_body') deTexColor(c.color);
      if (k === 'mil_helmet') { deTexColor(c.color); c.color.multiplyScalar(0.72); }   // الخوذة أغمق من البدلة
      // الكلون بيفقد onBeforeCompile بتاع الريم (الـuserData بيتنسخ فالحراسة بتمنعه)
      if (c.userData) c.userData.__rim = false;
      try { addRim(c); } catch (e) {}
      c.needsUpdate = true;
      n++;
      return c;
    });
    o.material = Array.isArray(o.material) ? out : out[0];
  });
  return n;
}

export function setEnemy(root, on) {
  // ملغي (قرار علي): العدو مش بيتلوّن أحمر — ده اصطلاح أركيد. كل الشخصيات — لاعب
  // وزميل وعدو — بنفس الطقم الرملي/الكامو، والتمييز من العلامة اللي فوق الراس بس.
  // الدالة فاضلة في الـAPI بترجع false من غير ما تلمس أي مادة، عشان أي كود قديم
  // بينادي عليها ميتكسرش. العلم userData.enemy بيفضل بيتسجّل لو حد بيقراه.
  if (!root) return false;
  root.userData.enemy = !!on;
  return false;
}

export function setTeam(root, hex) {
  if (!root) return;
  const col = new THREE.Color(hex);
  root.traverse(o => {
    if (!o.isMesh || !o.material) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    // العتاد (شنطة/جوانتي/واقي ركبة) مش بيتلوّن بلون الفريق خلاص: اللون المسطّح
    // كان بيطلّع الشنطة والإيدين أخضر فسفوري. التمييز من mil_team والعلامة فوق الراس.
    if (o.userData && o.userData.gearTeam) return;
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
  // الوش العادي (خوذة + وش ظاهر) مش بيتغطّى بقشرة — ببجي جندي وشه باين.
  if (v && (v.head || 'helmet') === 'helmet' && !v.cover) return;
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
  const m = new THREE.MeshLambertMaterial({ color: new THREE.Color(0x555a4d) });   // قماش، مش فتحة سودة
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
  const vScene = baseSceneOf(v);
  let sc = null;
  if (vScene) {
    try {
      sc = skeletonClone(vScene);
      paintVariant(sc, v, skinId);
      swapFamilyTextures(sc, v, skinId);
      applyCleanHead(sc);
      addFaceShell(sc, v);
      seatVisor(sc);
      applyRim(sc);
      fixNormals(sc);
    } catch (e) { sc = null; console.warn('[character] paintedScene', e); }
  }
  paintedCache.set(key, sc);
  return sc;
}

/* ---------- باد الكتف التكتيكي ---------- */
/* ---------- ضغط الكم شعاعيًا ---------- */
// ليه دي موجودة: الكم مبني واسع على شكل مخروط مفتوح حوالين عظمة العضد، فلما
// الدراع بيلف للأمام بنشوفه من الحرف فيبان "لوح" مسطّح. مفيش أوزان هتصلّح ده —
// التشخيص أثبت إن الفيرتكس كلها upperarm أصلًا. الحل: نقرّب جدار الكم من محور
// العظمة (ضغط عمودي على المحور بس) — الطول على المحور زي ما هو عشان الكم يفضل
// بنفس الطوله وميفصلش عند الكوع.
// k = نسبة الضغط (٠٫٣ = ٣٠٪). التدرّج: كامل عند وزن ٠٫٧٥+، بيخفّ لحد صفر عند ٠٫٥
// عشان ميبقاش في درجة (step) عند الكوع.
export const SLEEVE_SLIM = 0.60;
export const SLEEVE_STATS = { before: 0, after: 0, verts: 0, meshes: 0, k: 0 };
const SLEEVE_DONE = new WeakSet();

// ---- إصلاحات شكل علي طلبها على فريم الساحة ----
// (١) شنطة الظهر: كانت بلوك أخضر كبير ورا الضهر — بنضغط فيرتكس mil_equip اللي
//     ورا مستوى الضهر في العمق والعرض. (٢) الجوانتي: كانت بتاخد صبغة الزي
//     فبتطلع خضرا — بنلوّن فيرتكس الكفين جلد بني غامق بـvertex colors.
const SHAPE_DONE = new Set();
const GLOVE_RGB = [0.34, 0.26, 0.20];
const PACK_Z = -0.10;          // كل حاجة ورا المستوى ده = الشنطة
const PACK_SQ = 0.45;          // ضغط العمق
const PACK_W = 0.86, PACK_H = 0.88, PACK_CY = 1.28;

export function fixShape(root) {
  const st = { pack: 0, gloves: 0 };
  if (!root) return st;
  try {
    root.updateMatrixWorld(true);
    const tmp = new THREE.Vector3();
    root.traverse(o => {
      if (!o.isSkinnedMesh || !o.geometry || !o.skeleton) return;
      const g = o.geometry, pos = g.attributes.position;
      const si = g.attributes.skinIndex, sw = g.attributes.skinWeight;
      if (!pos || !si || !sw) return;
      const mat = (o.material && o.material.name) || '';
      const key = mat + '|' + (g.uuid || '');
      if (SHAPE_DONE.has(key)) return;
      const names = o.skeleton.bones.map(b => (b && b.name) || '');
      // (١) الشنطة
      if (mat === 'mil_equip') {
        let touched = 0;
        for (let i = 0; i < pos.count; i++) {
          tmp.fromBufferAttribute(pos, i); o.localToWorld(tmp); root.worldToLocal(tmp);
          if (tmp.z >= PACK_Z || tmp.y < 0.90 || tmp.y > 1.62) continue;
          tmp.set(tmp.x * PACK_W, PACK_CY + (tmp.y - PACK_CY) * PACK_H, PACK_Z + (tmp.z - PACK_Z) * PACK_SQ);
          root.localToWorld(tmp); o.worldToLocal(tmp);
          pos.setXYZ(i, tmp.x, tmp.y, tmp.z);
          touched++;
        }
        if (touched) { pos.needsUpdate = true; g.computeBoundingSphere(); st.pack = touched; }
      }
      // (٢) الجوانتي
      if (mat === 'mil_body') {
        let col = g.attributes.color;
        let touched = 0;
        for (let i = 0; i < pos.count; i++) {
          let bw = 0, bi = -1;
          for (let c = 0; c < 4; c++) { const w = sw.getComponent(i, c); if (w > bw) { bw = w; bi = si.getComponent(i, c); } }
          if (bw < 0.5 || bi < 0) continue;
          if (!/^hand_[lr]$/i.test(names[bi] || '')) continue;
          if (!col) {
            col = new THREE.BufferAttribute(new Float32Array(pos.count * 3).fill(1), 3);
            g.setAttribute('color', col);
          }
          col.setXYZ(i, GLOVE_RGB[0], GLOVE_RGB[1], GLOVE_RGB[2]);
          touched++;
        }
        if (touched) {
          col.needsUpdate = true;
          const ms = Array.isArray(o.material) ? o.material : [o.material];
          for (const m of ms) if (m) { m.vertexColors = true; m.needsUpdate = true; }
          st.gloves = touched;
        }
      }
      SHAPE_DONE.add(key);
    });
  } catch (e) { console.warn('[character] fixShape', e); }
  return st;
}

/* ---------- تضييق الرجل (البنطلون الواسع) ---------- */
// المشكلة: بنطلون mil_body كيس — عند الفخذ ٢٠ سم عرض × ٢٣ سم عمق (مقطع مربع)
// فبيتقري منفوخ. الحل: ضغط الفيرتكسات ناحية محور الرجل بمعامل بيتغيّر بنعومة مع
// الارتفاع (مش خطوات): ١٫٠ عند الوسط، ٠٫٧٢ عند الفخذ والسمانة، ٠٫٧٨ عند الركبة
// (انتفاخ)، ٠٫٨٥ عند الكاحل — بنطلون ماسك على الجزم مش كيس (علي ٨:٢٣ م). وارتفاع الركبة أقل ضغط شوية فبيبان انتفاخ.
// المحور من عظام الرجل نفسها (thigh → shin → foot) مش رقم مخترع.
// بيشتغل على كل الميشات المسكّنة بنفس التحويل (الجسم + العتاد) فالقطع تفضل
// ملزوقة على سطح الرجل. كل جيومتري بيتضغط مرة واحدة (WeakSet) — الكلونات بتشاركها.
export const LEG_STATS = { verts: 0, meshes: 0 };
const LEG_DONE = new WeakSet();
const LEG_ANCHORS = [[1.02, 1.00], [0.78, 0.72], [0.62, 0.78], [0.45, 0.72], [0.28, 0.72], [0.16, 0.85], [0.00, 0.85]];

export function slimLegs(root) {
  const st = { verts: 0, meshes: 0 };
  if (!root) return st;
  try {
    root.updateMatrixWorld(true);
    const ss = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
    const factorAt = y => {
      if (y >= LEG_ANCHORS[0][0] || y <= LEG_ANCHORS[LEG_ANCHORS.length - 1][0]) return 1;
      for (let i = 0; i < LEG_ANCHORS.length - 1; i++) {
        const [y0, f0] = LEG_ANCHORS[i], [y1, f1] = LEG_ANCHORS[i + 1];
        if (y <= y0 && y >= y1) return f0 + (f1 - f0) * ss(y0, y1, y);
      }
      return 1;
    };
    // محور الرجل من العظام (فضاء الموديل)
    const bones = {};
    root.traverse(o => { if (o.isBone && o.name) bones[o.name] = o; });
    const bp = n => (bones[n] ? root.worldToLocal(new THREE.Vector3().setFromMatrixPosition(bones[n].matrixWorld)) : null);
    const axis = {};
    for (const side of ['l', 'r']) {
      const pts = ['thigh_' + side, 'shin_' + side, 'foot_' + side].map(bp).filter(Boolean);
      if (pts.length) axis[side] = pts;
    }
    const axisAt = (side, y) => {
      const p = axis[side];
      if (!p || !p.length) return { x: side === 'l' ? 0.11 : -0.11, z: 0.01 };
      for (let i = 0; i < p.length - 1; i++) {
        const a = p[i], b = p[i + 1];
        const lo = Math.min(a.y, b.y), hi = Math.max(a.y, b.y);
        if (y <= hi && y >= lo) {
          const t = (y - a.y) / ((b.y - a.y) || 1e-6);
          return { x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t };
        }
      }
      const near = p.reduce((m, q) => (Math.abs(q.y - y) < Math.abs(m.y - y) ? q : m), p[0]);
      return { x: near.x, z: near.z };
    };
    const tmp = new THREE.Vector3();
    root.traverse(o => {
      if (!o.isSkinnedMesh || !o.geometry || !o.skeleton) return;
      const g = o.geometry, pos = g.attributes.position;
      if (!pos || LEG_DONE.has(g)) return;
      let touched = 0;
      for (let i = 0; i < pos.count; i++) {
        tmp.fromBufferAttribute(pos, i);
        o.localToWorld(tmp); root.worldToLocal(tmp);
        const y = tmp.y;
        const f = factorAt(y);
        if (f >= 0.999) continue;
        // قريب من محور الجسم: من غير ضغط، وانتقال ناعم (مافيش قطع في المنفرج)
        const w = ss(0.015, 0.075, Math.abs(tmp.x));
        if (w <= 0) continue;
        const side = tmp.x >= 0 ? 'l' : 'r';
        const ax = axisAt(side, y);
        const k = 1 - (1 - f) * w;
        tmp.x = ax.x + (tmp.x - ax.x) * k;
        tmp.z = ax.z + (tmp.z - ax.z) * k;
        root.localToWorld(tmp); o.worldToLocal(tmp);
        pos.setXYZ(i, tmp.x, tmp.y, tmp.z);
        touched++;
      }
      if (touched) {
        pos.needsUpdate = true;
        g.computeBoundingBox(); g.computeBoundingSphere();
        st.verts += touched; st.meshes++;
      }
      LEG_DONE.add(g);
    });
    LEG_STATS.verts = st.verts; LEG_STATS.meshes = st.meshes;
  } catch (e) { console.warn('[character] slimLegs', e); }
  return st;
}

/* ---------- الجزم الحقيقية: سواد على ميش الموديل + تصغير ---------- */
// (علي ٨:٢٣ م) بوكسات الجزم اللي في chargear هي قطع عتاد زيادة، مش الجزمة اللي
// اللاعب شايفها. الجزمة نفسها فيرتكسات mil_body تحت الكاحل، ولونها جاي من
// التكستشر (زيتوني 128,132,104). عشان تبقى سودة لازم لون على الفيرتكس نفسه،
// وبنفس الحركة بنصغّرها ٠٫٩٣ حوالين محور القدم عشان تبقى متناسبة مع الرجل الأنحف.
export const BOOT_DARK = 0.055;      // قيمة الفيرتكس (خطّية) — بتضرب في التكستشر
export const BOOT_SHRINK = 0.93;
export const BOOT_TOP = 0.165;       // أعلى نقطة في الجزمة في فضاء الموديل
const BOOT_DONE = new WeakSet();
export const BOOT_STATS = { verts: 0, meshes: 0 };


// ---- ملابس فعلية: قميص / بنطلون / قفاز بألوان مختلفة + ثنيات وظل ----
// خامة الجسم الأصلية شبه لون واحد (متوسطها كاكي ~113/114/91، تباين ضعيف)، فالشخصية كانت
// بتبان مانيكان. بنلوّن الفيرتكسات حسب العظمة المسيطرة (فوق = قميص أخضر زيتوني، تحت
// الوسط = بنطلون بني رملي، الكف = قفاز غامق)، وبنضيف ثنيات عند الكوع والركبة والوسط والإبط
// وتكسير خفيف في اللون. بتضرب في لون الفيرتكس الموجود (الجزم الغامقة بتفضل زي ما هي).
const DRESS_DONE = new WeakSet();
const SHIRT = [0.74, 0.92, 0.66], PANTS = [1.02, 0.80, 0.56], GLOVE_T = [0.55, 0.52, 0.5];
export function dressBody(root) {
  const st = { verts: 0, shirt: 0, pants: 0, glove: 0 };
  if (!root || (typeof window !== 'undefined' && window.__DRESS_OFF)) return st;
  try {
    root.updateMatrixWorld(true);
    const bones = {};
    root.traverse(o => { if (o.isBone && o.name) bones[o.name] = o; });
    const J = n => bones[n] ? root.worldToLocal(new THREE.Vector3().setFromMatrixPosition(bones[n].matrixWorld)) : null;
    // مفاصل الثني: كوع، ركبة، وسط، إبط
    const creases = [];
    for (const sd of ['l', 'r']) {
      const e = J('forearm_' + sd), k = J('shin_' + sd), a = J('upperarm_' + sd);
      if (e) creases.push({ p: e, r: 0.085, d: 0.30 });
      if (k) creases.push({ p: k, r: 0.10, d: 0.26 });
      if (a) creases.push({ p: a.clone().add(new THREE.Vector3(0, -0.06, 0)), r: 0.08, d: 0.20 });
    }
    const hp = J('hips'); if (hp) creases.push({ p: hp.clone().add(new THREE.Vector3(0, 0.12, 0)), r: 0.11, d: 0.18 });
    const tmp = new THREE.Vector3();
    root.traverse(o => {
      if (!o.isSkinnedMesh || !o.geometry || !o.skeleton) return;
      if (((o.material && o.material.name) || '') !== 'mil_body') return;
      const g = o.geometry, pos = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight;
      if (!pos || !si || !sw || DRESS_DONE.has(g)) return;
      const bn = o.skeleton.bones;
      let col = g.attributes.color;
      if (!col) { col = new THREE.BufferAttribute(new Float32Array(pos.count * 3).fill(1), 3); g.setAttribute('color', col); }
      const nrm = g.attributes.normal;
      for (let i = 0; i < pos.count; i++) {
        tmp.fromBufferAttribute(pos, i); o.localToWorld(tmp); root.worldToLocal(tmp);
        if (tmp.y <= BOOT_TOP + 0.02) continue;          // الجزمة: darkBoots
        // العظمة المسيطرة
        let bi = 0, bw = -1;
        for (let k = 0; k < 4; k++) { const w = sw.getComponent(i, k); if (w > bw) { bw = w; bi = si.getComponent(i, k); } }
        const nm = String((bn[bi] && bn[bi].name) || '').toLowerCase();
        const c0 = col.getX(i), c1 = col.getY(i), c2 = col.getZ(i);
        const isGlove = Math.abs(c0 - 0.34) < 0.02 && Math.abs(c1 - 0.26) < 0.02;
        let t, kind;
        if (/hand|finger|thumb/.test(nm)) { if (isGlove) continue; t = GLOVE_T; kind = 'glove'; }
        else if (/thigh|shin|calf|foot|toe|hips|pelvis/.test(nm) || tmp.y < 0.93) { t = PANTS; kind = 'pants'; }
        else if (/spine|chest|clav|shoulder|upperarm|forearm|neck|head/.test(nm)) { if (/head/.test(nm) && !/neck/.test(nm)) continue; t = SHIRT; kind = 'shirt'; }
        else continue;
        let f = 1;
        // ثنيات: ظل غامق جوّه نطاق المفصل
        for (const c of creases) {
          const d = tmp.distanceTo(c.p);
          if (d < c.r * 2) f *= 1 - c.d * Math.exp(-(d * d) / (c.r * c.r));
        }
        // تكسير القماش: خطوط مائلة خفيفة + تنويع بطيء
        const wr = Math.sin(tmp.y * 85 + tmp.x * 38 + tmp.z * 21) * 0.045 + Math.sin(tmp.y * 31 - tmp.x * 55) * 0.035;
        const mott = Math.sin(tmp.x * 23 + tmp.z * 17) * Math.sin(tmp.y * 19) * 0.05;
        f *= 1 + (kind === 'glove' ? 0 : wr + mott);
        // الأسطح اللي بتبص لتحت أغمق (ظل داخلي)
        if (nrm) { const ny = nrm.getY(i); if (ny < 0) f *= 1 + ny * 0.14; }
        col.setXYZ(i, c0 * t[0] * f, c1 * t[1] * f, c2 * t[2] * f);
        st.verts++; st[kind]++;
      }
      col.needsUpdate = true;
      const ms = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of ms) if (m) { m.vertexColors = true; m.needsUpdate = true; }
      DRESS_DONE.add(g);
    });
    if (typeof window !== 'undefined') window.__DRESSINFO = st;
  } catch (e) { console.warn('[character] dressBody', e); }
  return st;
}
export function darkBoots(root) {
  const st = { verts: 0, meshes: 0 };
  if (!root) return st;
  try {
    root.updateMatrixWorld(true);
    const bones = {};
    root.traverse(o => { if (o.isBone && o.name) bones[o.name] = o; });
    const tmp = new THREE.Vector3();
    root.traverse(o => {
      if (!o.isSkinnedMesh || !o.geometry || !o.skeleton) return;
      const mat = (o.material && o.material.name) || '';
      if (mat !== 'mil_body') return;
      const g = o.geometry, pos = g.attributes.position;
      if (!pos || BOOT_DONE.has(g)) return;
      // محور القدم في فضاء الموديل
      const faxis = {};
      for (const side of ['l', 'r']) {
        const b = bones['foot_' + side];
        faxis[side] = b ? root.worldToLocal(new THREE.Vector3().setFromMatrixPosition(b.matrixWorld)) : null;
      }
      let col = g.attributes.color;
      if (!col) {
        col = new THREE.BufferAttribute(new Float32Array(pos.count * 3).fill(1), 3);
        g.setAttribute('color', col);
      }
      let touched = 0;
      for (let i = 0; i < pos.count; i++) {
        tmp.fromBufferAttribute(pos, i);
        o.localToWorld(tmp); root.worldToLocal(tmp);
        if (tmp.y > BOOT_TOP) continue;
        const side = tmp.x >= 0 ? 'l' : 'r';
        const ax = faxis[side];
        if (ax) {
          tmp.x = ax.x + (tmp.x - ax.x) * BOOT_SHRINK;
          tmp.z = ax.z + (tmp.z - ax.z) * BOOT_SHRINK;
        }
        root.localToWorld(tmp); o.worldToLocal(tmp);
        pos.setXYZ(i, tmp.x, tmp.y, tmp.z);
        // الجوانتي (fixShape) بيلوّن الكفوف بني — ما ندهسش عليه
        const c0 = col.getX(i), c1 = col.getY(i), c2 = col.getZ(i);
        const isGlove = Math.abs(c0 - 0.34) < 0.02 && Math.abs(c1 - 0.26) < 0.02;
        if (!isGlove) col.setXYZ(i, BOOT_DARK, BOOT_DARK, BOOT_DARK);
        touched++;
      }
      if (touched) {
        pos.needsUpdate = true; col.needsUpdate = true;
        g.computeBoundingBox(); g.computeBoundingSphere();
        const ms = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of ms) if (m) { m.vertexColors = true; m.needsUpdate = true; }
        st.verts += touched; st.meshes++;
      }
      BOOT_DONE.add(g);
    });
    BOOT_STATS.verts = st.verts; BOOT_STATS.meshes = st.meshes;
  } catch (e) { console.warn('[character] darkBoots', e); }
  return st;
}

export function slimSleeves(root, k) {
  const F = (k === undefined || k === null) ? SLEEVE_SLIM : k;
  const st = { before: 0, after: 0, verts: 0, meshes: 0, k: F };
  if (!root) return st;
  try {
    root.updateMatrixWorld(true);
    const bones = {};
    root.traverse(o => { if (o.isBone && o.name) bones[o.name] = o; });
    const axes = {};
    const wpos = n => bones[n] ? new THREE.Vector3().setFromMatrixPosition(bones[n].matrixWorld) : null;
    for (const side of ['l', 'r']) {
      const pu = wpos('upperarm_' + side), pf = wpos('forearm_' + side), ph = wpos('hand_' + side);
      if (!pu) continue;
      let d = pf ? pf.clone().sub(pu) : null;
      if (!d || d.lengthSq() < 1e-9) d = new THREE.Vector3(side === 'l' ? 1 : -1, 0, 0);
      const Larm = (pf ? pu.distanceTo(pf) : 0) + ((pf && ph) ? pf.distanceTo(ph) : 0);
      axes['upperarm_' + side] = { a: pu, d: d.normalize(), L: Larm || 0.3 };
    }
    if (!axes.upperarm_l && !axes.upperarm_r) return st;
    const tmp = new THREE.Vector3();
    const ss = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
    root.traverse(o => {
      if (!o.isSkinnedMesh || !o.geometry || !o.skeleton) return;
      const g = o.geometry;
      const pos = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight;
      if (!pos || !si || !sw) return;
      if (SLEEVE_DONE.has(g)) return;
      const names = o.skeleton.bones.map(b => (b && b.name) || '');
      let touched = 0;
      for (let i = 0; i < pos.count; i++) {
        // وزن السلسلة كلها (عضد + ساعد + ترقوة) لكل ناحية — مش العضد لوحده.
        // الكم مش كله على عظمة واحدة: أوسع فيرتكس فيه وزن عضد ٠٫٥-٠٫٧ والباقي على
        // الترقوة، فلما ضغطنا العضد لوحده الفيرتكس التانية فضلت مكانها وطلعت
        // شرائح مدبّبة. المجموع ده بيتغيّر بسلاسة على الميش فمفيش خطوة.
        let side = null, wt = 0;
        const acc = { l: 0, r: 0 };
        for (let c = 0; c < 4; c++) {
          const wv = sw.getComponent(i, c);
          if (!(wv > 0)) continue;
          const bn = names[si.getComponent(i, c)] || '';
          const m = /^(upperarm|forearm|shoulder)_([lr])$/i.exec(bn);
          if (!m) continue;
          acc[m[2].toLowerCase()] += wv;
        }
        if (acc.l >= acc.r) { side = 'l'; wt = acc.l; } else { side = 'r'; wt = acc.r; }
        if (wt <= 0.10) continue;
        const ax = axes['upperarm_' + side];
        if (!ax) continue;
        tmp.fromBufferAttribute(pos, i);
        o.localToWorld(tmp);                 // الموديل في الرست، فمفيش تشوه سكينينج
        const rel = tmp.clone().sub(ax.a);
        const axial = rel.dot(ax.d);
        const perp = rel.clone().addScaledVector(ax.d, -axial);
        const r = perp.length();
        const t = ax.L > 1e-6 ? axial / ax.L : 0;
        // الضغط بيتحكم فيه المكان على طول الدراع، مش مقدار الوزن: البوابة على الوزن
        // بتشبع بسرعة (٠٫١→٠٫٤٥) والمنحدر على المحور ناعم (٠→٠٫٢٢ و٠٫٧٢→١).
        // الاعتماد على الوزن لوحده كان بيعمل خطوة بين فيرتكس ٠٫٥ و٠٫٤٩ فنفس الحلقة.
        const gate = ss(0.05, 0.55, wt);
        // أول ١٢٪ من طول الدراع بضغط أقل عشان قمة الكم تفضل مغطّية مفصل الكتف
        const ramp = (1 - ss(0.72, 1.02, t)) * (1 - 0.45 * (1 - ss(0.00, 0.12, t)));
        const f = F * gate * ramp;
        if (f <= 0.002) continue;
        // القياس على مقطع الكم نفسه (وزن > ٠٫٥ والنص الأوسط من العضد)
        if (wt > 0.5 && t > 0.2 && t < 0.7) {
          if (r > st.before) st.before = r;
          const ra = r * (1 - f);
          if (ra > st.after) st.after = ra;
        }
        perp.multiplyScalar(1 - f);
        tmp.copy(ax.a).addScaledVector(ax.d, axial).add(perp);
        o.worldToLocal(tmp);
        pos.setXYZ(i, tmp.x, tmp.y, tmp.z);
        touched++;
      }
      if (touched) {
        pos.needsUpdate = true;
        SLEEVE_DONE.add(g);
        st.verts += touched; st.meshes++;
        if (g.boundingSphere) g.computeBoundingSphere();
      }
    });
    // العرض المقطعي = القطر (٢ × أقصى بعد عن المحور)
    st.before = +(st.before * 2).toFixed(4);
    st.after = +(st.after * 2).toFixed(4);
    SLEEVE_STATS.before = st.before; SLEEVE_STATS.after = st.after;
    SLEEVE_STATS.verts = st.verts; SLEEVE_STATS.meshes = st.meshes; SLEEVE_STATS.k = F;
  } catch (e) { console.warn('[character] slimSleeves', e); }
  return st;
}

/* ================= صوابع ونعال من هندسة الميش نفسه =================
   الإضافة بتحصل في فضاء العالم على الفيرتكس، والفيرتكس بتتحسب بمعادلة السكينينج
   الحقيقية: world = meshWorld · bindMatrixInverse · boneMatrix · v.
   من غير bindMatrixInverse الأماكن بتطلع بعيدة عن الجوانتي بحوالي ١٠ سم (ده اللي
   كان بيخلي الصوابع تطفو جانب الإيد)، وده اتقاس بالفريم قبل وبعد.
   القطع بتتعلّق بالعظمة بـattach فبتتبع الأنيميشن. */
export const EXTRA_STATS = { models: 0, fingers: 0, boots: 0 };
// فلاج: صناديق الصوابع (٣٠×١٤ مم) مش بتتعمل خالص — الجوانتي في الموديل فيه صوابع.
// true ترجّعها. النعل مش مشمول، سايبه بقصد.
const FINGER_BOXES = false;
const FINGER_MAT = new THREE.MeshLambertMaterial({ color: 0x7d6d4d, roughness: 1, metalness: 0 });
const SOLE_MAT = new THREE.MeshLambertMaterial({ color: 0x1d1f22, roughness: 0.95, metalness: 0 });   // أسود فحمي بدل البني البرتقالي
// (علي ٨:٢٨ م) لوح النعل الإضافي كان بيبان مستطيل أسود فلات تحت/ورا الكعب —
// قِسته في اللعبة: بوكس ٠٫٢٩×٠٫٢٤ م (الجزمة نفسها ٠٫١٠ عرض × ٠٫٢٠ عمق)،
// يعني أوسع من الجزمة بأكتر من الضعف وطالع منها ورا. الجزمة بقت سودة في
// ميش الموديل نفسها (darkBoots)، فالنعل الإضافي مش محتاجينه أصلاً.
const SOLE_PLATES = false;

export function upgradeBodyExtras(root) {
  if (!root || (root.userData && root.userData.__extras)) return 0;
  let body = null;
  root.traverse(o => { if (!body && o.isSkinnedMesh && o.material && (o.material.name || '').toLowerCase() === 'mil_body') body = o; });
  if (!body || !body.geometry || !body.geometry.attributes.skinIndex) return 0;
  if (root.userData) root.userData.__extras = true;
  try { root.updateMatrixWorld(true); if (body.skeleton && body.skeleton.update) body.skeleton.update(); } catch (e) {}
  const geo = body.geometry, pos = geo.attributes.position, si = geo.attributes.skinIndex, sw = geo.attributes.skinWeight;
  const bones = body.skeleton.bones, bm = body.skeleton.boneMatrices;
  const mw = body.matrixWorld.clone(), binv = body.bindMatrixInverse.clone();
  const boneIdx = n => bones.findIndex(b => b && b.name === n);
  const vertsOf = (name, thr) => {
    const bi = boneIdx(name); const out = [];
    if (bi < 0) return out;
    const M = new THREE.Matrix4().fromArray(Array.from(bm.subarray(bi * 16, bi * 16 + 16)));
    const full = mw.clone().multiply(binv).multiply(M);
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      let w = 0;
      for (let k = 0; k < 4; k++) if (si.getComponent(i, k) === bi) w += sw.getComponent(i, k);
      if (w < thr) continue;
      v.set(pos.getX(i), pos.getY(i), pos.getZ(i)).applyMatrix4(full);
      out.push([v.x, v.y, v.z]);
    }
    return out;
  };
  const bbox = list => {
    const mn = [Infinity, Infinity, Infinity], mx = [-Infinity, -Infinity, -Infinity];
    for (const p of list) for (let k = 0; k < 3; k++) { if (p[k] < mn[k]) mn[k] = p[k]; if (p[k] > mx[k]) mx[k] = p[k]; }
    return { mn, mx };
  };
  const put = (boneName, mesh, p) => {
    const bn = bones.find(b => b && b.name === boneName);
    if (!bn) return false;
    mesh.position.set(p[0], p[1], p[2]);
    mesh.updateMatrixWorld(true);
    bn.attach(mesh);
    return true;
  };
  let n = 0;
  // مصفوفة العظمة الكاملة (سكينينج) — منها بنجيب فضاء العظمة نفسه.
  const boneMat = name => {
    const bi = boneIdx(name);
    if (bi < 0) return null;
    return mw.clone().multiply(binv).multiply(new THREE.Matrix4().fromArray(Array.from(bm.subarray(bi * 16, bi * 16 + 16))));
  };
  for (const side of ['l', 'r']) {
    // ---- الصوابع: في فضاء عظمة الإيد ----
    // أصل العظمة هو الرسغ، فالمحور اللي عليه أكبر امتداد هو اتجاه الصوابع، والطرف
    // الأبعد هو أطرافها. الصندوق بيتعلّق بـadd جوه العظمة فمحاوره محاور الإيد
    // بالظبط، وجزؤه الداخلي جوه الجوانتي ٨ مم — مفيش فراغ ولا دوران غلط.
    const hv = vertsOf('hand_' + side, 0.5);
    const H = boneMat('hand_' + side);
    const bn = bones.find(b => b && b.name === 'hand_' + side);
    if (hv.length > 8 && H && bn) {
      const Hi = H.clone().invert();
      const loc = hv.map(p => new THREE.Vector3(p[0], p[1], p[2]).applyMatrix4(Hi));
      const mn = [Infinity, Infinity, Infinity], mx = [-Infinity, -Infinity, -Infinity];
      for (const v of loc) for (let k = 0; k < 3; k++) { const q = v.getComponent(k); if (q < mn[k]) mn[k] = q; if (q > mx[k]) mx[k] = q; }
      const ext = [mx[0] - mn[0], mx[1] - mn[1], mx[2] - mn[2]];
      let a = 0; if (ext[1] > ext[a]) a = 1; if (ext[2] > ext[a]) a = 2;
      const sgn = mx[a] >= -mn[a] ? 1 : -1;
      const b = (a + 1) % 3, c = (a + 2) % 3;
      const spread = Math.min(0.021, Math.max(0.013, ext[b] * 0.26));
      const len = 0.030, th = 0.014;
      for (let i = 0; i < 4 && FINGER_BOXES; i++) {
        const dims = [th, th, th]; dims[a] = len;
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(dims[0], dims[1], dims[2]), FINGER_MAT);
        const p = [0, 0, 0];
        p[a] = sgn > 0 ? mx[a] - 0.008 + len / 2 : mn[a] + 0.008 - len / 2;
        p[b] = (mn[b] + mx[b]) / 2 + (i - 1.5) * spread;
        p[c] = (mn[c] + mx[c]) / 2;
        mesh.position.set(p[0], p[1], p[2]);
        bn.add(mesh); n++; EXTRA_STATS.fingers++;
      }
    }
    // ---- النعل: من بصمة الجزمة نفسها، جوه الحدود، مش صندوق حوالين القدم كلها ----
    const fv = SOLE_PLATES ? vertsOf('foot_' + side, 0.5).concat(vertsOf('toe_' + side, 0.5)) : [];
    if (fv.length > 8) {
      let ymin = Infinity; for (const p of fv) if (p[1] < ymin) ymin = p[1];
      // الفيرتكس اللي فوق الكاحل بتتشال — دي اللي كانت بتخلي النعل أوسع وأطول من الجزمة
      const low = fv.filter(p => p[1] < ymin + 0.022);
      if (low.length > 6) {
        let cx = 0, cz = 0; for (const p of low) { cx += p[0]; cz += p[2]; } cx /= low.length; cz /= low.length;
        let sxx = 0, sxz = 0, szz = 0;
        for (const p of low) { const dx = p[0] - cx, dz = p[2] - cz; sxx += dx * dx; sxz += dx * dz; szz += dz * dz; }
        const ang = 0.5 * Math.atan2(2 * sxz, sxx - szz);       // اتجاه القدم في المستوى الأفقي
        const ux = Math.cos(ang), uz = Math.sin(ang);            // المحور الطويل
        const vx = -uz, vz = ux;                                 // المحور العريض
        let lmn = Infinity, lmx = -Infinity, wmn = Infinity, wmx = -Infinity;
        for (const p of low) {
          const dx = p[0] - cx, dz = p[2] - cz;
          const l = dx * ux + dz * uz, w = dx * vx + dz * vz;
          if (l < lmn) lmn = l; if (l > lmx) lmx = l; if (w < wmn) wmn = w; if (w > wmx) wmx = w;
        }
        // بصمة الأرض بس (أقل ٢٢ مم) ومقلّصة ١٠٪ — النعل ما بيطلعش بره الجزمة
        const L = (lmx - lmn) * 0.80, W = (wmx - wmn) * 0.78;
        const px = cx + ux * ((lmx + lmn) / 2) + vx * ((wmn + wmx) / 2);
        const pz = cz + uz * ((lmx + lmn) / 2) + vz * ((wmn + wmx) / 2);
        const sole = new THREE.Mesh(new THREE.BoxGeometry(W, 0.012, L), SOLE_MAT);
        sole.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(ux, 0, uz));
        // ٦ مم بس تحت الجزمة، ومفيش كعب منفصل — الكعب كان هو اللي طالع ورا القدم
        if (put('foot_' + side, sole, [px, ymin + 0.002, pz])) { n++; EXTRA_STATS.boots++; }
      }
    }
  }
  EXTRA_STATS.models++;
  return n;
}

/* النظارة كانت طايرة فوق حرف الخوذة بفاصل — بتنزل ٢٦ مم وتتقدم ٤ مم عشان تقعد
   على الحرف. الجيومتري بتتنسخ قبل التعديل عشان ما تتغيرش النسخة الأصلية. */
export function seatVisor(sc) {
  let g = null;
  if (sc) sc.traverse(o => { if (!g && o.isMesh && o.material && (o.material.name || '').toLowerCase() === 'mil_goggles') g = o; });
  if (!g || !g.geometry) return 0;
  const geo = g.geometry.clone();
  geo.translate(0, -0.026, 0.004);
  geo.computeBoundingSphere();
  g.geometry = geo;
  return 1;
}

export function make(index, opts) {
  const o = opts || {};
  if (!base) return null;
  const vRaw = variantsList.length ? variantsList[((index | 0) % variantsList.length + variantsList.length) % variantsList.length] : null;
  const teamKey = teamKeyOf(o.teamColor);
  const v = teamKey ? teamVariant(vRaw, teamKey) : vRaw;
  const skinId = (o.skin && v && v.skins && v.skins[o.skin]) ? o.skin : ((v && v.default_skin) || 'desert');
  const vScene = baseSceneOf(v);
  // مشهد ملون واحد لكل (تنويعة، سكن) بيتعمل مرة واحدة، وكل بوت/لاعب بيعمل clone منه.
  // قبل كده كل make كانت بتعمل clone لـ~١٢ مادة، و٢٠ بوت = ~٢٤٠ مادة وبرامج شيدر زيادة على الموبايل.
  const pv = paintedScene(v, skinId);
  const root = skeletonClone(pv || vScene || base);
  const h0 = (vScene && vScene.userData.bodyH) || baseHeight;
  // الطول = المطلوب × فرق طول الشخصية (hscale)، والعرض لوحده (wscale) = بنية الجسم.
  // الاتنين في variants.json، فالفرق بين شخصية وتانية بيتشاف واقفين جانب بعض.
  const s = ((o.height || 1.75) / h0) * ((v && v.hscale) || 1);
  // العرض بيتقصّ عند 1.06: 1.14 كانت بتخلي الجسم عريض شبه درع مش جندي
  const w = Math.min((v && v.wscale) || 1, 1.06);
  root.scale.set(s * w, s, s * w);
  if (!vScene) applyVariant(root, v);
  try { toneBody(root, v, skinId); } catch (e) { console.warn('[character] tone', e); }
  // حماية من الأخضر الفسفوري: أي مادة لونها أخضر مشبع (g أعلى بكتير من r و b)
  // بترجع للخامة الأصلية (أبيض = التكستشر زي ما هي) أو خاكي محايد لو مفيش map.
  // علي: «شخصية رمادي/بيج عادية أحسن ميت مرة من شخصية خضراء فسفورية».
  try {
    root.traverse(o2 => {
      if (!o2.isMesh) return;
      const ms = Array.isArray(o2.material) ? o2.material : [o2.material];
      for (const m of ms) {
        if (!m || !m.color) continue;
        const c = m.color;
        if (c.g > c.r * 1.18 && c.g > c.b * 1.18) {
          c.setHex(m.map ? 0xffffff : 0x7a7666);
          m.needsUpdate = true;
        }
      }
    });
  } catch (e) { console.warn('[character] green guard', e); }
  fixNormals(root);
  // نسب الجسم: راس أصغر شوية + صدر أعرض (بون سكيل، مش تعديل ميش) — الفرق بين
  // دمية كرتونية وجندي. الأنيميشن بيلف العظام بس، مش بيغيّر مقاساتها، فمفيش كليب بيتكسر.
  // نسب الجسم على العظام نفسها (مش سكيل عام على الموديل كله): الراس أصغر،
  // الكتفين أعرض، الدراعات والرجلين أطول. سكيل العظمة بيمتد لأولادها، فطول
  // عظمة الفخذ بيطوّل الرجل كلها، وطول عضد الدراع بيطوّل الدراع كلها.
  try {
    const hb = root.getObjectByName('head');
    if (hb) hb.scale.setScalar(0.84);
    const cb = root.getObjectByName('chest');
    if (cb) cb.scale.set(1.14, 1.0, 1.05);          // كتفين أعرض
    for (const n of ['upperarm_l', 'upperarm_r']) {
      const b = root.getObjectByName(n); if (b) b.scale.set(1.08, 1.16, 1.16);
    }
    for (const n of ['forearm_l', 'forearm_r']) {
      const b = root.getObjectByName(n); if (b) b.scale.set(1.07, 1.10, 1.10);
    }
    // الرجلين كانت متطوّلة 1.09/1.07 فالبطل بيبان رجليه أطول من جذعه (شكوى علي).
    // قصّرناها والطول راح للجذع بدل الرجلين.
    // الرجلين كانت رفيعة أوي (شكوى علي: «الرجلين رفيعين والرجل صغيرة»)
    for (const n of ['thigh_l', 'thigh_r']) {
      const b = root.getObjectByName(n); if (b) b.scale.set(1.13, 1.02, 1.13);
    }
    for (const n of ['shin_l', 'shin_r']) {
      const b = root.getObjectByName(n); if (b) b.scale.set(1.11, 1.01, 1.11);
    }
    for (const n of ['foot_l', 'foot_r']) {
      const b = root.getObjectByName(n); if (b) b.scale.set(1.14, 1.10, 1.16);
    }
    for (const n of ['spine', 'spine1']) {
      const b = root.getObjectByName(n); if (b) b.scale.set(1, 1.06, 1);
    }
    // تقصير الرجلين بيرفع القدم عن الأرض؛ بننزّل الحوض بنفس الفرق عشان القدم
    // ترجع لنفس ارتفاعها الأصلي (-0.031) والموديل مايبقاش طاير.
    root.updateMatrixWorld(true);
    const _fy = Math.min(
      (root.getObjectByName('foot_l') || root).getWorldPosition(new THREE.Vector3()).y,
      (root.getObjectByName('foot_r') || root).getWorldPosition(new THREE.Vector3()).y);
    const _hipsB = root.getObjectByName('hips');
    if (_hipsB && isFinite(_fy) && Math.abs(_fy + 0.031) > 0.004) {
      _hipsB.position.y += (-0.031 - _fy) / (root.scale.y || 1);
    }
    // الطول اللي زاد من تطويل الرجلين والدراعات بيترجع لطوله المطلوب، عشان
    // الشخصية تفضل ١٫٧٥ مش ١٫٩. القدمان عند y≈0 فالسكيل حوالين الأصل مش بيرفعها.
    root.updateMatrixWorld(true);
    const _v = new THREE.Vector3();
    const fy = Math.min(
      (root.getObjectByName('foot_l') || root).getWorldPosition(_v).y,
      (root.getObjectByName('foot_r') || root).getWorldPosition(_v).y);
    const hy2 = (root.getObjectByName('head') || root).getWorldPosition(_v).y;
    const est = Math.max(hy2 - fy + 0.135, 0.5);
    const k = (o.height || 1.75) / est;
    if (isFinite(k) && k > 0.5 && k < 2) root.scale.multiplyScalar(k);
  } catch (e) {}
  if (o.yaw !== undefined) root.rotation.y = o.yaw;
  root.userData.variant = v ? v.id : null;
  root.userData.skin = skinId;
  root.userData.bodyH = +(h0 * s).toFixed(3);
  try { chargear.setSleeveColor(sleeveColorOf(root), sleeveColorOf(root, LEG_GAIN)); } catch (e) {}
  setTimeout(() => { try { hideBrokenDecals(root); } catch (e) {} }, 2500);
  try { attachGear(root, v, skinId); } catch (e) { console.warn('[character] gear', e); }
  if (!(typeof window !== 'undefined' && window.__LEGSLIM_OFF)) { try { slimLegs(root); } catch (e) { console.warn('[character] legs', e); } }
  if (!(typeof window !== 'undefined' && window.__LEGSLIM_OFF)) { try { darkBoots(root); } catch (e) { console.warn('[character] boots', e); } try { dressBody(root); } catch (e) { console.warn('[character] dress', e); } }
  // قبل setEnemy عشان الباد ياخد صبغة العدو زي باقي الزي
  if (o.enemy) { try { setEnemy(root, true, o.enemyStrength); } catch (e) {} }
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
  // صوابع ونعال بعد ما الوضعية اتطبّقت (الفيرتكس بتتحسب في وضع الوقوف)
  try { upgradeBodyExtras(root); } catch (e) { console.warn('[character] extras', e); }
  root.userData.rig = rig;
  root.userData.play = (name, fade) => playRig(rig, name, fade);
  addBlob(root, s);
  // آخر نقطة قبل ما الشخصية تتستخدم: نورمالز كل ميش لازم تطابق الجيومتري هنا
  try { fixNormals(root); } catch (e) {}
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

// ---- إحساس الحركة (ببجي): سرعة الخطوة + ميل الجسم ----
// الكليب معمول لسرعة معيّنة؛ لو الأرض أسرع/أبطأ بنعدّل زمن التشغيل بدل ما نغيّر
// الكليب نفسه. الأرقام م/ث: مشي ~١.٩، جري ~٥.٢. الحدود ٠.٧–١.٥ عشان ما يبقاش
// فيلم سريع ولا زحف.
// سرعات وكيل الحركة في player.js: جري 6.0 · هرولة 4.8 · قعود 3.4 · انبطاح 1.2 · تصويب 1.75
const MOVE_REF = { walk: 4.8, run: 6.0, crouch_walk: 3.4, prone_crawl: 1.2 };
const MOVE_FAM = { crouch: ['crouch_idle', 'crouch_walk'], prone: ['prone_idle', 'prone_crawl'], slide: ['slide_idle', 'slide_idle'] };
const MOVE_CLAMP = [0.7, 1.5];
/* سرعة الأرض الأصلية لكل كليب — مقيسة من الكليب نفسه (مسافة القدم في الخطوة ÷ مدة الدورة):
   walk ٠٫٥٧٥م/خطوة × ٢ في ٠٫٨٧ث = ١٫٣٢م/ث · run ٠٫٧١٨م × ٢ في ٠٫٦ث = ٢٫٣٩م/ث. */
const CLIP_GROUND = { walk: 1.32, run: 2.39, crouch_walk: 1.32, prone_crawl: 0.5 };
const CLIP_TS = [0.75, 2.5];
// القيم دي مضافة على ميل الكليب نفسه (الكليب بيميل لورا ~-0.02 مشي و~-0.10 جري)،
// فالنتيجة الصافية اللي بتتشاف: مشي ~0.06، جري ~0.16 راديان لقدام.
const LEAN = { walk: 0.078, run: 0.259, crouch: 0.09 };
function spineBone(rig) {
  if (rig.spine !== undefined) return rig.spine;
  let b = null;
  try {
    rig.root.traverse(o => {
      if (b || !o.isBone) return;
      const n = String(o.name || '').toLowerCase();
      if (n === 'spine1' || n === 'spine_01' || n === 'spine' || n === 'chest') b = o;
    });
  } catch (e) {}
  rig.spine = b;
  return b;
}
function applyLean(rig, want, spd) {
  const b = spineBone(rig);
  if (!b) return;
  const base = LEAN[want] || 0;
  // الميل بيزيد مع السرعة الفعلية جوه نفس الحالة، وبيرجع صفر في الوقوف.
  const k = want === 'run' ? base * Math.min(1, Math.max(0.5, spd / MOVE_REF.run)) : base;
  b.rotation.x += k;
}

// ---------- IK للإيد الشمال على حاضن السلاح ----------
/* الأرقام الثابتة في poses.js مش هتعرف تحط الكف على الحاضن: السلاح نفسه بياخد
   لفّته من الكاميرا كل فريم (aimHeldGun في main.js)، فمكان الحاضن بيتغيّر مع كل
   وضع. الحل: نقطة الحاضن في الفراغ العالمي، وحل الذراع تحليليًا كل فريم بعد الميكسر.
   ترتيب المصادر: window.__saqrHG().point (نقطة لايف من وكيل الأسلحة) ←
   heldGun.userData.hgWorld ← hgLocal احتياطية من موديل السلاح.
   الوزن بيتلاشى على ٠٫٢ ثانية عشان مفيش قفزة، ولما مفيش نقطة بنسيب الوضعية زي ما هي. */
const IK = {
  on: true,
  pole: new THREE.Vector3(-0.55, -1.0, 0.35),   // فراغ الشخصية: شمال/تحت/ورا (الكوع)
  poleR: new THREE.Vector3(0.75, -1.0, 0.25),   // الكوع اليمين: يمين/تحت/ورا
  carry: new THREE.Vector3(0.11, -0.24, -0.28), // هدف كف اليمين نسبة لعظمة الصدر (لحد ما نقطة المقبض توصل)
  handOffR: new THREE.Euler(0, 0, 0, 'YXZ'),
  rightOn: true,
  hgLocal: new THREE.Vector3(0, -0.01, -0.20),  // احتياطي: نقطة الحاضن في فراغ السلاح
  handOff: new THREE.Euler(0, 0, 0, 'YXZ'),     // لفّة الكف نسبة للسلاح
  fade: 4.5,
  skip: ['prone_idle', 'prone_crawl', 'slide_idle'],
  dbg: null,
};
const _ikS = new THREE.Vector3(), _ikE = new THREE.Vector3(), _ikW = new THREE.Vector3();
const _ikD = new THREE.Vector3(), _ikP = new THREE.Vector3(), _ikT = new THREE.Vector3(), _ikX = new THREE.Vector3(), _ikG = new THREE.Vector3();
const _ikC = new THREE.Vector3(), _ikC2 = new THREE.Vector3();
const _ikQ = new THREE.Quaternion(), _ikQ2 = new THREE.Quaternion(), _ikQp = new THREE.Quaternion(), _ikQw = new THREE.Quaternion();


export function ikBoneNames(rig) {
  const g = n => rig.root.getObjectByName(n) || null;
  rig.ikArm = g('upperarm_l'); rig.ikFore = g('forearm_l'); rig.ikHand = g('hand_l');
  return !!(rig.ikArm && rig.ikFore && rig.ikHand);
}

/* يلفّ bone عشان الاتجاه من مكانه لـchild يبقى على اتجاه target، بوزن w. */
function ikAim(bone, child, target, w) {
  bone.updateWorldMatrix(true, false);
  child.updateWorldMatrix(true, false);
  bone.getWorldPosition(_ikS);
  child.getWorldPosition(_ikE);
  _ikD.copy(_ikE).sub(_ikS);
  const L = _ikD.length();
  if (L < 1e-6) return false;
  _ikD.multiplyScalar(1 / L);
  _ikT.copy(target).sub(_ikS);
  if (_ikT.lengthSq() < 1e-8) return false;
  _ikT.normalize();
  _ikQ.setFromUnitVectors(_ikD, _ikT);
  bone.getWorldQuaternion(_ikQw);
  _ikQ2.copy(_ikQ).multiply(_ikQw);
  bone.parent.getWorldQuaternion(_ikQp).invert();
  _ikQ2.premultiply(_ikQp);
  if (w >= 0.999) bone.quaternion.copy(_ikQ2); else bone.quaternion.slerp(_ikQ2, w);
  bone.updateWorldMatrix(false, false);
  return true;
}

function ikGunOf(root) {
  // السلاح بيتركّب على جروب اللاعب (main.js: pm.add(wrap)) — والريج جوه الجروب ده،
  // فبنطلع لفوق لحد ما نلاقي heldGun.
  let a = root;
  for (let i = 0; a && i < 4; i++, a = a.parent) {
    const g = a.userData && a.userData.heldGun;
    if (g) return g;
  }
  return null;
}

/* نقطة الوكيل اللايف للاعب بس: {point, axis, right, id, grip}. الـobject بيرجع
   طول ما فيه سلاح في الإيد — point بيبقى null للمسدس، grip بيبقى null للسكينة
   والقنبلة. فبنفحص النقطة نفسها، مش الـobject. */
function ikHgOf(rig) {
  const pm = (typeof window !== 'undefined' && window.__PMODEL) ? window.__PMODEL() : null;
  if (!pm || (pm !== rig.root && pm !== rig.root.parent) || typeof window.__saqrHG !== 'function') return null;
  try { return window.__saqrHG(); } catch (e) { return null; }
}

function ikTargetOf(rig) {
  const root = rig.root, gun = ikGunOf(root);
  if (!gun || !gun.visible || !gun.parent) return null;
  const h = ikHgOf(rig);
  if (h && h.point) return _ikG.copy(h.point);
  const owner = gun.parent;
  const ud = (owner && owner.userData) || {};
  if (ud.hgNone) return null;
  /* نقطة الحاضن بتتحسب في main.js بعد الرندر (updateHandguardPoint) — هنا بنحسبها
     من جديد من hgLocal على مصفوفة السلاح الحالية، عشان الفريم ده مش الفريم اللي فات. */
  if (ud.hgLocal && ud.hgLocal.isVector3) {
    gun.updateWorldMatrix(true, false);
    return _ikG.copy(ud.hgLocal).applyMatrix4(gun.matrixWorld);
  }
  if (gun.userData && gun.userData.hgWorld && gun.userData.hgWorld.isVector3) return _ikG.copy(gun.userData.hgWorld);
  gun.updateWorldMatrix(true, false);
  return gun.localToWorld(_ikG.copy(IK.hgLocal));
}

/* حل سلسلة من عظمتين (عضد/ساعد) عشان الكف يوصل target. دورتين: الأولى بتحل،
   والتانية بتصحّح الخطأ المتبقي (الأولى بتقيس أطوال العظام على الوضعية اللي قبلها).
   بترجع مسافة الكف عن الهدف بالمتر، أو null لو العظام مش موجودة. */
function ikSolveChain(arm, fore, hand, T, poleLocal, w, rig) {
  let L1 = 0, L2 = 0;
  for (let it = 0; it < 2; it++) {
    arm.updateWorldMatrix(true, false); arm.getWorldPosition(_ikS);
    fore.updateWorldMatrix(true, false); fore.getWorldPosition(_ikE);
    hand.updateWorldMatrix(true, false); hand.getWorldPosition(_ikW);
    L1 = _ikS.distanceTo(_ikE); L2 = _ikE.distanceTo(_ikW);
    if (!(L1 > 1e-4 && L2 > 1e-4)) return null;
    const d = Math.min(Math.max(_ikS.distanceTo(T), 0.05), (L1 + L2) * 0.995);
    _ikD.copy(T).sub(_ikS).normalize();
    const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d);
    const hh = Math.sqrt(Math.max(0, L1 * L1 - a * a));
    rig.root.getWorldQuaternion(_ikQw);
    _ikP.copy(poleLocal).applyQuaternion(_ikQw);
    _ikP.addScaledVector(_ikD, -_ikP.dot(_ikD));
    if (_ikP.lengthSq() < 1e-6) _ikP.set(0, -1, 0);
    _ikP.normalize();
    _ikX.copy(_ikS).addScaledVector(_ikD, a).addScaledVector(_ikP, hh);
    ikAim(arm, fore, _ikX, w);
    fore.updateWorldMatrix(true, false); fore.getWorldPosition(_ikE);
    ikAim(fore, hand, T, w);
  }
  hand.updateWorldMatrix(true, false); hand.getWorldPosition(_ikW);
  return _ikW.distanceTo(T);
}

function updateLeftHandIK(rig, dt) {
  if (!IK.on) { rig.ikW = 0; return; }
  const nm = String(rig.cur || '');
  if (rig.emote || IK.skip.indexOf(nm) >= 0) { rig.ikW = 0; return; }
  const T = ikTargetOf(rig);
  if (!T) { rig.ikW = 0; return; }
  if (!rig.ikArm) ikBoneNames(rig);
  const arm = rig.ikArm, fore = rig.ikFore, hand = rig.ikHand;
  if (!arm || !fore || !hand) { rig.ikW = 0; return; }
  rig.ikW = Math.min(1, (rig.ikW || 0) + dt * IK.fade);
  const w = rig.ikW;
  const err = ikSolveChain(arm, fore, hand, T, IK.pole, w, rig);
  if (err === null) { rig.ikW = 0; return; }
  const gun = rig.root.userData.heldGun;
  if (gun && gun.parent) {
    gun.getWorldQuaternion(_ikQw);
    _ikQ2.setFromEuler(IK.handOff);
    _ikQw.multiply(_ikQ2);
    hand.parent.getWorldQuaternion(_ikQp).invert();
    _ikQ2.copy(_ikQp).multiply(_ikQw);
    if (w >= 0.999) hand.quaternion.copy(_ikQ2); else hand.quaternion.slerp(_ikQ2, w);
    hand.updateWorldMatrix(false, false);
  }
  hand.getWorldPosition(_ikW);
  rig.ikErr = err;
  rig.ikTgt = _ikG.toArray().map(v => +v.toFixed(3));
}

/* الإيد اليمين: بتتحل على نقطة المقبض اللايف لو الوكيل بيوفّرها (hg.grip)،
   وإلا على نقطة حمل نسبة لعظمة الصدر. الهدف مش مجمّد في poses.js — بيتغيّر مع
   الوضعية والسلاح، فأي تعديل في زاوية السلاح مش بيبوّظ أرقام. */
function updateRightHandIK(rig, dt) {
  if (!IK.on || !IK.rightOn) { rig.ikWR = 0; return; }
  const nm = String(rig.cur || '');
  if (rig.emote || IK.skip.indexOf(nm) >= 0) { rig.ikWR = 0; return; }
  if (!rig.ikArmR) {
    const g = n => rig.root.getObjectByName(n) || null;
    rig.ikArmR = g('upperarm_r'); rig.ikForeR = g('forearm_r'); rig.ikHandR = g('hand_r');
    rig.ikChest = g('chest') || g('spine1');
  }
  const arm = rig.ikArmR, fore = rig.ikForeR, hand = rig.ikHandR, chest = rig.ikChest;
  if (!arm || !fore || !hand || !chest) { rig.ikWR = 0; return; }
  let T = null;
  const h = ikHgOf(rig);
  /* السلاح نفسه متثبّت على كف اليمين (followHeldGuns في main.js بيحط wrap.position من
     hand_r + heldOff). يعني أي نقطة مشتقّة من السلاح (grip) بتتحرك مع الكف — لو
     استخدمناها هدف للـIK بتبقى حلقة: الكف بيجرّ السلاح، والسلاح بيجرّ الكف، والنتيجة
     انزلاق (مقيس: ١٨٦ مم في وضع الوقوف). فاليمين بتتحل على نقطة حمل ثابتة نسبة
     للصدر، والسلاح بيلحقها. grip بتتحسب كقياس تحقّق بس (hand_r ↔ grip). */
  if (h && h.point) {
    chest.updateWorldMatrix(true, false); chest.getWorldPosition(_ikC);
    rig.root.getWorldQuaternion(_ikQw);
    T = _ikG.copy(IK.carry).applyQuaternion(_ikQw).add(_ikC);
  }
  if (!T) { rig.ikWR = 0; return; }
  rig.ikWR = Math.min(1, (rig.ikWR || 0) + dt * IK.fade);
  const w = rig.ikWR;
  const err = ikSolveChain(arm, fore, hand, T, IK.poleR, w, rig);
  if (err === null) { rig.ikWR = 0; return; }
  rig.ikErrR = err;
  const gun = ikGunOf(rig.root);
  if (gun && gun.parent) {
    gun.getWorldQuaternion(_ikQw);
    _ikQ2.setFromEuler(IK.handOffR);
    _ikQw.multiply(_ikQ2);
    hand.parent.getWorldQuaternion(_ikQp).invert();
    _ikQ2.copy(_ikQp).multiply(_ikQw);
    if (w >= 0.999) hand.quaternion.copy(_ikQ2); else hand.quaternion.slerp(_ikQ2, w);
    hand.updateWorldMatrix(false, false);
  }
}

/* main.js بياخد موديل اللاعب من قائمة update (forget) عشان هو اللي بيختار الكليب —
   بس الميكسر كان بيقف معاه، فالشخصية في المنظور التالت كانت واقفة في وضع واحد
   (مقيس: mixer.time ثابت ٠٫٠١٧ على ١١ فريم). الدالة دي بتقدّم ميكسر اللاعب مرة
   واحدة في الفريم + بتحل الإيد الشمال على الحاضن بعد ما السلاح ياخد مكانه. */
let _ikWarn = null;
/* أول استثناء من الـIK بيتسجّل ويتطبع مرة واحدة — عشان مايتبلعش في صمت.
   الأنيميشن أهم من الـIK: لو الـIK وقع، اللعب يكمّل عادي. */
function warnOnce(e) {
  if (_ikWarn) return;
  _ikWarn = String((e && (e.stack || e.message)) || e);
  try { console.warn('[ik] فشل الـIK — الأنيميشن مكمّل:', _ikWarn); } catch (_) {}
}
export function ikDebug() { return _ikWarn; }

function solvePlayerIK(rig, step) {
  try { updateRightHandIK(rig, step); } catch (e) { warnOnce(e); }
  try { updateLeftHandIK(rig, step); } catch (e) { warnOnce(e); }
}

/* خطوة اللاعب في المنظور التالت: الميكسر الأول وبمعزل تام (فشل الـIK مايوقفش
   الأنيميشن أبدًا)، وبعده الـIK. اللاعب مش في rigs (main.js بيشيله بـforget)،
   فلو الميكسر ماتشغّلش هنا، مايتشغّلش خالص. */
export function tpsStep(root, dt) {
  const rig = root && root.userData && root.userData.rig;
  if (!rig || !rig.mixer) return null;
  const step = safeStep(dt);
  if (rigs.indexOf(rig) < 0) {
    try { rig.mixer.update(step); } catch (e) { warnOnce(e); }
  }
  solvePlayerIK(rig, step);
  return rig.ikErr === undefined ? null : +rig.ikErr.toFixed(3);
}

export function update(dt) {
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
    // إيموت شغال؟ سيب اللعب يكمّل، بس أول حركة بتلغيه
    if (rig.emote) {
      rig.emoteT += step;
      if (spd > 0.3 || rig.emoteT > rig.emoteDur * rig.emoteLoops) { rig.emote = null; rig.emoteT = 0; rig.__mt = undefined; try { showHeldGun(rig); } catch (e) {} }
      else {
        try { hideHeldGun(rig); } catch (e) {}
        const ea = rig.actions[rig.emote];
        if (ea && ea.isRunning() && rig.emoteT > 0.2 && ea.getEffectiveWeight() < 0.99) ea.setEffectiveWeight(1);
        // في المنظور التالت main.js بيحدّث نفس الميكسر كمان — لو حد تقدّمه
        // من برّه في الفريم ده منقدّمُهوش تاني عشان الرقصة متبقاش بضعف السرعة.
        if (rig.__mt === undefined || rig.mixer.time === rig.__mt) rig.mixer.update(step);
        rig.__mt = rig.mixer.time;
        continue;
      }
    }
    // قرفصاء/انبطاح: الحالة بتيجي من برّه (main.js بيلعب crouch_* أو prone_*)،
    // وupdate كان بيستبدلها بـ walk أول ما اللاعب يتحرك. دلوقتي بنحافظ على العائلة
    // ونختار idle/حركة جواها، فالقرفصاء بتمشي قرفصاء مش واقفة.
    const curName = String(rig.cur || '');
    const fam = /^crouch/.test(curName) ? 'crouch' : (/^prone/.test(curName) ? 'prone' : (/^slide/.test(curName) ? 'slide' : null));
    const want = fam
      ? (MOVE_FAM[fam][spd > 0.25 ? 1 : 0] || MOVE_FAM[fam][0])
      // الحد بقى 2.6 مش 5.4: كليب المشي معمول لـ١٫٣٢م/ث بس، فالهرولة (4.8) والجري (6.0)
      // لازم يستخدموا كليب الجري — قبل كده كانوا بيلعبوا كليب المشي فالرجلين بتتزحلق.
      : (spd > 2.6 ? 'run' : spd > 0.3 ? 'walk' : 'idle');
    if (rig.actions[want] && rig.cur !== want) playRig(rig, want, 0.16);
    else if (!rig.actions[want] && rig.cur === null) playRig(rig, 'idle', 0);
    // مزامنة الكليب مع السرعة الأرضية: كل كليب بيغطي مسافة معيّنة في الثانية عند
    // timeScale=1، فبنعدّل الزمن بنسبة السرعة الفعلية/الأصلية عشان القدم تثبت على الأرض.
    const _act = rig.actions[want];
    if (_act) {
      const nat = CLIP_GROUND[want] || 0;
      _act.timeScale = (nat && spd > 0.05) ? Math.min(CLIP_TS[1], Math.max(CLIP_TS[0], spd / nat)) : 1;
    }
    rig.mixer.update(step);
    try { updateLeftHandIK(rig, step); } catch (e) {}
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
  if (!(typeof window !== 'undefined' && window.__LEGSLIM_OFF)) { try { slimLegs(obj); } catch (e) {} }
  if (!(typeof window !== 'undefined' && window.__LEGSLIM_OFF)) { try { darkBoots(obj); } catch (e) {} try { dressBody(obj); } catch (e) {} }
  obj.userData.skin = skinId;
}

/* ---------- قايمة الإيموت (زر صغير + ليستة) ---------- */
// عنصر واحد صغير في الركن فوق الجويستيك — مش كتلة في نص الشاشة (قرار علي).
// بيفتح ليستة أسماء عربية، والضغط على اسم بيرقّص موديل اللاعب نفسه.
function emoteUI() {
  if (typeof document === 'undefined' || window.__EMOTEUI) return false;
  window.__EMOTEUI = true;
  const st = document.createElement('style');
  st.textContent = `
  #sq-emote{position:fixed;left:12px;bottom:196px;z-index:9;display:flex;flex-direction:column-reverse;gap:6px;align-items:flex-start;font-family:system-ui,'Segoe UI',Tahoma,sans-serif}
  #sq-emote .btn{width:46px;height:46px;border-radius:50%;border:1px solid rgba(255,255,255,.35);
    background:rgba(20,24,30,.55);color:#fff;font-size:13px;font-weight:700;display:flex;align-items:center;
    justify-content:center;backdrop-filter:blur(3px);-webkit-user-select:none;user-select:none}
  #sq-emote .list{display:none;flex-direction:column;gap:5px;margin-bottom:4px}
  #sq-emote.open .list{display:flex}
  #sq-emote .it{background:rgba(20,24,30,.72);border:1px solid rgba(255,255,255,.22);color:#fff;
    font-size:13px;padding:7px 12px;border-radius:10px;white-space:nowrap}`;
  document.head.appendChild(st);
  const box = document.createElement('div');
  box.id = 'sq-emote';
  const list = document.createElement('div');
  list.className = 'list';
  const ids = emoteLib.emoteIds();
  for (const id of ids) {
    const b = document.createElement('div');
    b.className = 'it';
    b.textContent = emoteLib.emoteLabel(id);
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      const pm = (typeof window !== 'undefined' && window.__PMODEL) ? window.__PMODEL() : null;
      if (pm) playEmote(pm, id, 2);
      box.classList.remove('open');
    });
    list.appendChild(b);
  }
  const btn = document.createElement('div');
  btn.className = 'btn';
  btn.textContent = 'رقص';
  btn.addEventListener('click', (e) => { e.stopPropagation(); box.classList.toggle('open'); });
  box.appendChild(list); box.appendChild(btn);
  document.body.appendChild(box);
  try { window.__EMOTEUIEL = box; } catch (e) {}
  return true;
}

/* ٧٦٠: الموديول كان بيصدّر بـexport بس ومش مسجّل في الـregistry — فـget('character')
   في lootinv.js:289 كان بيرجع undefined والعتاد ماكانش بيبان على الموديل. */
export const MOD = {
  init() { try { emoteUI(); } catch (e) { console.warn('[character] emoteUI', e); } return true; },
  make, update, forget, modelId, modelById, modelSkin, modelList, attachGearVisual, TINT,
  playEmote, stopEmote, emotes, emoteLabel
};
try { register('character', MOD); } catch (e) {}
try { if (typeof window !== 'undefined') { window.__CHARACTER = MOD; window.__LEGSLIM = slimLegs; window.__BOOTDARK = darkBoots; } } catch (e) {}

// السمّاع اتحوّل لـchargear.js (v14): مكان واحد بس للـcharacter:skin

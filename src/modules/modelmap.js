// src/modules/modelmap.js — طبقة تحويل بين أي موديل جاي من برّه والريج/الكليبات
// اللي اللعبة بتناديها بالاسم.
// ---------------------------------------------------------------------------
// الفكرة: اللعبة كلها بتكلّم العظام بأسماء ثابتة (hips, spine, chest, upperarm_l,
// forearm_r, thigh_l, shin_r, foot_l, toe_l ...) وبتنادي الكليبات بأسماء ثابتة
// (idle, walk, run, aim, crouch_idle, crouch_walk, prone_idle, jump, reload, death ...).
// فأي موديل جديد (Mixamo / Unreal / Blender / Ready Player Me) بيتحوّل هنا مرة
// واحدة بدل ما نلمس main.js أو character.js.
//
// الاستخدام عند وصول الحزمة:
//   import * as modelmap from './modelmap.js';
//   const rep = modelmap.adapt(gltf.scene, gltf.animations, { height: 1.75 });
//   console.log(rep);  // {bones:{...}, clips:{...}, unmatched:[...], scale}
// لو الموديل أصلاً بأسماء اللعبة، الدالة no-op وrep بيقول matched كل حاجة.

// ── العظام: الاسم في اللعبة ← كل الأسماء اللي شفناها في موديلات برّه
// (بعد التطبيع: حروف صغيرة، من غير بادئة mixamorig، ومن غير _ . - مسافات)
const BONES = {
  hips: ['hips', 'pelvis', 'bip01pelvis', 'root'],
  spine: ['spine', 'spine01', 'spine1a', 'bip01spine'],
  spine1: ['spine1', 'spine02', 'spine2a', 'spine001', 'bip01spine1'],
  chest: ['chest', 'spine2', 'spine03', 'upperchest', 'spine3', 'bip01spine2'],
  neck: ['neck', 'neck1', 'bip01neck'],
  head: ['head', 'bip01head'],
  shoulder_l: ['leftshoulder', 'shoulderleft', 'lshoulder', 'shoulderl', 'claviclel', 'leftclavicle'],
  shoulder_r: ['rightshoulder', 'shoulderright', 'rshoulder', 'shoulderr', 'clavicler', 'rightclavicle'],
  upperarm_l: ['leftarm', 'leftupperarm', 'lupperarm', 'upperarml', 'arml', 'leftarm1'],
  upperarm_r: ['rightarm', 'rightupperarm', 'rupperarm', 'upperarmr', 'armr', 'rightarm1'],
  forearm_l: ['leftforearm', 'leftlowerarm', 'lforearm', 'forearml', 'lowerarml', 'leftarm2'],
  forearm_r: ['rightforearm', 'rightlowerarm', 'rforearm', 'forearmr', 'lowerarmr', 'rightarm2'],
  hand_l: ['lefthand', 'lhand', 'handl'],
  hand_r: ['righthand', 'rhand', 'handr'],
  thigh_l: ['leftupleg', 'leftupperleg', 'leftthigh', 'lthigh', 'thighl', 'uplegl', 'leftleg1'],
  thigh_r: ['rightupleg', 'rightupperleg', 'rightthigh', 'rthigh', 'thighr', 'uplegr', 'rightleg1'],
  shin_l: ['leftleg', 'leftlowerleg', 'leftshin', 'lshin', 'shinl', 'lowerlegl', 'leftleg2'],
  shin_r: ['rightleg', 'rightlowerleg', 'rightshin', 'rshin', 'shinr', 'lowerlegr', 'rightleg2'],
  foot_l: ['leftfoot', 'lfoot', 'footl'],
  foot_r: ['rightfoot', 'rfoot', 'footr'],
  toe_l: ['lefttoebase', 'lefttoe', 'ltoe', 'toel', 'lefttoebase1'],
  toe_r: ['righttoebase', 'righttoe', 'rtoe', 'toer', 'righttoebase1'],
};

// ── الكليبات: الجدول نفسه عايش في anim-map.js عشان تعديله يبقى سطر واحد
import { ANIM_MAP as CLIPS } from './anim-map.js';

// تطبيع الاسم: حروف صغيرة، شيل البادئات الشائعة، وشيل الفواصل
export function norm(name) {
  return String(name || '')
    .toLowerCase()
    .replace(/^mixamorig[:_]?/, '')
    .replace(/^bip\d*[:_]?/, '')
    .replace(/[_.\-\s:]/g, '');
}

// بحث عكسي مرة واحدة
const BONE_LOOKUP = (() => {
  const m = new Map();
  for (const canon in BONES) {
    m.set(norm(canon), canon);                 // الاسم الأصلي بيقبل نفسه (no-op)
    for (const a of BONES[canon]) m.set(norm(a), canon);
  }
  return m;
})();
const CLIP_LOOKUP = (() => {
  const m = new Map();
  for (const canon in CLIPS) {
    m.set(norm(canon), canon);
    for (const a of CLIPS[canon]) m.set(norm(a), canon);
  }
  return m;
})();

export const boneName = (n) => BONE_LOOKUP.get(norm(n)) || null;
export const clipName = (n) => CLIP_LOOKUP.get(norm(n)) || null;
export const BONE_NAMES = Object.keys(BONES);
export const CLIP_NAMES = Object.keys(CLIPS);

// ── إعادة تسمية العظام في الشجرة (في مكانها، نفس الكائنات)
export function renameBones(root) {
  const done = {}, missed = [];
  root.traverse(o => {
    if (!o.isBone && !(o.isObject3D && o.type === 'Bone')) return;
    const t = boneName(o.name);
    if (!t) { missed.push(o.name); return; }
    if (done[t] && done[t] !== o.name) { missed.push(o.name + '→' + t + ' (مكرر)'); return; }
    if (o.name !== t) o.name = t;
    done[t] = t;
  });
  return { done: Object.keys(done), missed };
}

// ── إعادة تسمية تراكات الكليبات + أسماء الكليبات نفسها
export function renameClips(clips) {
  const out = { done: [], missed: [] };
  for (const c of clips || []) {
    const cn = clipName(c.name);
    if (cn) { if (c.name !== cn) c.name = cn; out.done.push(cn); }
    else out.missed.push(c.name);
    for (const t of c.tracks || []) {
      const dot = t.name.indexOf('.');
      if (dot < 0) continue;
      const bn = boneName(t.name.slice(0, dot));
      if (bn) t.name = bn + t.name.slice(dot);
    }
  }
  return out;
}

// ── ضبط المقاس والاتجاه: الموديل بيتقاس بـBox3 وبيتظبط على طول اللعبة
export function fit(root, opts) {
  const o = opts || {};
  const target = o.height || 1.75;
  const box = new (root.constructor === Object ? Object : Object)(); // مش مستخدم
  let minY = Infinity, maxY = -Infinity;
  root.updateMatrixWorld(true);
  root.traverse(n => {
    if (!n.isMesh || !n.geometry) return;
    if (!n.geometry.boundingBox) n.geometry.computeBoundingBox();
    const bb = n.geometry.boundingBox.clone();
    bb.applyMatrix4(n.matrixWorld);
    if (bb.min.y < minY) minY = bb.min.y;
    if (bb.max.y > maxY) maxY = bb.max.y;
  });
  const h = maxY - minY;
  if (!(h > 0.01)) return { scale: 1, height: null, note: 'مفيش ميش قابل للقياس' };
  const s = target / h;
  const k = Math.abs(s - 1) < 0.02 ? 1 : s;
  if (k !== 1) root.scale.multiplyScalar(k);
  return { scale: +k.toFixed(4), height: +h.toFixed(3) };
}

// ── الدالة الوحيدة اللي بتتنادى: تحوّل مشهد + كليبات، وبترجّع تقرير
export function adapt(root, clips, opts) {
  const rep = { bones: null, clips: null, fit: null, ok: false };
  try {
    rep.bones = renameBones(root);
    rep.clips = renameClips(clips);
    rep.fit = (opts && opts.fit) ? fit(root, opts) : { skipped: true };
    const have = new Set(rep.bones.done);
    const want = ['hips', 'spine', 'chest', 'head', 'upperarm_l', 'upperarm_r', 'forearm_l', 'forearm_r', 'hand_l', 'hand_r', 'thigh_l', 'thigh_r', 'shin_l', 'shin_r', 'foot_l', 'foot_r'];
    rep.missingBones = want.filter(b => !have.has(b));
    const haveClips = new Set(rep.clips.done);
    rep.missingClips = ['idle', 'walk', 'run', 'aim', 'crouch_idle', 'crouch_walk', 'prone_idle', 'jump', 'reload', 'death']
      .filter(c => !haveClips.has(c));
    rep.ok = rep.missingBones.length === 0;
  } catch (e) {
    rep.err = String(e && e.message || e);
  }
  return rep;
}

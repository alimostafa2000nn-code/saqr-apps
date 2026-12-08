// src/modules/poses.js — وضعيات اللعب الأساسية (idle/walk/aim/...) ككليبات حقيقية
// ---------------------------------------------------------------------------
// كل وضعية بتتألف كـAnimationClip على نفس عظام الريج (نفس فكرة emotes.js)،
// فبتشتغل على نفس الـmixer ونفس الموديل من غير أي أصل خارجي.
//
// الأرقام دي مش تخمين: اتقاست على الريج بالمسح (انظر _m.js) —
//   upperarm_l: دوران z سالب بينزّل الدراع جانب الجسم (z=-70 ⇒ العضد ١١٠° عن الرأسي)
//   upperarm_r: معكوس (z موجب)
//   forearm_*: x موجب يثني الكوع لقدام (x=+40 ⇒ الكوع الداخلي ١٤٠°)
//   chest: x موجب ميل لقدام · head: y لف
// كل pose = فرق (delta) بالدرجات عن الرست، زي emotes.js بالظبط.
import * as THREE from 'three';

const D = Math.PI / 180;

// الوضعية الأساسية: البندقية ممسوكة بالإيدين — الكف اليمين على القبضة والكف
// الشمال على الحاضن (النقطة الأمامية)، والكوعين لتحت وورا مش مفرودين على الجنب.
// الأرقام متحسوبة بالـIK على الريج نفسه (المرفق والكف لكل دراع)، مش تخمين:
//   كف يمين (-0.07، 0.78، 0.20) · كف شمال (-0.11، 0.82، 0.50) · المسافة 0.34م
// وضعية الإيدين حسب الحالة (ببجي: السلاح في إيد واحدة وهو بيجري، والإيد
// التانية بتروح على الحاضن لما يقف أو يصوّب) — مش وضعية واحدة لكل الكليبات.
const ARMS_IDLE = {
  upperarm_l: [-10, 10, -76], forearm_l: [30, -14, 0], hand_l: [0, 0, 0],
  upperarm_r: [45, 59.7, 70], forearm_r: [70.3, -79.7, -72.2], hand_r: [0, 0, 0],
  chest: [2.5, 0, -1.2], spine1: [1.2, 0, -0.8], head: [-1.5, 0, 0.8],
  hips: [0, 0, 2.2],
};
const ARMS_RUN = {
  upperarm_l: [-6, 0, -70], forearm_l: [24, 0, 0], hand_l: [0, 0, 6],
  upperarm_r: [45, 59.7, 70], forearm_r: [70.3, -79.7, -72.2], hand_r: [0, 0, 0],
  head: [0, 0, 0],
};
const ARMS_AIM = {
  upperarm_l: [-44, 24.1, -98.1], forearm_l: [58, -38.8, 0], hand_l: [0, 0, 0],
  upperarm_r: [21, 59.7, 70], forearm_r: [66, -79.7, -72.2], hand_r: [0, 0, 0],
  head: [0, 0, 0],
};
// الوقوف: نفس الإيدين والميل، وزائد الرجلين — الكليب مبيحرّكش عظام الرجل خالص
// (مقيس: thigh/shin/foot كلهم صفر في الـidle)، فالركبة المتقوّسة دي بوز الموديل نفسه.
// −١٢° على الفخذ بتقرّب الركبتين وتخلي الرجلين شبه متوازية (اتاختارت من ٣ فريمات).
const ARMS_STAND = {
  ...ARMS_IDLE,
  thigh_l: [0, 0, -12], thigh_r: [0, 0, 12],
  shin_l: [0, 0, -6], shin_r: [0, 0, 6],
};
const IDLE_BASE = ARMS_IDLE;
export const ARMS_BY_CLIP = {
  idle: ARMS_STAND, walk: ARMS_IDLE, aim: ARMS_AIM,
  run: ARMS_RUN,
  crouch_idle: ARMS_IDLE, crouch_walk: ARMS_IDLE,
  prone_idle: ARMS_IDLE, prone_crawl: ARMS_IDLE,
};

// تنفّس خفيف: بيمنع الوضعية تبان مجمّدة من غير ما تبقى رقصة.
function breathe(base, k) {
  const o = {};
  for (const b in base) o[b] = base[b].slice();
  // الإيدين ماسكة السلاح — التنفّس في الصدر والراس بس. أي دوران في الكتف
  // بيحرّك الكف عن السلاح، فالدراعات بتتحرك ٠٫٨° بالكتير.
  o.chest = [base.chest[0] - 0.8 * k, 0, 0];
  o.upperarm_l = [base.upperarm_l[0], base.upperarm_l[1], base.upperarm_l[2] - 0.6 * k];
  o.upperarm_r = [base.upperarm_r[0], base.upperarm_r[1], base.upperarm_r[2] + 0.6 * k];
  o.head = [0, 1.2 * k, 0];
  return o;
}

export const POSES = {
  idle: {
    ar: 'وقوف',
    dur: 3.2,
    keys: [
      [0.0, IDLE_BASE],
      [0.9, breathe(IDLE_BASE, 1)],
      [1.8, breathe(IDLE_BASE, 0.15)],
      [2.6, breathe(IDLE_BASE, 0.75)],
      [3.2, IDLE_BASE],
    ],
  },
};

export const POSE_NAMES = Object.keys(POSES);

export function buildClips(rest) {
  const out = [];
  for (const id in POSES) {
    const P = POSES[id];
    const times = P.keys.map(k => k[0]);
    const bones = new Set();
    P.keys.forEach(k => Object.keys(k[1]).forEach(b => bones.add(b)));
    const tracks = [];
    for (const b of bones) {
      if (rest && !rest[b]) continue;
      const base = (rest && rest[b]) || new THREE.Quaternion();
      const vals = [];
      for (const [, pose] of P.keys) {
        const e = pose[b] || [0, 0, 0];
        const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(e[0] * D, e[1] * D, e[2] * D, 'XYZ'));
        q.premultiply(base);
        vals.push(q.x, q.y, q.z, q.w);
      }
      tracks.push(new THREE.QuaternionKeyframeTrack(b + '.quaternion', times, vals));
    }
    if (!tracks.length) continue;
    const clip = new THREE.AnimationClip(id, P.dur, tracks);
    clip.userData = { pose: true, ar: P.ar };
    out.push(clip);
  }
  return out;
}

// عظام الدراع اللي بتتثبّت في كليبات الملف (walk/aim).
// chest/spine1/hips اتضافوا عشان ميل الجسم والوزن على رجل واحدة في الوقفة.
// أي وضعية مش حاطة لهم قيمة، الكليب بتاعها بيفضل زي ما هو (المشي والجري).
const ARM_BONES = ['shoulder_l', 'upperarm_l', 'forearm_l', 'hand_l',
                   'shoulder_r', 'upperarm_r', 'forearm_r', 'hand_r',
                   'spine1', 'chest', 'hips',
                   'thigh_l', 'thigh_r', 'shin_l', 'shin_r'];

// كليب من ملف الأنيميشن (walk/aim) الأرجل فيه من الملف والدراعين من عندنا:
// بنستبدل تراكات عظام الدراع بقيمة ثابتة من وضعية الوقوف. من غير كده الدراعين
// بيرجعوا لوضعية الملف (دراع مفرود على الجنب) والشخصية بتبان ماسكة السلاح
// بدراع مرفوعة غلط. الكليب الأصلي بيتعدّل في مكانه وبيترجع.
export function patchArms(clip, rest, name) {
  if (!clip || !clip.tracks) return clip;
  const src = ARMS_BY_CLIP[name] || (POSES[name] && POSES[name].keys && POSES[name].keys[0] && POSES[name].keys[0][1]) || IDLE_BASE;
  const dur = clip.duration || 1;
  const keep = [];
  const add = [];
  for (const t of clip.tracks) {
    const bone = String(t.name || '').split('.')[0];
    if (ARM_BONES.indexOf(bone) < 0) { keep.push(t); continue; }
    const e = src[bone];
    if (!e) { keep.push(t); continue; }   // الوضعية ملهاش عظمة الدراع دي — سيب تراك الملف
    const q = new THREE.Quaternion()
      .setFromEuler(new THREE.Euler(e[0] * D, e[1] * D, e[2] * D, 'XYZ'))
      .premultiply((rest && rest[bone]) || new THREE.Quaternion());
    add.push(new THREE.QuaternionKeyframeTrack(bone + '.quaternion', [0, dur], [q.x, q.y, q.z, q.w, q.x, q.y, q.z, q.w]));
  }
  clip.tracks = keep.concat(add);
  return clip;
}

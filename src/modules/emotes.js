// src/modules/emotes.js — إيموت/رقصات اللاعب (زي ببجي)
// ---------------------------------------------------------------------------
// اللعبة مفيهاش ولا كليب رقص: الـ18 كليب كلهم قتال/حركة. الرقصات هنا **متألّفة
// إجرائيًا** كـAnimationClip على نفس عظام الريج (22 عظمة)، فبتشتغل على نفس
// الـmixer ونفس الموديل من غير أي أصل خارجي ولا سكليتون جديد.
//
// كل pose = فرق (delta) بالدرجات عن وضعية الرست (T-pose).
// المحاور متأكد منها من poses.js (idle فيه upperarm_l z=-70 = دراع نازل،
// والرست T-pose = صفر = دراع أفقي):
//   upperarm_l: z + يرفع · z - ينزّل        upperarm_r: معكوس (z - يرفع)
//   forearm_l: z - يثني الكوع               forearm_r: z + يثني الكوع
//   thigh_*: x + يرفع الرجل قدام            shin_*: x - يثني الركبة
//   spine/chest/hips: y لف · x ميل قدام(+) وورا(-) · head y لف
//
// كل رقصة 8 مفاتيح على 4 ثواني، وكل مفتاح silhouette مختلف تمامًا — عشان
// أي فريم تاخده يبان راقص مش واقف.
import * as THREE from 'three';

const D = Math.PI / 180;
const T = [0, 0.57, 1.14, 1.71, 2.28, 2.85, 3.42, 4.0];

// اختصار: مفتاح من مصفوفة poses
const K = (i, p) => [T[i], p];

export const EMOTES = {
  // روبوت: دراعات بزوايا ٩٠ حادة، راس مايلة، الجسم ثابت
  dance_robot: {
    ar: "روبوت", dur: 4.0, loop: true,
    keys: [
      K(0, { upperarm_l: [0, 0, 88], forearm_l: [0, 0, 0], upperarm_r: [0, 0, 70], forearm_r: [0, 0, 92], head: [0, 30, 0], spine: [0, 0, 0], chest: [0, 10, 0] }),
      K(1, { upperarm_l: [0, 0, 14], forearm_l: [0, 0, -95], upperarm_r: [0, 0, -88], forearm_r: [0, 0, 0], head: [0, -30, 0], spine: [0, 0, 0], chest: [0, -10, 0] }),
      K(2, { upperarm_l: [0, 0, 88], forearm_l: [0, 0, 0], upperarm_r: [0, 0, -40], forearm_r: [0, 0, 40], head: [24, 0, 0], spine: [8, 0, 0], chest: [5, 0, 0] }),
      K(3, { upperarm_l: [0, 0, -70], forearm_l: [0, 0, -92], upperarm_r: [0, 0, -88], forearm_r: [0, 0, 0], head: [0, -30, 0], spine: [0, 0, 0], chest: [0, -12, 0] }),
      K(4, { upperarm_l: [0, 0, 88], forearm_l: [0, 0, 0], upperarm_r: [0, 0, 70], forearm_r: [0, 0, 92], head: [0, 30, 0], spine: [0, 0, 0], chest: [0, 12, 0] }),
      K(5, { upperarm_l: [0, 0, 55], forearm_l: [0, 0, -100], upperarm_r: [0, 0, 35], forearm_r: [0, 0, 100], head: [-18, 0, 0], spine: [-6, 0, 0], chest: [-4, 0, 0] }),
      K(6, { upperarm_l: [0, 0, 88], forearm_l: [0, 0, 0], upperarm_r: [0, 0, -88], forearm_r: [0, 0, 0], head: [0, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0] }),
      K(7, { upperarm_l: [0, 0, 88], forearm_l: [0, 0, 0], upperarm_r: [0, 0, 70], forearm_r: [0, 0, 92], head: [0, 30, 0], spine: [0, 0, 0], chest: [0, 10, 0] }),
    ],
  },
  // هيب هوب: ركبة مرفوعة، كتف مايل، راس بتتحرك، دراع بيتقافل
  dance_hiphop: {
    ar: 'هيب هوب', dur: 4.0, loop: true,
    keys: [
      K(0, { thigh_l: [-48, 0, 0], shin_l: [58, 0, 0], thigh_r: [-8, 0, 0], spine: [8, -14, 0], chest: [4, -8, 0], upperarm_l: [0, 0, -20], forearm_l: [0, 0, -95], upperarm_r: [0, 0, 62], forearm_r: [0, 0, 100], head: [0, -16, 0] }),
      K(1, { thigh_l: [0, 0, 0], shin_l: [0, 0, 0], thigh_r: [-12, 0, 0], spine: [4, 14, 0], chest: [2, 8, 0], upperarm_l: [0, 0, 62], forearm_l: [0, 0, -100], upperarm_r: [0, 0, -20], forearm_r: [0, 0, 95], head: [0, 16, 0] }),
      K(2, { thigh_l: [0, 0, 0], shin_l: [0, 0, 0], thigh_r: [-48, 0, 0], shin_r: [58, 0, 0], spine: [8, 14, 0], chest: [4, 8, 0], upperarm_l: [0, 0, 20], forearm_l: [0, 0, -110], upperarm_r: [0, 0, 20], forearm_r: [0, 0, 110], head: [10, 14, 0] }),
      K(3, { thigh_l: [0, 0, 0], thigh_r: [0, 0, 0], spine: [4, -14, 0], chest: [2, -8, 0], upperarm_l: [0, 0, 75], forearm_l: [0, 0, -40], upperarm_r: [0, 0, 62], forearm_r: [0, 0, 100], head: [0, -16, 0] }),
      K(4, { thigh_l: [-48, 0, 0], shin_l: [58, 0, 0], thigh_r: [-8, 0, 0], spine: [8, -14, 0], chest: [4, -8, 0], upperarm_l: [0, 0, -20], forearm_l: [0, 0, -95], upperarm_r: [0, 0, 62], forearm_r: [0, 0, 100], head: [0, -16, 0] }),
      K(5, { thigh_l: [0, 0, 0], shin_l: [0, 0, 0], thigh_r: [-12, 0, 0], spine: [12, 0, 0], chest: [6, 0, 0], upperarm_l: [0, 0, 88], forearm_l: [0, 0, -20], upperarm_r: [0, 0, 70], forearm_r: [0, 0, 60], head: [-12, 0, 0] }),
      K(6, { thigh_l: [0, 0, 0], thigh_r: [-48, 0, 0], shin_r: [58, 0, 0], spine: [8, 14, 0], chest: [4, 8, 0], upperarm_l: [0, 0, 20], forearm_l: [0, 0, -110], upperarm_r: [0, 0, 20], forearm_r: [0, 0, 110], head: [10, 14, 0] }),
      K(7, { thigh_l: [-48, 0, 0], shin_l: [58, 0, 0], thigh_r: [-8, 0, 0], spine: [8, -14, 0], chest: [4, -8, 0], upperarm_l: [0, 0, -20], forearm_l: [0, 0, -95], upperarm_r: [0, 0, 62], forearm_r: [0, 0, 100], head: [0, -16, 0] }),
    ],
  },
  // فلوس: الدراعين بيتأرجحوا واطي يمين وشمال والورك في العكس
  dance_floss: {
    ar: 'فلوس', dur: 4.0, loop: true,
    keys: [
      K(0, { upperarm_l: [0, 0, -55], forearm_l: [0, 0, -30], upperarm_r: [0, 0, 20], forearm_r: [0, 0, 55], hips: [0, 22, 0], spine: [0, 12, 0], spine1: [0, 8, 0], chest: [0, 6, 0], head: [0, -14, 0], thigh_l: [-10, 0, 0], shin_l: [16, 0, 0], thigh_r: [6, 0, 0] }),
      K(1, { upperarm_l: [0, 0, 30], forearm_l: [0, 0, -50], upperarm_r: [0, 0, -55], forearm_r: [0, 0, 30], hips: [0, -22, 0], spine: [0, -12, 0], spine1: [0, -8, 0], chest: [0, -6, 0], head: [0, 14, 0], thigh_l: [6, 0, 0], thigh_r: [-10, 0, 0], shin_r: [16, 0, 0] }),
      K(2, { upperarm_l: [0, 0, -55], forearm_l: [0, 0, -30], upperarm_r: [0, 0, 20], forearm_r: [0, 0, 55], hips: [0, 22, 0], spine: [0, 12, 0], spine1: [0, 8, 0], chest: [0, 6, 0], head: [0, -14, 0], thigh_l: [-10, 0, 0], shin_l: [16, 0, 0], thigh_r: [6, 0, 0] }),
      K(3, { upperarm_l: [0, 0, 30], forearm_l: [0, 0, -50], upperarm_r: [0, 0, -55], forearm_r: [0, 0, 30], hips: [0, -22, 0], spine: [0, -12, 0], spine1: [0, -8, 0], chest: [0, -6, 0], head: [0, 14, 0], thigh_l: [6, 0, 0], thigh_r: [-10, 0, 0], shin_r: [16, 0, 0] }),
      K(4, { upperarm_l: [0, 0, -55], forearm_l: [0, 0, -30], upperarm_r: [0, 0, 20], forearm_r: [0, 0, 55], hips: [0, 22, 0], spine: [0, 12, 0], spine1: [0, 8, 0], chest: [0, 6, 0], head: [0, -14, 0], thigh_l: [-10, 0, 0], shin_l: [16, 0, 0], thigh_r: [6, 0, 0] }),
      K(5, { upperarm_l: [0, 0, 30], forearm_l: [0, 0, -50], upperarm_r: [0, 0, -55], forearm_r: [0, 0, 30], hips: [0, -22, 0], spine: [0, -12, 0], spine1: [0, -8, 0], chest: [0, -6, 0], head: [0, 14, 0], thigh_l: [6, 0, 0], thigh_r: [-10, 0, 0], shin_r: [16, 0, 0] }),
      K(6, { upperarm_l: [0, 0, -55], forearm_l: [0, 0, -30], upperarm_r: [0, 0, 20], forearm_r: [0, 0, 55], hips: [0, 22, 0], spine: [0, 12, 0], spine1: [0, 8, 0], chest: [0, 6, 0], head: [0, -14, 0], thigh_l: [-10, 0, 0], shin_l: [16, 0, 0], thigh_r: [6, 0, 0] }),
      K(7, { upperarm_l: [0, 0, 30], forearm_l: [0, 0, -50], upperarm_r: [0, 0, -55], forearm_r: [0, 0, 30], hips: [0, -22, 0], spine: [0, -12, 0], spine1: [0, -8, 0], chest: [0, -6, 0], head: [0, 14, 0], thigh_l: [6, 0, 0], thigh_r: [-10, 0, 0], shin_r: [16, 0, 0] }),
    ],
  },
  // تصفيق: إيدين بتتقابل قدام الصدر ٤ مرات والجسم بيتمايل
  dance_clap: {
    ar: 'تصفيق', dur: 4.0, loop: true,
    keys: [
      K(0, { upperarm_l: [0, 0, 25], forearm_l: [0, 0, -105], upperarm_r: [0, 0, -25], forearm_r: [0, 0, 105], spine: [0, 12, 0], chest: [0, 6, 0], head: [0, 6, 0], thigh_l: [6, 0, 0] }),
      K(1, { upperarm_l: [0, 0, 12], forearm_l: [0, 0, -125], upperarm_r: [0, 0, -12], forearm_r: [0, 0, 125], spine: [0, 0, 0], chest: [0, 0, 0], head: [0, 0, 0], thigh_l: [0, 0, 0] }),
      K(2, { upperarm_l: [0, 0, 25], forearm_l: [0, 0, -105], upperarm_r: [0, 0, -25], forearm_r: [0, 0, 105], spine: [0, -12, 0], chest: [0, -6, 0], head: [0, -6, 0], thigh_r: [6, 0, 0] }),
      K(3, { upperarm_l: [0, 0, 12], forearm_l: [0, 0, -125], upperarm_r: [0, 0, -12], forearm_r: [0, 0, 125], spine: [0, 0, 0], chest: [0, 0, 0], head: [0, 0, 0], thigh_r: [0, 0, 0] }),
      K(4, { upperarm_l: [0, 0, 25], forearm_l: [0, 0, -105], upperarm_r: [0, 0, -25], forearm_r: [0, 0, 105], spine: [0, 12, 0], chest: [0, 6, 0], head: [0, 6, 0], thigh_l: [6, 0, 0] }),
      K(5, { upperarm_l: [0, 0, 12], forearm_l: [0, 0, -125], upperarm_r: [0, 0, -12], forearm_r: [0, 0, 125], spine: [0, 0, 0], chest: [0, 0, 0], head: [0, 0, 0], thigh_l: [0, 0, 0] }),
      K(6, { upperarm_l: [0, 0, 25], forearm_l: [0, 0, -105], upperarm_r: [0, 0, -25], forearm_r: [0, 0, 105], spine: [0, -12, 0], chest: [0, -6, 0], head: [0, -6, 0], thigh_r: [6, 0, 0] }),
      K(7, { upperarm_l: [0, 0, 12], forearm_l: [0, 0, -125], upperarm_r: [0, 0, -12], forearm_r: [0, 0, 125], spine: [0, 0, 0], chest: [0, 0, 0], head: [0, 0, 0] }),
    ],
  },
  // احتفال: إيدين فوق الراس، قفزة صغيرة، بعدها نزول
  dance_victory: {
    ar: 'احتفال', dur: 4.0, loop: true,
    keys: [
      K(0, { upperarm_l: [0, 0, -60], forearm_l: [0, 0, -80], upperarm_r: [0, 0, 60], forearm_r: [0, 0, 80], spine: [0, 0, 0], head: [0, 0, 0] }),
      K(1, { upperarm_l: [0, 0, 88], forearm_l: [0, 0, -10], upperarm_r: [0, 0, -88], forearm_r: [0, 0, 10], spine: [-8, 0, 0], head: [-12, 0, 0], thigh_l: [-14, 0, 0], thigh_r: [-14, 0, 0], shin_l: [22, 0, 0], shin_r: [22, 0, 0] }),
      K(2, { upperarm_l: [0, 0, 80], forearm_l: [0, 0, -25], upperarm_r: [0, 0, -80], forearm_r: [0, 0, 25], spine: [4, 0, 0], head: [6, 0, 0], thigh_l: [-6, 0, 0], thigh_r: [-6, 0, 0] }),
      K(3, { upperarm_l: [0, 0, 88], forearm_l: [0, 0, -10], upperarm_r: [0, 0, -88], forearm_r: [0, 0, 10], spine: [-8, 0, 0], head: [-12, 0, 0], thigh_l: [-14, 0, 0], thigh_r: [-14, 0, 0] }),
      K(4, { upperarm_l: [0, 0, 40], forearm_l: [0, 0, -60], upperarm_r: [0, 0, -40], forearm_r: [0, 0, 60], spine: [0, 0, 0], head: [0, 0, 0] }),
      K(5, { upperarm_l: [0, 0, -70], forearm_l: [0, 0, -95], upperarm_r: [0, 0, 70], forearm_r: [0, 0, 95], spine: [10, 0, 0], head: [10, 0, 0], thigh_l: [-8, 0, 0], thigh_r: [-8, 0, 0] }),
      K(6, { upperarm_l: [0, 0, 88], forearm_l: [0, 0, -10], upperarm_r: [0, 0, -88], forearm_r: [0, 0, 10], spine: [-8, 0, 0], head: [-12, 0, 0], thigh_l: [-14, 0, 0], thigh_r: [-14, 0, 0] }),
      K(7, { upperarm_l: [0, 0, -60], forearm_l: [0, 0, -80], upperarm_r: [0, 0, 60], forearm_r: [0, 0, 80], spine: [0, 0, 0], head: [0, 0, 0] }),
    ],
  },
};

export function emoteIds() { return Object.keys(EMOTES); }
export function emoteLabel(id) { return (EMOTES[id] && EMOTES[id].ar) || id; }
export function isEmote(id) { return !!EMOTES[id]; }

// يبني كل الكليبات على ريح معيّن. rest = { boneName: Quaternion } من وضعية الرست.
export function buildClips(rest) {
  const out = [];
  for (const id in EMOTES) {
    const E = EMOTES[id];
    const times = E.keys.map(k => k[0]);
    const bones = new Set();
    E.keys.forEach(k => Object.keys(k[1]).forEach(b => bones.add(b)));
    const tracks = [];
    for (const b of bones) {
      if (rest && !rest[b]) continue;
      const base = (rest && rest[b]) || new THREE.Quaternion();
      const vals = [];
      for (const [, pose] of E.keys) {
        const e = pose[b] || [0, 0, 0];
        const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(e[0] * D, e[1] * D, e[2] * D, 'XYZ'));
        q.premultiply(base);
        vals.push(q.x, q.y, q.z, q.w);
      }
      const tr = new THREE.QuaternionKeyframeTrack(b + '.quaternion', times, vals);
      if (E.snap) tr.setInterpolation(THREE.InterpolateDiscrete);
      tracks.push(tr);
    }
    if (!tracks.length) continue;
    const clip = new THREE.AnimationClip(id, E.dur, tracks);
    clip.userData = { emote: true, ar: E.ar };
    out.push(clip);
  }
  return out;
}

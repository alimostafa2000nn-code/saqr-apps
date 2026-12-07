// src/modules/emotes.js — إيموت/رقصات اللاعب (زي ببجي)
// ---------------------------------------------------------------------------
// اللعبة مفيهاش ولا كليب رقص: الـ18 كليب كلهم قتال/حركة. الرقصات هنا **متألّفة
// إجرائيًا** كـAnimationClip على نفس عظام الريج (22 عظمة، أسماؤها في char_01.glb)،
// فبتشتغل على نفس الـmixer ونفس الموديل من غير أي أصل خارجي ولا سكليتون جديد.
//
// كل pose = فرق (delta) بالدرجات عن وضعية الرست (T-pose، كل العظام identity).
// المحاور متأكد منها بالقياس على الريج:
//   upperarm_l: +Z يرفع الدراع · -Z ينزّله     upperarm_r: معكوس (‎-Z يرفع)
//   forearm_*: X يثني الكوع                     thigh_*: +X يرفع الرجل للقدام
//   spine/chest: Y لف الجسم · X ميل قدام/ورا    hips: Y دوران الحوض
//
// play(obj, name) في character.js بيشغّل الكليب، وبيتلغي أول ما اللاعب يتحرك.
import * as THREE from 'three';

const D = Math.PI / 180;

// [الوقت بالثانية، { عظمة: [rx, ry, rz] بالدرجات }]
export const EMOTES = {
  dance_robot: {
    ar: 'روبوت', dur: 4.0, loop: true,
    keys: [
      [0.0, { upperarm_l: [0, 0, -75], forearm_l: [0, 0, -10], upperarm_r: [0, 0, 75], forearm_r: [0, 0, 10], spine: [0, 0, 0], head: [0, 0, 0] }],
      [0.5, { upperarm_l: [0, 0, -95], forearm_l: [0, -70, 0], upperarm_r: [0, 0, 15], forearm_r: [0, 0, 5], spine: [0, 18, 0], head: [0, -18, 0] }],
      [1.0, { upperarm_l: [0, 0, -15], forearm_l: [0, -5, 0], upperarm_r: [0, 0, 95], forearm_r: [0, 70, 0], spine: [0, -18, 0], head: [0, 18, 0] }],
      [1.5, { upperarm_l: [0, 0, -95], forearm_l: [0, -70, 0], upperarm_r: [0, 0, 15], forearm_r: [0, 0, 5], spine: [0, 18, 0], head: [0, -18, 0] }],
      [2.0, { upperarm_l: [0, 0, -75], forearm_l: [0, 0, -10], upperarm_r: [0, 0, 75], forearm_r: [0, 0, 10], spine: [0, 0, 0], head: [0, 0, 0] }],
      [2.5, { upperarm_l: [0, 0, -30], forearm_l: [0, -95, 0], upperarm_r: [0, 0, 30], forearm_r: [0, 95, 0], spine: [8, 0, 0], thigh_l: [14, 0, 0], thigh_r: [-8, 0, 0] }],
      [3.0, { upperarm_l: [0, 0, -110], forearm_l: [0, -20, 0], upperarm_r: [0, 0, 110], forearm_r: [0, 20, 0], spine: [-6, 0, 0], thigh_l: [-8, 0, 0], thigh_r: [14, 0, 0] }],
      [3.5, { upperarm_l: [0, 0, -30], forearm_l: [0, -95, 0], upperarm_r: [0, 0, 30], forearm_r: [0, 95, 0], spine: [8, 0, 0] }],
      [4.0, { upperarm_l: [0, 0, -75], forearm_l: [0, 0, -10], upperarm_r: [0, 0, 75], forearm_r: [0, 0, 10], spine: [0, 0, 0], head: [0, 0, 0] }],
    ],
  },
  dance_hiphop: {
    ar: 'هيب هوب', dur: 4.0, loop: true,
    keys: [
      [0.0, { spine: [6, 0, 0], chest: [4, 0, 0], upperarm_l: [0, 0, -45], forearm_l: [0, -70, 0], upperarm_r: [0, 0, 45], forearm_r: [0, 70, 0], thigh_l: [-6, 0, 0], thigh_r: [-6, 0, 0], shin_l: [12, 0, 0], shin_r: [12, 0, 0] }],
      [0.5, { hips: [0, 14, 0], spine: [10, -10, 0], chest: [6, -6, 0], upperarm_l: [0, 0, -25], forearm_l: [0, -100, 0], upperarm_r: [0, 0, 95], forearm_r: [0, 25, 0], head: [0, -14, 0], thigh_l: [-10, 0, 0], thigh_r: [-4, 0, 0], shin_l: [16, 0, 0], shin_r: [10, 0, 0] }],
      [1.0, { hips: [0, -14, 0], spine: [10, 10, 0], chest: [6, 6, 0], upperarm_l: [0, 0, -95], forearm_l: [0, -25, 0], upperarm_r: [0, 0, 25], forearm_r: [0, 100, 0], head: [0, 14, 0], thigh_l: [-4, 0, 0], thigh_r: [-10, 0, 0], shin_l: [10, 0, 0], shin_r: [16, 0, 0] }],
      [1.5, { hips: [0, 14, 0], spine: [10, -10, 0], chest: [6, -6, 0], upperarm_l: [0, 0, -25], forearm_l: [0, -100, 0], upperarm_r: [0, 0, 95], forearm_r: [0, 25, 0], head: [0, -14, 0], thigh_l: [-10, 0, 0], thigh_r: [-4, 0, 0], shin_l: [16, 0, 0], shin_r: [10, 0, 0] }],
      [2.0, { hips: [0, -14, 0], spine: [10, 10, 0], chest: [6, 6, 0], upperarm_l: [0, 0, -95], forearm_l: [0, -25, 0], upperarm_r: [0, 0, 25], forearm_r: [0, 100, 0], head: [0, 14, 0], thigh_l: [-4, 0, 0], thigh_r: [-10, 0, 0], shin_l: [10, 0, 0], shin_r: [16, 0, 0] }],
      [2.5, { spine: [-8, 0, 0], chest: [-6, 0, 0], upperarm_l: [0, 0, -150], forearm_l: [0, -30, 0], upperarm_r: [0, 0, 150], forearm_r: [0, 30, 0], thigh_l: [18, 0, 0], thigh_r: [18, 0, 0], shin_l: [6, 0, 0], shin_r: [6, 0, 0] }],
      [3.0, { spine: [14, 0, 0], chest: [8, 0, 0], upperarm_l: [0, 0, -60], forearm_l: [0, -120, 0], upperarm_r: [0, 0, 60], forearm_r: [0, 120, 0], thigh_l: [-8, 0, 0], thigh_r: [-8, 0, 0], shin_l: [24, 0, 0], shin_r: [24, 0, 0] }],
      [3.5, { spine: [-8, 0, 0], chest: [-6, 0, 0], upperarm_l: [0, 0, -150], forearm_l: [0, -30, 0], upperarm_r: [0, 0, 150], forearm_r: [0, 30, 0], thigh_l: [18, 0, 0], thigh_r: [18, 0, 0] }],
      [4.0, { spine: [6, 0, 0], chest: [4, 0, 0], upperarm_l: [0, 0, -45], forearm_l: [0, -70, 0], upperarm_r: [0, 0, 45], forearm_r: [0, 70, 0], thigh_l: [-6, 0, 0], thigh_r: [-6, 0, 0], shin_l: [12, 0, 0], shin_r: [12, 0, 0] }],
    ],
  },
  dance_floss: {
    ar: 'فلوس', dur: 4.0, loop: true,
    keys: [
      [0.0, { hips: [0, 18, 0], spine: [0, -12, 0], upperarm_l: [0, 0, -55], forearm_l: [0, -15, 0], upperarm_r: [0, 0, 55], forearm_r: [0, 15, 0], thigh_l: [-4, 0, 0], thigh_r: [-4, 0, 0] }],
      [0.5, { hips: [0, -18, 0], spine: [0, 12, 0], upperarm_l: [35, 0, -20], forearm_l: [0, -15, 0], upperarm_r: [-35, 0, 20], forearm_r: [0, 15, 0] }],
      [1.0, { hips: [0, 18, 0], spine: [0, -12, 0], upperarm_l: [-35, 0, -20], forearm_l: [0, -15, 0], upperarm_r: [35, 0, 20], forearm_r: [0, 15, 0] }],
      [1.5, { hips: [0, -18, 0], spine: [0, 12, 0], upperarm_l: [35, 0, -20], forearm_l: [0, -15, 0], upperarm_r: [-35, 0, 20], forearm_r: [0, 15, 0] }],
      [2.0, { hips: [0, 18, 0], spine: [0, -12, 0], upperarm_l: [-35, 0, -20], forearm_l: [0, -15, 0], upperarm_r: [35, 0, 20], forearm_r: [0, 15, 0] }],
      [2.5, { hips: [0, -18, 0], spine: [0, 12, 0], upperarm_l: [35, 0, -20], forearm_l: [0, -15, 0], upperarm_r: [-35, 0, 20], forearm_r: [0, 15, 0] }],
      [3.0, { hips: [0, 18, 0], spine: [0, -12, 0], upperarm_l: [-35, 0, -20], forearm_l: [0, -15, 0], upperarm_r: [35, 0, 20], forearm_r: [0, 15, 0] }],
      [3.5, { hips: [0, -18, 0], spine: [0, 12, 0], upperarm_l: [35, 0, -20], forearm_l: [0, -15, 0], upperarm_r: [-35, 0, 20], forearm_r: [0, 15, 0] }],
      [4.0, { hips: [0, 18, 0], spine: [0, -12, 0], upperarm_l: [-35, 0, -20], forearm_l: [0, -15, 0], upperarm_r: [35, 0, 20], forearm_r: [0, 15, 0] }],
    ],
  },
  dance_clap: {
    ar: 'تصفيق وتلويح', dur: 3.0, loop: true,
    keys: [
      [0.0, { upperarm_l: [0, 0, -55], forearm_l: [0, -60, 0], upperarm_r: [0, 0, 55], forearm_r: [0, 60, 0] }],
      [0.35, { upperarm_l: [0, 0, -55], forearm_l: [0, -95, 0], upperarm_r: [0, 0, 55], forearm_r: [0, 95, 0] }],
      [0.7, { upperarm_l: [0, 0, -55], forearm_l: [0, -60, 0], upperarm_r: [0, 0, 55], forearm_r: [0, 60, 0] }],
      [1.05, { upperarm_l: [0, 0, -55], forearm_l: [0, -95, 0], upperarm_r: [0, 0, 55], forearm_r: [0, 95, 0] }],
      [1.4, { upperarm_l: [0, 0, -55], forearm_l: [0, -60, 0], upperarm_r: [0, 0, 55], forearm_r: [0, 60, 0] }],
      [1.8, { upperarm_r: [0, 0, -160], forearm_r: [0, 15, 0], hand_r: [0, 0, 25], head: [0, 0, 10], upperarm_l: [0, 0, -45], forearm_l: [0, -50, 0] }],
      [2.1, { upperarm_r: [0, 0, -160], forearm_r: [0, 15, 0], hand_r: [0, 0, -25], head: [0, 0, -10], upperarm_l: [0, 0, -45], forearm_l: [0, -50, 0] }],
      [2.4, { upperarm_r: [0, 0, -160], forearm_r: [0, 15, 0], hand_r: [0, 0, 25], head: [0, 0, 10], upperarm_l: [0, 0, -45], forearm_l: [0, -50, 0] }],
      [2.7, { upperarm_r: [0, 0, -160], forearm_r: [0, 15, 0], hand_r: [0, 0, -25], head: [0, 0, -10], upperarm_l: [0, 0, -45], forearm_l: [0, -50, 0] }],
      [3.0, { upperarm_l: [0, 0, -55], forearm_l: [0, -60, 0], upperarm_r: [0, 0, 55], forearm_r: [0, 60, 0] }],
    ],
  },
  dance_victory: {
    ar: 'احتفال', dur: 2.6, loop: true,
    keys: [
      [0.0, { upperarm_l: [0, 0, -60], forearm_l: [0, -80, 0], upperarm_r: [0, 0, 60], forearm_r: [0, 80, 0], spine: [0, 0, 0] }],
      [0.5, { upperarm_l: [0, 0, -165], forearm_l: [0, -10, 0], upperarm_r: [0, 0, 165], forearm_r: [0, 10, 0], spine: [-8, 0, 0], head: [-10, 0, 0], thigh_l: [10, 0, 0], thigh_r: [10, 0, 0] }],
      [1.0, { upperarm_l: [0, 0, -150], forearm_l: [0, -35, 0], upperarm_r: [0, 0, 150], forearm_r: [0, 35, 0], spine: [4, 0, 0], head: [4, 0, 0], thigh_l: [-4, 0, 0], thigh_r: [-4, 0, 0] }],
      [1.5, { upperarm_l: [0, 0, -165], forearm_l: [0, -10, 0], upperarm_r: [0, 0, 165], forearm_r: [0, 10, 0], spine: [-8, 0, 0], head: [-10, 0, 0], thigh_l: [10, 0, 0], thigh_r: [10, 0, 0] }],
      [2.0, { upperarm_l: [0, 0, -150], forearm_l: [0, -35, 0], upperarm_r: [0, 0, 150], forearm_r: [0, 35, 0], spine: [4, 0, 0], head: [4, 0, 0] }],
      [2.6, { upperarm_l: [0, 0, -60], forearm_l: [0, -80, 0], upperarm_r: [0, 0, 60], forearm_r: [0, 80, 0], spine: [0, 0, 0] }],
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
      if (rest && !rest[b]) continue;            // العظمة مش في الريج ده
      const base = (rest && rest[b]) || new THREE.Quaternion();
      const vals = [];
      for (const [, pose] of E.keys) {
        const e = pose[b] || [0, 0, 0];
        const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(e[0] * D, e[1] * D, e[2] * D, 'XYZ'));
        q.premultiply(base);                     // دوران في فضاء الأب
        vals.push(q.x, q.y, q.z, q.w);
      }
      tracks.push(new THREE.QuaternionKeyframeTrack(b + '.quaternion', times, vals));
    }
    if (!tracks.length) continue;
    const clip = new THREE.AnimationClip(id, E.dur, tracks);
    clip.userData = { emote: true, ar: E.ar };
    out.push(clip);
  }
  return out;
}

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
      // ١) شمال فوق مفرود · يمين تحت مقفول · الراس شمال
      K(0, { upperarm_l: [0, 0, 88], forearm_l: [0, 0, 0], upperarm_r: [0, 0, 70], forearm_r: [0, 0, 92], head: [0, 30, 0], spine: [0, 0, 0], chest: [0, 10, 0] }),
      // ٢) شمال تحت مقفول · يمين فوق مفرود · الراس يمين
      K(1, { upperarm_l: [0, 0, 14], forearm_l: [0, 0, -95], upperarm_r: [0, 0, -88], forearm_r: [0, 0, 0], head: [0, -30, 0], spine: [0, 0, 0], chest: [0, -10, 0] }),
      // ٣) الاتنين قدام بزاوية ٩٠ والراس نازلة — وضعية الروبوت الكلاسيكية
      K(2, { upperarm_l: [0, 80, 10], forearm_l: [0, 0, -90], upperarm_r: [0, -80, -10], forearm_r: [0, 0, 90], head: [24, 0, 0], spine: [8, 0, 0], chest: [5, 0, 0] }),
      // ٤) شمال قدام · يمين تحت مقفول · الراس يمين
      K(3, { upperarm_l: [0, 80, 10], forearm_l: [0, 0, -90], upperarm_r: [0, 0, 70], forearm_r: [0, 0, 92], head: [0, -28, 0], spine: [0, 0, 0], chest: [0, -8, 0] }),
      // ٥) الاتنين فوق مفرودين · الراس لفوق
      K(4, { upperarm_l: [0, 0, 88], forearm_l: [0, 0, 0], upperarm_r: [0, 0, -88], forearm_r: [0, 0, 0], head: [-18, 0, 0], spine: [-4, 0, 0], chest: [0, 0, 0] }),
      // ٦) الاتنين تحت مقفولين جنب الجسم — عسكري
      K(5, { upperarm_l: [0, 0, 14], forearm_l: [0, 0, -95], upperarm_r: [0, 0, -14], forearm_r: [0, 0, 95], head: [0, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0] }),
      // ٧) يمين قدام · شمال تحت مقفول · الراس شمال
      K(6, { upperarm_l: [0, 0, 14], forearm_l: [0, 0, -95], upperarm_r: [0, -80, -10], forearm_r: [0, 0, 90], head: [0, 28, 0], spine: [0, 0, 0], chest: [0, 8, 0] }),
      // ٨) عدّية: الاتنين نص فوق والراس في النص
      K(7, { upperarm_l: [0, 40, 45], forearm_l: [0, 0, -45], upperarm_r: [0, -40, -45], forearm_r: [0, 0, 45], head: [0, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0] }),
    ],
  },
  // هيب هوب: ركبة مرفوعة، كتف مايل، راس بتتحرك، دراع بيتقافل
  dance_hiphop: {
    ar: 'هيب هوب', dur: 4.0, loop: true,
    keys: [
      // نزلة (bounce) + ميل لليسار، الكوعين مقفولين قدام الصدر
      K(0, { thigh_l: [-16, 0, 0], shin_l: [32, 0, 0], thigh_r: [-16, 0, 0], shin_r: [32, 0, 0], spine: [4, 10, 0], chest: [0, -8, 0], head: [-4, -10, 0], upperarm_l: [0, 0, 40], forearm_l: [0, 0, -75], upperarm_r: [0, 0, -12], forearm_r: [0, 0, 95] }),
      // طلعة + رفع الدراع الشمال
      K(1, { thigh_l: [-4, 0, 0], shin_l: [9, 0, 0], thigh_r: [-4, 0, 0], shin_r: [9, 0, 0], spine: [-3, 4, 0], chest: [0, -3, 0], head: [3, -4, 0], upperarm_l: [0, 0, 58], forearm_l: [0, 0, -52], upperarm_r: [0, 0, -18], forearm_r: [0, 0, 78] }),
      // نزلة + ميل لليمين
      K(2, { thigh_l: [-16, 0, 0], shin_l: [32, 0, 0], thigh_r: [-16, 0, 0], shin_r: [32, 0, 0], spine: [4, -10, 0], chest: [0, 8, 0], head: [-4, 10, 0], upperarm_l: [0, 0, 12], forearm_l: [0, 0, -95], upperarm_r: [0, 0, -40], forearm_r: [0, 0, 75] }),
      // طلعة + رفع الدراع اليمين
      K(3, { thigh_l: [-4, 0, 0], shin_l: [9, 0, 0], thigh_r: [-4, 0, 0], shin_r: [9, 0, 0], spine: [-3, -4, 0], chest: [0, 3, 0], head: [3, 4, 0], upperarm_l: [0, 0, 18], forearm_l: [0, 0, -78], upperarm_r: [0, 0, -58], forearm_r: [0, 0, 52] }),
      // رفعة ركبة شمال + ضربة دراع
      K(4, { thigh_l: [-55, 0, 0], shin_l: [70, 0, 0], thigh_r: [-6, 0, 0], shin_r: [14, 0, 0], spine: [2, 12, 0], chest: [0, -10, 0], head: [-2, -12, 0], upperarm_l: [0, 0, 46], forearm_l: [0, 0, -68], upperarm_r: [0, 0, -8], forearm_r: [0, 0, 100] }),
      // الاتنين فوق (raise the roof) — فرق واضح عن باقي المفاتيح
      K(5, { thigh_l: [-6, 0, 0], shin_l: [12, 0, 0], thigh_r: [-6, 0, 0], shin_r: [12, 0, 0], spine: [-2, 0, 0], chest: [0, 0, 0], head: [4, 0, 0], upperarm_l: [0, 0, 72], forearm_l: [0, 0, -34], upperarm_r: [0, 0, -72], forearm_r: [0, 0, 34] }),
      // رفعة ركبة يمين + ضربة الدراع التاني
      K(6, { thigh_l: [-6, 0, 0], shin_l: [14, 0, 0], thigh_r: [-55, 0, 0], shin_r: [70, 0, 0], spine: [2, -12, 0], chest: [0, 10, 0], head: [-2, 12, 0], upperarm_l: [0, 0, 8], forearm_l: [0, 0, -100], upperarm_r: [0, 0, -46], forearm_r: [0, 0, 68] }),
      // استقرار قبل اللفة — دراعين على الوسط بزاوية مختلفة
      K(7, { thigh_l: [-10, 0, 0], shin_l: [20, 0, 0], thigh_r: [-10, 0, 0], shin_r: [20, 0, 0], spine: [2, 0, 0], chest: [0, 0, 0], head: [0, 6, 0], upperarm_l: [0, 0, 28], forearm_l: [0, 0, -88], upperarm_r: [0, 0, -28], forearm_r: [0, 0, 88] }),
    ],
  },
  // فلوس: الدراعين بيتأرجحوا واطي يمين وشمال والورك في العكس
  dance_floss: {
    ar: 'فلوس', dur: 4.0, loop: true,
    keys: [
      // ١) الدراعين واطيين قدام الوسط والجسم ملفوف لشمال، الورك رايح يمين
      K(0, { upperarm_l: [0, 70, -55], forearm_l: [0, 0, -85], upperarm_r: [0, -70, 55], forearm_r: [0, 0, 85], hips: [0, 16, 6], spine: [0, -11, -4], spine1: [0, -6, 0], chest: [0, -5, 0], head: [0, 12, 0], thigh_l: [-6, 0, 0], shin_l: [10, 0, 0], thigh_r: [-3, 0, 0], shin_r: [6, 0, 0] }),
      // ٢) نفس الجهة أوطى وأعمق + نزلة على الركب
      K(1, { upperarm_l: [0, 20, -10], forearm_l: [0, 0, -34], upperarm_r: [0, -70, 18], forearm_r: [0, 0, 100], hips: [0, 20, 9], spine: [0, -14, -5], spine1: [0, -8, 0], chest: [0, -6, 0], head: [0, 14, 0], thigh_l: [-13, 0, 0], shin_l: [24, 0, 0], thigh_r: [-8, 0, 0], shin_r: [15, 0, 0] }),
      // ٣) عدّية النص: الاتنين عابرين قدام الصدر والإيدين جنب بعض، الجسم قايم
      K(2, { upperarm_l: [0, 72, -30], forearm_l: [0, 0, -100], upperarm_r: [0, -72, 30], forearm_r: [0, 0, 100], hips: [0, 0, 0], spine: [0, 0, 0], spine1: [0, 0, 0], chest: [0, 0, 0], head: [0, 0, 0], thigh_l: [-4, 0, 0], shin_l: [8, 0, 0], thigh_r: [-4, 0, 0], shin_r: [8, 0, 0] }),
      // ٤) رمية ليمين (مراية ١)
      K(3, { upperarm_l: [0, 78, -30], forearm_l: [0, 0, -95], upperarm_r: [0, -10, -12], forearm_r: [0, 0, 16], hips: [0, -16, -6], spine: [0, 11, 4], spine1: [0, 6, 0], chest: [0, 5, 0], head: [0, -12, 0], thigh_l: [-3, 0, 0], shin_l: [6, 0, 0], thigh_r: [-6, 0, 0], shin_r: [10, 0, 0] }),
      // ٥) مراية ٢ (أوطى وأعمق)
      K(4, { upperarm_l: [0, 70, -18], forearm_l: [0, 0, -100], upperarm_r: [0, -20, 10], forearm_r: [0, 0, 34], hips: [0, -20, -9], spine: [0, 14, 5], spine1: [0, 8, 0], chest: [0, 6, 0], head: [0, -14, 0], thigh_l: [-8, 0, 0], shin_l: [15, 0, 0], thigh_r: [-13, 0, 0], shin_r: [24, 0, 0] }),
      // ٦) أكسنت: الاتنين فوق في V، الجسم لفّة بسيطة، نزلة خفيفة
      K(5, { upperarm_l: [0, 0, 62], forearm_l: [0, 0, -34], upperarm_r: [0, 0, -62], forearm_r: [0, 0, 34], hips: [0, 0, 0], spine: [-5, 0, 0], spine1: [0, 0, 0], chest: [0, 0, 0], head: [-7, 0, 0], thigh_l: [-7, 0, 0], shin_l: [14, 0, 0], thigh_r: [-7, 0, 0], shin_r: [14, 0, 0] }),
      // ٧) رمية شمال عالية + رفعة ركبة يمين (الوزن على الشمال)
      K(6, { upperarm_l: [0, 12, 34], forearm_l: [0, 0, -10], upperarm_r: [0, -80, 40], forearm_r: [0, 0, 90], hips: [0, 16, 7], spine: [0, -11, -4], spine1: [0, -7, 0], chest: [0, -5, 0], head: [0, 13, 0], thigh_r: [-28, 0, 0], shin_r: [42, 0, 0], thigh_l: [-3, 0, 0], shin_l: [6, 0, 0] }),
      // ٨) استقرار: الإيدين على الوسط، الركب متنية، ميل قدام بسيط
      K(7, { upperarm_l: [0, 0, -42], forearm_l: [0, 0, -72], upperarm_r: [0, 0, 42], forearm_r: [0, 0, 72], hips: [0, -6, -3], spine: [7, 4, 0], spine1: [3, 0, 0], chest: [0, 2, 0], head: [4, -4, 0], thigh_l: [-11, 0, 0], shin_l: [20, 0, 0], thigh_r: [-11, 0, 0], shin_r: [20, 0, 0] }),
    ],
  },
  // تصفيق: إيدين بتتقابل قدام الصدر ٤ مرات والجسم بيتمايل
  dance_clap: {
    ar: 'تصفيق', dur: 4.0, loop: true,
    keys: [
      // ١) مفتوح على الصدر + ميل شمال — الإيدين قدام والصدر ملفوف
      K(0, { upperarm_l: [0, 70, -80], forearm_l: [0, 0, -105], upperarm_r: [0, -70, 80], forearm_r: [0, 0, 105], spine: [0, 10, 0], spine1: [0, 6, 0], chest: [0, 6, 0], head: [0, 8, 0], hips: [0, 8, 0], thigh_l: [-6, 0, 0], shin_l: [10, 0, 0] }),
      // ٢) كفّ على كف على الصدر
      K(1, { upperarm_l: [0, 50, -90], forearm_l: [0, 0, -105], upperarm_r: [0, -50, 90], forearm_r: [0, 0, 105], spine: [3, 0, 0], spine1: [0, 0, 0], chest: [0, 0, 0], head: [0, 0, 0], hips: [0, 0, 0], thigh_l: [-2, 0, 0], shin_l: [4, 0, 0], thigh_r: [-2, 0, 0], shin_r: [4, 0, 0] }),
      // ٣) مفتوح على الصدر + ميل يمين
      K(2, { upperarm_l: [0, 70, -80], forearm_l: [0, 0, -105], upperarm_r: [0, -70, 80], forearm_r: [0, 0, 105], spine: [0, -10, 0], spine1: [0, -6, 0], chest: [0, -6, 0], head: [0, -8, 0], hips: [0, -8, 0], thigh_r: [-6, 0, 0], shin_r: [10, 0, 0] }),
      // ٤) كفّ على كف + نزلة خفيفة على الركب
      K(3, { upperarm_l: [0, 50, -90], forearm_l: [0, 0, -105], upperarm_r: [0, -50, 90], forearm_r: [0, 0, 105], spine: [5, 0, 0], spine1: [0, 0, 0], chest: [0, 0, 0], head: [3, 0, 0], hips: [0, 0, 0], thigh_l: [-6, 0, 0], shin_l: [12, 0, 0], thigh_r: [-6, 0, 0], shin_r: [12, 0, 0] }),
      // ٥) مفتوح واطي (مستوى البطن) والجسم نازل
      K(4, { upperarm_l: [0, 40, -70], forearm_l: [0, 0, -60], upperarm_r: [0, -40, 70], forearm_r: [0, 0, 60], spine: [7, 0, 0], spine1: [3, 0, 0], chest: [0, 0, 0], head: [5, 0, 0], hips: [0, 0, 0], thigh_l: [-14, 0, 0], shin_l: [24, 0, 0], thigh_r: [-14, 0, 0], shin_r: [24, 0, 0] }),
      // ٦) كفّ على كف واطي، الجسم في أعمق نقطة
      K(5, { upperarm_l: [0, 20, -80], forearm_l: [0, 0, -60], upperarm_r: [0, -20, 80], forearm_r: [0, 0, 60], spine: [9, 0, 0], spine1: [4, 0, 0], chest: [0, 0, 0], head: [7, 0, 0], hips: [0, 0, 0], thigh_l: [-18, 0, 0], shin_l: [30, 0, 0], thigh_r: [-18, 0, 0], shin_r: [30, 0, 0] }),
      // ٧) أكسنت: الإيدين مفتوحين لبرّه والجسم طالع لفوق
      K(6, { upperarm_l: [0, 70, -25], forearm_l: [0, 0, -30], upperarm_r: [0, -70, 25], forearm_r: [0, 0, 30], spine: [-6, 0, 0], spine1: [-2, 0, 0], chest: [0, 0, 0], head: [-8, 0, 0], hips: [0, 0, 0], thigh_l: [-3, 0, 0], shin_l: [6, 0, 0], thigh_r: [-3, 0, 0], shin_r: [6, 0, 0] }),
      // ٨) كفّ على كف (آخر اللحظة — بيلفّ على أول مفتاح)
      K(7, { upperarm_l: [0, 50, -90], forearm_l: [0, 0, -105], upperarm_r: [0, -50, 90], forearm_r: [0, 0, 105], spine: [5, -8, 0], spine1: [0, -4, 0], chest: [0, -4, 0], head: [3, 10, 0], hips: [0, 0, 0], thigh_l: [-2, 0, 0], shin_l: [4, 0, 0], thigh_r: [-2, 0, 0], shin_r: [4, 0, 0] }),
    ],
  },
  // احتفال: إيدين فوق الراس، قفزة صغيرة، بعدها نزول
  dance_victory: {
    ar: 'احتفال', dur: 4.0, loop: true,
    keys: [
      // ١) الدراعين واطي مفتوحين — استعداد
      K(0, { upperarm_l: [0, 0, -60], forearm_l: [0, 0, -80], upperarm_r: [0, 0, 60], forearm_r: [0, 0, 80], spine: [0, 0, 0], head: [0, 0, 0], thigh_l: [0, 0, 0], thigh_r: [0, 0, 0] }),
      // ٢) قفزة: الاتنين فوق مفرودين والركب مرفوعة
      K(1, { upperarm_l: [0, 0, 88], forearm_l: [0, 0, -10], upperarm_r: [0, 0, -88], forearm_r: [0, 0, 10], spine: [-8, 0, 0], head: [-12, 0, 0], thigh_l: [-14, 0, 0], thigh_r: [-14, 0, 0], shin_l: [22, 0, 0], shin_r: [22, 0, 0] }),
      // ٣) هبوط: الاتنين فوق بس الكوعين مقفولين والركب متنية
      K(2, { upperarm_l: [0, 0, 80], forearm_l: [0, 0, -55], upperarm_r: [0, 0, -80], forearm_r: [0, 0, 55], spine: [5, 0, 0], head: [6, 0, 0], thigh_l: [-10, 0, 0], thigh_r: [-10, 0, 0], shin_l: [18, 0, 0], shin_r: [18, 0, 0] }),
      // ٤) ضربة فوق بالراس لفوق
      K(3, { upperarm_l: [0, 0, 88], forearm_l: [0, 0, -10], upperarm_r: [0, 0, -88], forearm_r: [0, 0, 10], spine: [-8, 0, 0], head: [-14, 0, 0], thigh_l: [-3, 0, 0], thigh_r: [-3, 0, 0], shin_l: [6, 0, 0], shin_r: [6, 0, 0] }),
      // ٥) نص: الاتنين على الجناب بزاوية ٤٥
      K(4, { upperarm_l: [0, 0, 40], forearm_l: [0, 0, -60], upperarm_r: [0, 0, -40], forearm_r: [0, 0, 60], spine: [0, 0, 0], head: [0, 0, 0], thigh_l: [-6, 0, 0], thigh_r: [-6, 0, 0], shin_l: [12, 0, 0], shin_r: [12, 0, 0] }),
      // ٦) انحناء لتحت والإيدين ورا — تنويع
      K(5, { upperarm_l: [0, 0, -70], forearm_l: [0, 0, -95], upperarm_r: [0, 0, 70], forearm_r: [0, 0, 95], spine: [14, 0, 0], head: [12, 0, 0], thigh_l: [-8, 0, 0], thigh_r: [-8, 0, 0], shin_l: [14, 0, 0], shin_r: [14, 0, 0] }),
      // ٧) قفزة تانية برجل واحدة والراس لفوق
      K(6, { upperarm_l: [0, 0, 88], forearm_l: [0, 0, -10], upperarm_r: [0, 0, -88], forearm_r: [0, 0, 10], spine: [-6, 6, 0], head: [-10, 8, 0], thigh_r: [-26, 0, 0], shin_r: [38, 0, 0], thigh_l: [-2, 0, 0], shin_l: [4, 0, 0] }),
      // ٨) رجوع: الإيدين على الجناب والجسم مستقيم
      K(7, { upperarm_l: [0, 0, -30], forearm_l: [0, 0, -40], upperarm_r: [0, 0, 30], forearm_r: [0, 0, 40], spine: [2, 0, 0], head: [2, 0, 0], thigh_l: [-4, 0, 0], thigh_r: [-4, 0, 0], shin_l: [8, 0, 0], shin_r: [8, 0, 0] }),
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

// ٩٢٥: عيلة السطوح الطينية. قرار تصميم للمستخدم (مش استنتاج من الكود):
// سطوح البلدة كلها طين، في عيلة واحدة، وبتتفاوت بيت ورا بيت، لأن سطر سطوح فاتح
// وموحّد مالوش أي بنية واللي خلى البلدة تقرا «طقم موديل» مش بلدة.
//
// السبب الميكانيكي اللي خلّى اللون القديم مايبانش: البيت بياخد مادته round-robin من ٦،
// وواحد بس فيهم (brick) سقفه طوبي؛ الخمسة الباقيين سقفهم فاتح بالتصميم. فحتى بعد ما
// وزن المزج بقى ٠٫٨٥ للسقف، خمس بيوت من ستة كان سقفها فاتح (١٧٠–٢٠٠) — يعني نفس المشكلة.
// الحل: السقف مايقراش بالِت الحيطة خالص؛ بياخد من العيلة دي، والاختيار من إحداثيات البيت
// فمفيش أي حالة عشوائية بتتغير كل تحميل.
//
// الأرقام دي بتتخلط بعدين ٠٫٨٥ مع قاعدة 0xd6d0c4 في make() (interiors.js)، فاللي اللاعب
// بيشوفه أفتح شوية من الستة عشرية اللي هنا. الاختيار والتفاوت الاتنين من (x,z) بنفس
// طريقة التلوينة الموجودة (٨٥٦) عشان يفضلوا حتميين.
export const CLAY_ROOFS = [0x8e5a3c, 0x7a5b49, 0x6b4a38, 0xa98d74];

/* تفاوت الدرجة لكل بيت: ٠٫٨٦–١٫١٤. أوسع من تلوينة الحيطة (٠٫٩٠–١٫١٠) عن قصد —
   المطلوب إن الفرق يبان على ١٥٠ متر، مش إنه يكون موجود في الداتا وبس. */
export const CLAY_TINT_MIN = 0.86;
export const CLAY_TINT_MAX = 1.14;

const fract = (v) => v - Math.floor(v);

/* هاش حتمي من إحداثيات البيت. salt بيفصل اختيار العيلة عن اختيار الدرجة،
   عشان اللونين مايبقوش متزامنين (كل ما البيت ياخد عيلة معينة ياخد نفس الدرجة). */
export function clayHash(x = 0, z = 0, salt = 1) {
  return fract(Math.sin((x || 0) * 12.9898 + (z || 0) * 78.233 + salt * 37.719) * 43758.5453);
}

export function clayPick(x = 0, z = 0) {
  const h0 = clayHash(x, z, 1);
  const idx = Math.min(CLAY_ROOFS.length - 1, Math.floor(h0 * CLAY_ROOFS.length));
  const tint = CLAY_TINT_MIN + (CLAY_TINT_MAX - CLAY_TINT_MIN) * clayHash(x, z, 7);
  const base = CLAY_ROOFS[idx];
  const ch = [(base >> 16) & 255, (base >> 8) & 255, base & 255]
    .map((c) => Math.max(0, Math.min(255, Math.round(c * tint))));
  return { idx, base, tint, rgb: ch, hex: (ch[0] << 16) | (ch[1] << 8) | ch[2] };
}

/* اللون اللي بيتحط في concArr (قبل مزج make) */
export function clayRoof(x = 0, z = 0) {
  return clayPick(x, z).hex;
}

/* اللون اللي اللاعب بيشوفه فعلًا: نفس مزج make() — ٠٫٨٥ مع 0xd6d0c4 */
export const TINT_BASE = [0xd6, 0xd0, 0xc4];
export function blended(rgb, w = 0.85) {
  return [0, 1, 2].map((i) => Math.round(TINT_BASE[i] * (1 - w) + rgb[i] * w));
}

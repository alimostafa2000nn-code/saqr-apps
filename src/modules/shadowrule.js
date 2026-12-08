/* ٩٨٧: قاعدة كاسترز الظل — whitelist بقرار الوالد: الظل بيتفعّل للأجسام اللي ظلها بيفرق بس
   (الشخصيات، العربيات، الأسلحة، حوائط وأسطح المباني، المستودع). الأرضية والعشب والشجيرات
   والحصى الصغير والديكور الداخلي والأرفف الصغيرة: مفيش ظل.
   الدالة نقية من غير three عشان تتختبر في node. */
export const NO_CAST = /decal|loot|pebble|dust|smoke|particle|billboard|sprite|glow|light_|wire|flag|grass|bush|shrub|gravel|\|in_|\bin_|wa_|shelf|_small|tire|tread|assault-rifle|^wpn_glove|^fp_hands/i;
export const YES_CAST = /bot|player|char|veh|car|truck|wheel|hull|chassis|palm|landmark/i;
export const CAST_MIN_H = 2.0;   // ٩٨٧: كان ٠٫٣٥ — أي حاجة فوق ٣٥ سم كانت بتعمل ظل (٤٩٦ كاستر)
export const CAST_MIN_W = 1.2;
export function shadowCaster(o) {
  if (!o || o.noShadow) return false;
  const n = o.name || '';
  if (NO_CAST.test(n)) return false;
  if (YES_CAST.test(n)) return true;
  const h = o.h || 0, w = o.w || 0;
  return h >= CAST_MIN_H && w >= CAST_MIN_W;
}

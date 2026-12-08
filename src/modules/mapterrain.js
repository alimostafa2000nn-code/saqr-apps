// ٩٣٧: لوك الأرض والضباب حسب الخريطة — الساحة صحرا/نجيلة، البلدة زي ما هي.
// الموديول ده أرقام صافية من غير three ولا DOM عشان يتختبر في node.
export const SAHA_RE = /arena|saha/i;

export function isSahaMap(id) { return SAHA_RE.test(String(id || '')); }

// أرضية الرمل الحالية (worldart.js): الخريطة بتتقري لومينانس وبتتلوّن بالهدف ده.
export const SAND_LOOK = { sat: 0.15, tint: [1.68, 1.51, 1.23] };
// النجيلة: نفس الحبيبات والماكرو بتاعة الرمل، بهدف أخضر. R وB أقل من G بـ٣ مرات تقريبًا
// عشان تفضل خضرا مش زيتوني، وsat أعلى شوية عشان بقع الخريطة تبان.
export const GRASS_LOOK = { sat: 0.30, tint: [0.46, 1.02, 0.30] };

export function groundLook(mapId, kind) {
  const grass = isSahaMap(mapId) && (kind === 'sand' || kind === 'default');
  return grass ? { look: 'grass', sat: GRASS_LOOK.sat, tint: GRASS_LOOK.tint.slice() }
               : { look: 'sand', sat: SAND_LOOK.sat, tint: SAND_LOOK.tint.slice() };
}

// ضباب الصحرا: لون الهوا الترابي بدل الأزرق (0x749bc6 كان بيحوّل كل البعيد موف).
export const SAND_HAZE = 0xc9b08a;
export const SAHA_FOG_MIX = 0.8;
export function fogMixFor(mapId) { return isSahaMap(mapId) ? SAHA_FOG_MIX : 0; }

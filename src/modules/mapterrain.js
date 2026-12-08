// ٩٣٧: لوك الأرض والضباب حسب الخريطة — الساحة صحرا/نجيلة، البلدة زي ما هي.
// الموديول ده أرقام صافية من غير three ولا DOM عشان يتختبر في node.
export const SAHA_RE = /arena|saha/i;

// ٩٣٧: مصدر id الخريطة وقت التشغيل. __MAPLOADED هو اللي world.js بيكتبه فعلاً قبل البناء؛
// __SCALED_MAP نسخة الـJSON وممكن تتحط بعدين. الاتنين مقروضين هنا عشان مفيش استيراد دائري.
export function mapIdFromGlobals(w) {
  try { const m = w.__MAPLOADED; if (m && typeof m.id === 'string') return m.id; } catch (e) {}
  try { const m = w.__SCALED_MAP; if (m && m.meta && m.meta.map_id) return m.meta.map_id; } catch (e) {}
  return '';
}

export function isSahaMap(id) { return SAHA_RE.test(String(id || '')); }

// أرضية الرمل الحالية (worldart.js): الخريطة بتتقري لومينانس وبتتلوّن بالهدف ده.
export const SAND_LOOK = { sat: 0.15, tint: [1.68, 1.51, 1.23] };
// النجيلة: نفس الحبيبات والماكرو بتاعة الرمل، بهدف أخضر. R وB أقل من G بـ٣ مرات تقريبًا
// عشان تفضل خضرا مش زيتوني، وsat أعلى شوية عشان بقع الخريطة تبان.
export const GRASS_LOOK = { sat: 0.42, tint: [0.40, 0.92, 0.26] };

export function groundLook(mapId, kind) {
  const grass = isSahaMap(mapId) && (kind === 'sand' || kind === 'default');
  return grass ? { look: 'grass', sat: GRASS_LOOK.sat, tint: GRASS_LOOK.tint.slice() }
               : { look: 'sand', sat: SAND_LOOK.sat, tint: SAND_LOOK.tint.slice() };
}

// ضباب الصحرا: لون الهوا الترابي بدل الأزرق (0x749bc6 كان بيحوّل كل البعيد موف).
export const SAND_HAZE = 0xc9b08a;
export const SAHA_FOG_MIX = 0.8;
export function fogMixFor(mapId) { return isSahaMap(mapId) ? SAHA_FOG_MIX : 0; }

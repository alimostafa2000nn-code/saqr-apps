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

/* ٩٤١: خريطة map_arena_saha أرضيتها الوحيدة اسمها ground_main ونوعها dirt_road،
   فقاعدة «الرمل والافتراضي بس» كانت بتسيبها تراب. القاعدة الجديدة: على خرايط الساحة،
   الأرضية الأساسية (ground_main) نجيلة مهما كان نوعها — والرقاع المكتوبة (طرق/بلاكات) تفضل نوعها. */
export function groundLook(mapId, kind, id) {
  const main = id === 'ground_main';
  const grass = isSahaMap(mapId) && (kind === 'sand' || kind === 'default' || main);
  return grass ? { look: 'grass', sat: GRASS_LOOK.sat, tint: GRASS_LOOK.tint.slice() }
               : { look: 'sand', sat: SAND_LOOK.sat, tint: SAND_LOOK.tint.slice() };
}

// ٩٤١: الـoverlay اللي فوق الأرضية في الساحة — قرار الوالد (ج): يفضل، بقع ترابية باهتة
// أغمق من النجيلة، وشفافية ٠٫٤٠ عشان النجيلة تبان من تحته. البلدة ما بتستخدموش.
export const SAHA_OVERLAY = { opacity: 0.40, base: [0.44, 0.62, 0.30], patch: [0.36, 0.32, 0.20] };

// ضباب الصحرا: لون الهوا الترابي بدل الأزرق (0x749bc6 كان بيحوّل كل البعيد موف).
export const SAND_HAZE = 0xc9b08a;
export const SAHA_FOG_MIX = 0.8;
export function fogMixFor(mapId) { return isSahaMap(mapId) ? SAHA_FOG_MIX : 0; }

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

// ٩٤٣: map_arena_saha بالاسم بالظبط. القرارات اللي الوالد حددها «على الساحة بس» (شيل
// المخاريط وتخفيف جبال الأفق) بتمشي على الخريطة دي وحدها، والحوش القديم (map_arena_yard)
// بيفضل زي ما هو لحد ما يطلب.
export const SAHA_ONLY_RE = /^map_arena_saha$/;
export function isSahaExact(id) { return SAHA_ONLY_RE.test(String(id || '')); }

// أرضية الرمل الحالية (worldart.js): الخريطة بتتقري لومينانس وبتتلوّن بالهدف ده.
export const SAND_LOOK = { sat: 0.15, tint: [1.68, 1.51, 1.23] };
// النجيلة: نفس الحبيبات والماكرو بتاعة الرمل، بهدف أخضر. R وB أقل من G بـ٣ مرات تقريبًا
// عشان تفضل خضرا مش زيتوني، وsat أعلى شوية عشان بقع الخريطة تبان.
export const GRASS_LOOK = { sat: 0.42, tint: [0.40, 0.92, 0.26] };

/* ٩٤١: خريطة map_arena_saha أرضيتها الوحيدة اسمها ground_main ونوعها dirt_road،
   فقاعدة «الرمل والافتراضي بس» كانت بتسيبها تراب. القاعدة الجديدة: على خرايط الساحة،
   الأرضية الأساسية (ground_main) نجيلة مهما كان نوعها — والرقاع المكتوبة (طرق/بلاكات) تفضل نوعها. */
/* ٩٤٣: مطابقة ميش الأرضية بمدخل الـJSON. كانت بتقرا gp.depth بس، وبلاطة arena_floor
   بتتبني PlaneGeometry (المقاس في width/height، مفيش depth) — يعني عمرها ما اتطابقت ولا
   اتلبست، وفضلت مادة الخرسانة الافتراضية. الفريم أثبتها: البكسل 230,218,200. */
export function groundMeshMatches(gp, g, pos) {
  if (!gp || !g || !g.size) return false;
  const gw = gp.width || 0;
  const gd = gp.depth != null ? gp.depth : (gp.height || 0);
  if (!(Math.abs(gw - g.size[0]) < 1.2 && Math.abs(gd - g.size[2]) < 1.2)) return false;
  if (!pos) return true;
  return Math.abs(pos.x - g.position[0]) < 0.7 && Math.abs(pos.z - g.position[2]) < 0.7;
}

let GROUND_OVERRIDE = null;   // من meta.ground_look في الماب
/* ٩٥٠: 'paving' — أرض حجر/طوب أحمر-بني للساحة (مرجع علي: أرضية حجر حمرا مش رمل).
   نفس حبيبات الرمل الإجرائية بس بتلوينة حمرا-بنية وsat واطي، عشان الماب بس. */
export const PAVING_LOOK = { sat: 0.22, tint: [1.02, 0.60, 0.44] };
export function setGroundLook(v) { GROUND_OVERRIDE = (v === 'grass' || v === 'sand' || v === 'dirt' || v === 'paving') ? v : null; }

export function groundLook(mapId, kind, id) {
  /* ٩٤٣: arena_floor هي البلاطة اللي arenaRing بيحطها فوق ground_main (world.js:742، نوعها
     concrete ومقاسها ٦١×٦١م على الساحة). كانت بتتكسّر smoothSand أبيض وتغطي النجيلة كلها —
     ده اللي كان بيمنع الأرض الخضرا من الظهور في الكادر. بقت أرضية أساسية برضه. */
  const main = id === 'ground_main' || id === 'arena_floor';
  // لو الماب حدد شكل الأرض (meta.ground_look) — نستخدمه بدل قاعدة الساحة. ماب تاني = زي الأصل.
  if (GROUND_OVERRIDE === 'paving') return { look: 'paving', sat: PAVING_LOOK.sat, tint: PAVING_LOOK.tint.slice() };
  if (GROUND_OVERRIDE) return { look: GROUND_OVERRIDE, sat: GROUND_OVERRIDE === 'grass' ? GRASS_LOOK.sat : SAND_LOOK.sat, tint: (GROUND_OVERRIDE === 'grass' ? GRASS_LOOK.tint : SAND_LOOK.tint).slice() };
  const grass = isSahaMap(mapId) && (kind === 'sand' || kind === 'default' || main);
  return grass ? { look: 'grass', sat: GRASS_LOOK.sat, tint: GRASS_LOOK.tint.slice() }
               : { look: 'sand', sat: SAND_LOOK.sat, tint: SAND_LOOK.tint.slice() };
}

// ٩٤١: الـoverlay اللي فوق الأرضية في الساحة — قرار الوالد (ج): يفضل، بقع ترابية باهتة
// أغمق من النجيلة، وشفافية ٠٫٤٠ عشان النجيلة تبان من تحته. البلدة ما بتستخدموش.
export const SAHA_OVERLAY = { opacity: 0.40, base: [0.44, 0.62, 0.30], patch: [0.36, 0.32, 0.20] };

// ٩٤٣: جبال الأفق (wa_mtn) في الساحة — الوالد: تبان جبال بعيدة باهتة، مش كتلة بيج واقفة
// ورا السور. الارتفاع ×٠٫٥٥ والعتامة ٠٫٦. البلدة زي ما هي (×١ عتامة ١).
// ٩٤٤: قرار الوالد — النسخة الأغمق: ×٠٫٦٦ على اللون وعتامة ٠٫٨٠ (الأفق الواضح أهم من الباهت).
/* ٩٤٥: floor01 = ودبان الحلقة بتقف عند ٥٥٪ من ارتفاع القمة → سلسلة متصلة، مش قمم
   منفصلة عايمة. قرار الوالد. */
export const SAHA_MTN = { hMul: 0.55, opacity: 0.8, colMul: 0.66, floor01: 0.55 };
export function mtnLookFor(mapId) {
  return isSahaExact(mapId)
    ? { hMul: SAHA_MTN.hMul, opacity: SAHA_MTN.opacity, colMul: SAHA_MTN.colMul, floor01: SAHA_MTN.floor01 }
    : { hMul: 1, opacity: 1, colMul: 1, floor01: 0 };
}

/* ٩٤٥: كثبان النص — حلقتين منخفضتين عريضتين بين السور والجبال (١١٠م و١٦٥م، ٣–١٤م).
   كانت المشكلة إن السهل المستوي بيوصل للجبال على طول، فالقمم بتبان عايمة. الساحة بس. */
export const MID_DUNES = [
  { r: 110, hMin: 3.0, hMax: 8.0, col: 0xb9a184, seg: 72, seed: 5501 },
  { r: 165, hMin: 6.0, hMax: 14.0, col: 0xc4ab86, seg: 72, seed: 5507 },
];
export function midDunesFor(mapId) { return isSahaExact(mapId) ? MID_DUNES : []; }

/* ٩٤٣: مخاريط وتلال props.js (props.js:645-667) — ٤٤ مخروط + ٢٢ تل بحدود ٤٤م ارتفاع
   و١٦٥م نصف قطر. شكلها الهرمي المسطح هو اللي بيخلّي الكادر يبان لعبة تانية. الوالد:
   تتشال خالص من map_arena_saha، والأفق كله يبقى wa_mtn. البلدة والحوش زي ما هم. */
/* ٩٦٠: نفس قرار الساحة بيتطبّق على صقر. الفريم أثبت إن الـ٦٦ مخروط على saqr
   حافتها الداخلية على ٥٧-٦١م من المركز (جوّه البلدة، حيطها على ٥٠.٨)، والكاميرا
   على ٢٠م فوق النص طلعت جوّه مخروط. */
export const NO_PEAKS_RE = /^map_arena_(saha|saqr)$/;
export function peaksOnMap(mapId, half) {
  if (!(half <= 320)) return false;          // نفس شرط props.js الأصلي
  return !NO_PEAKS_RE.test(String(mapId || ''));
}

// ضباب الصحرا: لون الهوا الترابي بدل الأزرق (0x749bc6 كان بيحوّل كل البعيد موف).
export const SAND_HAZE = 0xc9b08a;
export const SAHA_FOG_MIX = 0.8;
export function fogMixFor(mapId) { return isSahaMap(mapId) ? SAHA_FOG_MIX : 0; }

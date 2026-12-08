// ٨٩٥: حلقة جبال الأفق — هندسة بحتة (من غير DOM) عشان تتست في node.
// الحلقة ٣ صفوف رأسية: قاعدة (−٨٠م) ← كتف عند (١ − MTN_FADE) من الارتفاع ← القمة.
// ألفا الصفوف ١ / ١ / ٠: الحدّ العلوي بيدوب في السما على آخر ١٢٪ من ارتفاع الحلقة
// بدل ما يخلص في خط حاد. الشفافية مجانية لأن مادة الجبال transparent أصلاً.
import * as THREE from 'three';

export const MTN_FADE = 0.22;   // ٩٨٤: ٠٫١٥ ← ٠٫٣٤ — الشريط العلوي بقى أوسع فالحافة تدوب بدل ما تخلص في خط
export const MTN_BASE_Y = -80;

/* ٩٤٥: floor01 (٠..١) بيرفع ودبان الحلقة لفوق: القمة بتفضل hMax والوادي بيقف عند
   floor01×hMax بدل ما ينزل لحد hMin. النتيجة سلسلة متصلة بدل قمم منفصلة بينها فراغ.
   floor01 = ٠ بيرجّع السلوك القديم بالظبط (البلدة). */
export function mtnRing(lay, rnd) {
  const ph = [rnd() * 6.28, rnd() * 6.28, rnd() * 6.28];
  const amp = (lay.hMax - lay.hMin) * 0.5, mid = (lay.hMax + lay.hMin) * 0.5;
  const n = lay.seg, rows = 5;   // ٩٨٤: ٣ ← ٥ صفوف عشان التدرّج يبقى منحنى مش خطوتين
  const verts = new Float32Array((n + 1) * rows * 3);
  const cols = new Float32Array((n + 1) * rows * 4);
  const idx = [];
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    // ٨٤٩: كانت ٣ جيوب جيبية بس → كل قمة مثلث متساوي. ضفنا قمم ثانوية حادة + عشوائية
    const jag = (rnd() - 0.5) * 0.30;
    const sharp = Math.pow(Math.abs(Math.sin(a * 7 + ph[1] * 1.7)), 3) * 0.28;
    let h = mid + amp * (Math.sin(a * 3 + ph[0]) * 0.42 + Math.sin(a * 5 + ph[1]) * 0.24 + Math.sin(a * 11 + ph[2]) * 0.10 + sharp + jag);
    const fl = lay.floor01 || 0;
    if (fl > 0) {
      const t = Math.max(0, Math.min(1, (h - lay.hMin) / Math.max(1e-6, lay.hMax - lay.hMin)));
      h = lay.hMax * (fl + (1 - fl) * t);
    }
    const x = Math.cos(a) * lay.r, z = Math.sin(a) * lay.r;
    const y0 = MTN_BASE_Y, y2 = h;
    /* ٩٨٤: ألفا smoothstep على آخر MTN_FADE من ارتفاع الحلقة (كانت [١،١،٠] — خطوة واحدة
       فالحافة تفضل خط حاد). دلوقتي ٥ صفوف والقمة ألفاها صفر، فالحدّ بيدوب في السما. */
    const _fade = (lay && lay.fade) || MTN_FADE;   // ٩٨٣: الساحة ٠٫٢٢ · البلد ٠٫١٥
    const fadeStart = 1 - _fade;
    for (let r = 0; r < rows; r++) {
      const t = r / (rows - 1);
      const y = y0 + (y2 - y0) * t;
      const ft = Math.max(0, Math.min(1, (t - fadeStart) / Math.max(1e-6, _fade)));
      const al = 1 - ft * ft * (3 - 2 * ft);
      const vi = i * rows + r;
      verts[vi * 3] = x; verts[vi * 3 + 1] = y; verts[vi * 3 + 2] = z;
      cols[vi * 4] = 1; cols[vi * 4 + 1] = 1; cols[vi * 4 + 2] = 1; cols[vi * 4 + 3] = al;
    }
  }
  for (let i = 0; i < n; i++) {
    for (let r = 0; r < rows - 1; r++) {
      const a0 = i * rows + r, a1 = (i + 1) * rows + r;
      const b0 = i * rows + r + 1, b1 = (i + 1) * rows + r + 1;
      idx.push(a0, a1, b1, a0, b1, b0);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(verts, 3));
  g.setAttribute('color', new THREE.BufferAttribute(cols, 4));   // itemSize ٤ = USE_COLOR_ALPHA
  g.setIndex(idx);
  return g;
}

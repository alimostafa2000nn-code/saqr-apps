/* ٩٨١: مستودع «إرنغل» إجرائي — حيطان صاج مضلّع، سقف جمالون معدني، أبواب رول،
   شبابيك علوية، أرفف حديد بصناديق وبراميل، وأرضية خرسانة.
   ملف مستقل (مش جوّه worldart.js) عشان نتجنّب أي تعارض على الملفات.
   المقاسات: ٣٠ × ٢٠ م · ارتفاع الطنف ٦٫٦ م · قمة الجمالون ٨٫٤ م · عمود كل ٦ م. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { register } from '../shared.js';

const S = { built: false, group: null, mapId: null, tries: 0 };

function box(w, h, d, x, y, z, ry) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (ry) g.rotateY(ry);
  g.translate(x, y, z);
  return g;
}
function slab(w, len, x, y, z, slope) {          // بلاطة سقف مائلة حوالين المحور x
  const g = new THREE.BoxGeometry(w, 0.12, len);
  g.rotateX(slope);
  g.translate(x, y, z);
  return g;
}
function merge(list) {
  if (!list.length) return null;
  return mergeGeometries(list, false) || list[0];
}

/* خامات المستودع — نفس صور الصاج اللي في المشروع (assets/env/tex) */
function mats() {
  const L = new THREE.TextureLoader();
  const corr = L.load('assets/env/tex/galv_corrugated_color.jpg');
  corr.wrapS = corr.wrapT = THREE.RepeatWrapping; corr.repeat.set(12, 2.2);
  corr.anisotropy = 8;
  if (THREE.SRGBColorSpace) corr.colorSpace = THREE.SRGBColorSpace;
  const nrm = L.load('assets/env/tex/rusty_corrugated_iron_normal.jpg');
  nrm.wrapS = nrm.wrapT = THREE.RepeatWrapping; nrm.repeat.set(12, 2.2);
  const rgh = L.load('assets/env/tex/rusty_corrugated_iron_rough.jpg');
  rgh.wrapS = rgh.wrapT = THREE.RepeatWrapping; rgh.repeat.set(12, 2.2);
  return {
    /* ٩٨١ب: صورة الصاج الحقيقية صدئة-بنّي، والسور المفروض صاج مجلفن فاتح. فبنستخدم
       النورمال والرَوف بس (بيدّوا التضليع والإضاءة) ولون فلات رمادي فاتح — من غير الألبيدو الصدئ. */
    /* ٩٨١ج: رجّعنا الألبيدو (فيه بقع الصدأ) بس ضربناه في رمادي-أزرق فاتح عشان الصاج يبقى
       مجلفن باهت زي المرجع مش بنّي صدئ. */
    corr: new THREE.MeshStandardMaterial({ map: corr, normalMap: nrm, roughnessMap: rgh, color: 0xeef3f8, roughness: 0.8, metalness: 0.3 }),
    steel: new THREE.MeshStandardMaterial({ color: 0x8f979e, roughness: 0.55, metalness: 0.75 }),
    conc: new THREE.MeshStandardMaterial({ color: 0xcfccc3, roughness: 0.95, metalness: 0.02 }),
    wood: new THREE.MeshStandardMaterial({ color: 0xa9855a, roughness: 0.9, metalness: 0.0 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x2b3238, roughness: 0.35, metalness: 0.55 }),
  };
}

export function buildWarehouse(ctx, opt) {
  const o = opt || {};
  const W = o.w || 24, D = o.d || 14, H = o.h || 5.5, RIDGE = o.ridge || 7.5, BAY = o.bay || 4.5;
  const M = mats();
  const corr = [], steel = [], conc = [], wood = [], dark = [];
  const T = 0.14;

  /* ---- أرضية خرسانة ---- */
  conc.push(box(W + 0.8, 0.12, D + 0.8, 0, 0.06, 0));

  /* ---- الحيطان الصاج: خلفي + جنبين + أمامي بفتحتين ---- */
  corr.push(box(W, H, T, 0, H / 2, -D / 2));
  corr.push(box(T, H, D, -W / 2, H / 2, 0));
  corr.push(box(T, H, D, W / 2, H / 2, 0));
  const doors = [-6, 6], DW = 4.0, DH = 4.0;
  const edges = [-W / 2];
  for (const dx of doors) { edges.push(dx - DW / 2, dx + DW / 2); }
  edges.push(W / 2);
  for (let i = 0; i < edges.length; i += 2) {
    const a = edges[i], b = edges[i + 1];
    if (b - a > 0.05) corr.push(box(b - a, H, T, (a + b) / 2, H / 2, D / 2));
  }
  for (const dx of doors) corr.push(box(DW, H - DH, T, dx, DH + (H - DH) / 2, D / 2));   // فوق الباب

  /* ---- أعمدة حديد كل ٦ م + كمرة أفقية ---- */
  for (let x = -W / 2 + 3; x <= W / 2 - 3 + 0.01; x += BAY) {
    steel.push(box(0.26, H, 0.26, x, H / 2, -D / 2 + 0.22));
    steel.push(box(0.26, H, 0.26, x, H / 2, D / 2 - 0.22));
  }
  steel.push(box(W, 0.24, 0.24, 0, H - 0.1, -D / 2 + 0.22));
  steel.push(box(W, 0.24, 0.24, 0, H - 0.1, D / 2 - 0.22));

  /* ---- سقف جمالون: بلاطتين مايلتين + جمالون كل ٦ م ---- */
  const slope = Math.atan2(RIDGE - H, D / 2);
  const len = Math.hypot(RIDGE - H, D / 2) + 0.5;
  corr.push(slab(W + 1.2, len + 0.7, 0, (H + RIDGE) / 2, -D / 4, -slope));
  corr.push(slab(W + 1.2, len + 0.7, 0, (H + RIDGE) / 2, D / 4, slope));
  corr.push(box(W + 1.2, 0.34, 0.9, 0, RIDGE + 0.1, 0));   // كاب الفة — يقفل الفتحة فوق
  for (let x = -W / 2 + 3; x <= W / 2 - 3 + 0.01; x += BAY) {
    steel.push(box(0.14, 0.14, D, x, H + 0.05, 0));                       // الشريحة السفلية
    steel.push(slab(0.14, len, x, (H + RIDGE) / 2 - 0.12, -D / 4, -slope)); // وتر أعلى شمال
    steel.push(slab(0.14, len, x, (H + RIDGE) / 2 - 0.12, D / 4, slope));   // وتر أعلى جنوب
    steel.push(box(0.1, RIDGE - H, 0.1, x, H + (RIDGE - H) / 2, 0));       // عمودي في النص
    for (const zz of [-D / 4, D / 4]) steel.push(box(0.1, (RIDGE - H) * 0.6, 0.1, x, H + (RIDGE - H) * 0.3, zz));
  }

  /* ---- شبابيك علوية (زجاج غامق) ---- */
  for (let x = -W / 2 + 4; x <= W / 2 - 4 + 0.01; x += 4) {
    dark.push(box(1.7, 0.85, 0.06, x, H - 0.85, -D / 2 + T / 2 + 0.02));
    dark.push(box(1.7, 0.85, 0.06, x, H - 0.85, D / 2 - T / 2 - 0.02));
  }
  for (const sx of [-1, 1]) for (let z = -D / 2 + 4; z <= D / 2 - 4 + 0.01; z += 4) {
    dark.push(box(0.06, 0.85, 1.7, sx * (W / 2 - T / 2 - 0.02), H - 0.85, z));
  }

  /* ---- أبواب رول: إطار + ستارة مرفوعة جزئيًا ---- */
  for (const dx of doors) {
    steel.push(box(0.22, DH + 0.3, 0.3, dx - DW / 2 - 0.1, (DH + 0.3) / 2, D / 2));
    steel.push(box(0.22, DH + 0.3, 0.3, dx + DW / 2 + 0.1, (DH + 0.3) / 2, D / 2));
    steel.push(box(DW + 0.5, 0.3, 0.34, dx, DH + 0.15, D / 2));
    corr.push(box(DW - 0.1, 1.5, 0.1, dx, DH - 0.75, D / 2 - 0.18));       // الستارة المرفوعة
  }

  /* ---- أرفف حديد في صفوف + صناديق وبراميل ---- */
  const rows = [-4.6, -1.5, 1.5, 4.6];
  for (const rz of rows) {
    const x0 = -W / 2 + 4, x1 = W / 2 - 6;
    for (let x = x0; x <= x1; x += 3) {
      for (const sz of [-0.55, 0.55]) steel.push(box(0.1, 3.2, 0.1, x, 1.6, rz + sz));
      steel.push(box(0.12, 0.1, 1.3, x, 1.5, rz));
      steel.push(box(0.12, 0.1, 1.3, x, 2.7, rz));
    }
    /* ٩٨١و: مقاسات حقيقية (صندوق ٠٫٨×٠٫٦×٠٫٦ · برميل ٠٫٦×٠٫٩ · طبلية ١٫٢×٠٫١٤×١٫٠)
       وكل حاجة قاعها على سطح الكمرة بالظبط (منسوب ٠٫٣ / ١٫٥ / ٢٫٧). ~٦٥٪ مليان. */
    const lv = [0.3, 1.5, 2.7];
    for (let x = x0; x <= x1 - 1.6; x += 1.9) {
      const h = (k) => { const v = Math.sin(x * 12.9898 + rz * 78.233 + k * 37.719) * 43758.5453; return v - Math.floor(v); };
      for (let li = 0; li < 3; li++) {
        const sy = lv[li];
        if (h(li * 3 + 1) > 0.65) continue;                       // ٣٥٪ من الأماكن فاضية
        const cx = x + 0.9, pick = h(li * 3 + 2);
        if (pick < 0.5) wood.push(box(0.8, 0.6, 0.6, cx, sy + 0.3, rz));                 // صندوق
        else if (pick < 0.8) { const b = new THREE.CylinderGeometry(0.3, 0.3, 0.9, 12).translate(cx, sy + 0.45, rz); wood.push(b); }
        else { wood.push(box(1.2, 0.14, 1.0, cx, sy + 0.07, rz));                          // طبلية
               if (h(li * 3 + 5) > 0.45) wood.push(box(0.8, 0.6, 0.6, cx, sy + 0.14 + 0.3, rz)); }
      }
    }
  }

  const g = new THREE.Group();
  g.name = 'warehouse_proc';
  const add = (parts, mat, nm) => {
    const geo = merge(parts);
    if (!geo) return;
    const m = new THREE.Mesh(geo, mat);
    m.name = 'wh_' + nm; m.castShadow = true; m.receiveShadow = true;
    g.add(m);
  };
  add(conc, M.conc, 'floor');
  add(corr, M.corr, 'shell');
  add(steel, M.steel, 'steel');
  add(wood, M.wood, 'wood');
  add(dark, M.dark, 'glass');

  g.position.set(o.x || 0, o.y || 0, o.z || 0);
  g.rotation.y = (o.ry || 0) * Math.PI / 180;

  for (const lx of [-W / 4, W / 4]) {
    const pl = new THREE.PointLight(0xfff2dd, 0.55, 30, 1.6);
    pl.position.set(lx, H - 0.7, 0); g.add(pl);
  }

  const sc = ctx && ctx.scene;
  if (sc) { if (S.group) sc.remove(S.group); sc.add(g); S.group = g; S.built = true; }
  if (ctx && ctx.boxes) {
    ctx.boxes.push({ x: (o.x || 0), z: (o.z || 0), w: W, d: D, h: RIDGE, r: 0, k: 'building' });
  }
  return g;
}

register('warehouse', {
  init(ctx) {
    S.ctx = ctx;
    /* بنستنى الماب يتحمّل — اللودر بيحط __MAPLOADED بعد البناء */
    const tick = () => {
      S.tries++;
      let id = null;
      try { id = (window.__MAPLOADED && window.__MAPLOADED.id) || null; } catch (e) {}
      if (id && id !== S.mapId) {
        S.mapId = id;
        if (/saha/.test(id) && ctx && ctx.scene) {
          try { buildWarehouse(ctx, { x: -20, z: -8, ry: 0 }); } catch (e) { try { console.warn('[warehouse]', e && e.message); } catch (x) {} }
        }
      }
      if (S.tries < 60) setTimeout(tick, 500);
    };
    if (typeof setTimeout === 'function') setTimeout(tick, 800);
    if (typeof window !== 'undefined') window.__WH = { build: (o) => buildWarehouse(S.ctx || {}, o || {}) };
  },
  update() {},
});

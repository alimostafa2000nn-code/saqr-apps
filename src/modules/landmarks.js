// src/modules/landmarks.js — ست علامات أرضية (assets-landmarks @ de98eac) بتتحط على خطوط
// المشي والتنقل في الخريطة، مش موزّعة بالتساوي.
//
// • الأصول: www/assets/lm/ (٦ GLB + landmarks_manifest.json) — متر، +Y فوق، -Z قدام،
//   الأصل في مركز القاعدة و y=0 على الأرض، فالموديل بيتحط زي ما هو من غير تصغير.
// • المقاسات بتتاخد من الـmanifest (footprint_m) اللي اتحسب من الـbbox الحقيقي، مش أرقام تصميم.
// • كل علامة بتضيف صندوق تصادم في ctx.boxes بنفس شكل باقي اللعبة {x,z,w,d,r,h,k}،
//   فالبوتات والرصاص واللاعب بيشوفوها من غير أي تعديل في main.js.
// • مفيش أي تعديل على أي ملف تاني: register('landmarks',{init,update}) وخلاص.
//
// اللي بيستخدمها من بره: window.__LM.stats() / list() / rebuild()
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { register, on, EV } from '../shared.js';

const DIR = 'assets/lm/';

// المواضع نسبة من نصف اتساع الخريطة (0 = المركز، ١ = الحرف).
// مختارة عشان كل علامة تبان من نقطة تانية وتعمل خط تنقل: المأذنة من الغرب، البرج من الشرق،
// الصاري في الضهر، والمحطة عند تقاطع، والبيت المهدود والبوابة على مدخلين مختلفين.
const PLAN = [
  { file: 'lm_minaret.glb',      fx: -0.52, fz: -0.38, rot: 0.35 },
  { file: 'lm_water_tower.glb',  fx:  0.46, fz: -0.52, rot: -0.6 },
  { file: 'lm_comm_mast.glb',    fx:  0.10, fz:  0.60, rot: 0.0 },
  { file: 'lm_fuel_station.glb', fx:  0.58, fz:  0.18, rot: 1.55 },
  { file: 'lm_ruin_house.glb',   fx: -0.34, fz:  0.44, rot: 2.2 },
  { file: 'lm_checkpoint.glb',   fx: -0.62, fz:  0.05, rot: 1.05 },
];

const S = { ctx: null, group: null, items: [], built: false, mapId: '', boxes: [], loading: null, placed: [] };

function loadGLB(loader, file) {
  return new Promise((res, rej) => loader.load(DIR + file, g => res(g), undefined, rej));
}

// تقريب بسيط للتلاقي: دايرة حوالين العلامة ضد مستطيلات المباني الموجودة
function clash(x, z, rad, boxes) {
  for (const b of boxes) {
    if (!b || b.k === 'ground') continue;
    const hw = (b.w || 0) / 2 + rad, hd = (b.d || 0) / 2 + rad;
    if (Math.abs(x - b.x) < hw && Math.abs(z - b.z) < hd) return true;
  }
  return false;
}

function extentOf(boxes) {
  let m = 40;
  for (const b of boxes) { const d = Math.max(Math.abs(b.x || 0) + (b.w || 0) / 2, Math.abs(b.z || 0) + (b.d || 0) / 2); if (d > m) m = d; }
  return m;
}

async function build() {
  const ctx = S.ctx;
  if (!ctx || !ctx.scene) return null;
  if (S.group && S.group.parent) S.group.parent.remove(S.group);
  S.group = new THREE.Group(); S.group.name = 'landmarks';
  S.items = []; S.placed = [];

  let manifest = null;
  try { manifest = await fetch(DIR + 'landmarks_manifest.json').then(r => r.json()); } catch (e) { manifest = null; }
  const meta = {};
  if (manifest && Array.isArray(manifest.items)) for (const it of manifest.items) meta[it.file] = it;

  const loader = new GLTFLoader();
  const R = extentOf(ctx.boxes || []);

  for (const p of PLAN) {
    const info = meta[p.file] || {};
    let g = null;
    try { g = (await loadGLB(loader, p.file)).scene; } catch (e) { console.warn('[landmarks] load', p.file, e); continue; }
    const fp = (info.footprint_m && info.footprint_m.length === 2) ? info.footprint_m : [4, 4];
    const rad = Math.max(fp[0], fp[1]) / 2;

    // موضع مبدئي، ولو فيه تعارض مع مبنى موجود بنبعّد لبره على نفس الخط
    let x = p.fx * R, z = p.fz * R, ok = false;
    for (let k = 0; k < 8 && !ok; k++) {
      const s = 1 - k * 0.06;
      const cx = p.fx * R * s, cz = p.fz * R * s;
      if (!clash(cx, cz, rad + 1.5, ctx.boxes || [])) { x = cx; z = cz; ok = true; }
    }
    if (!ok) { x = p.fx * R * 0.55; z = p.fz * R * 0.55; }

    g.position.set(x, 0, z);
    g.rotation.y = p.rot;
    g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; o.frustumCulled = true; } });
    S.group.add(g);

    const h = info.height_m || 8;
    const box = { x, z, w: fp[0], d: fp[1], r: p.rot, h, k: 'landmark' };
    if (ctx.boxes) ctx.boxes.push(box);
    S.placed.push({ file: p.file, name: info.name_ar || p.file, x: +x.toFixed(1), z: +z.toFixed(1), h, fp });
    S.items.push(g);
  }

  if (ctx.scene) ctx.scene.add(S.group);
  S.built = true;
  return S.placed;
}

register('landmarks', {
  init(ctx) {
    S.ctx = ctx;
    try { S.mapId = (ctx && ctx.json && (ctx.json.id || ctx.json.name)) || ''; } catch (e) {}
    // البناء بعد ما الخريطة تحمّل: قبل كده ctx.boxes فاضية والاتساع غلط
    const later = () => { try { build(); } catch (e) { console.warn('[landmarks]', e); } };
    try { on('menu_match_started', () => setTimeout(later, 250)); } catch (e) {}
    try { on(EV.MATCH_START, () => setTimeout(later, 250)); } catch (e) {}
    S.loading = new Promise(res => setTimeout(() => { build().then(res, () => res(null)); }, 1200));
    try {
      window.__LM = {
        stats: () => ({ built: S.built, count: S.placed.length, radius: S.ctx ? extentOf(S.ctx.boxes || []) : 0 }),
        list: () => S.placed.slice(),
        rebuild: () => build(),
      };
    } catch (e) {}
    return S.loading;
  },
  /* ثابت بعد البناء — مفيش تحديث كل فريم، بس لازم يبقى موجود
     (shared.js بينادي m.update على كل موديول مسجّل) */
  update() { },
});

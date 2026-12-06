// perf.js — تقليل الـdraw calls وLOD بالمسافة للمشاهد البعيدة.
// وحدة مستقلة: register('perf',{init,update}) — مش بتلمس أي ملف تاني.
// اللي بتقراه من ctx: scene, camera, worldMeshes
// اللي بتعمله: تجميع الميشات المتكررة (نفس الجيومتري + نفس الماتيريال) في InstancedMesh واحد،
//   وإخفاء الأصل منها بدل حذفه (التصادم وprops.js بيفضلوا شايفينه).
import * as THREE from 'three';
import { register } from '../shared.js';

const S = {
  ctx: null, root: null, built: false, info: null,
  lod: [], lodAt: 0, lodPos: new THREE.Vector3(1e9, 1e9, 1e9), groups: 0,
};

const LOD_R = 85;            // مدى ظهور الديكور الصغير (متر)
const LOD_R2 = LOD_R * LOD_R;
const LOD_STEP = 8;          // نعيد الحساب لما الكاميرا تتحرك 8 متر

// بصمة الجيومتري: كل نسخة من نفس الأصول بتتحمّل بجيومتري جديد، فالمقارنة بالبصمة مش بالـuuid
function sig(g) {
  const pos = g.attributes.position;
  g.computeBoundingBox();
  const bb = g.boundingBox;
  const d = bb ? [bb.max.x - bb.min.x, bb.max.y - bb.min.y, bb.max.z - bb.min.z].map(v => v.toFixed(2)).join(',') : '';
  const idx = g.index ? g.index.count : 0;
  return pos.count + '|' + idx + '|' + d;
}

function sameLook(a, b) {
  if (!a || !b) return false;
  if (a === b) return true;
  if (a.type !== b.type) return false;
  const ma = a.map ? a.map.uuid : '', mb = b.map ? b.map.uuid : '';
  if (ma !== mb) return false;
  if (a.color && b.color && a.color.getHex() !== b.color.getHex()) return false;
  if ((a.roughness ?? 1) !== (b.roughness ?? 1)) return false;
  if ((a.metalness ?? 0) !== (b.metalness ?? 0)) return false;
  if (!!a.transparent !== !!b.transparent) return false;
  if ((a.opacity ?? 1) !== (b.opacity ?? 1)) return false;
  if ((a.alphaTest || 0) !== (b.alphaTest || 0)) return false;
  if (a.side !== b.side) return false;
  if (a.vertexColors !== b.vertexColors) return false;
  return true;
}

function ready(ctx) {
  return !!(ctx && ctx.scene && ctx.worldMeshes && ctx.worldMeshes.length > 3);
}

function build(ctx) {
  const root = new THREE.Group();
  root.name = 'perf_root';
  ctx.scene.add(root);
  S.root = root;

  const buckets = new Map();
  for (const m of ctx.worldMeshes) {
    if (!m || !m.isMesh || m.isInstancedMesh || m.isSkinnedMesh) continue;
    if (!m.visible) continue;
    if (Array.isArray(m.material) || !m.material) continue;
    const g = m.geometry;
    if (!g || !g.attributes || !g.attributes.position) continue;
    const key = sig(g);
    let a = buckets.get(key);
    if (!a) buckets.set(key, a = []);
    a.push(m);
  }

  let inst = 0, hidden = 0, tris = 0, unified = 0;
  for (const all of buckets.values()) {
    if (all.length < 2) continue;
    const g0 = all[0];
    const mat0 = g0.material;
    const list = all.filter(m => sameLook(m.material, mat0));
    if (list.length < 2) continue;
    if (list.length !== all.length) unified += all.length - list.length;
    const geo = g0.geometry;
    geo.computeBoundingBox();
    const bb = geo.boundingBox;
    const size = bb ? Math.max(bb.max.x - bb.min.x, bb.max.y - bb.min.y, bb.max.z - bb.min.z) : 99;

    const im = new THREE.InstancedMesh(geo, mat0, list.length);
    im.name = 'perf_inst';
    im.castShadow = g0.castShadow;
    im.receiveShadow = g0.receiveShadow;
    im.frustumCulled = true;

    const mats = [];
    list.forEach((m, i) => {
      m.updateWorldMatrix(true, false);
      im.setMatrixAt(i, m.matrixWorld);
      mats.push(m.matrixWorld.clone());
      m.visible = false;
    });
    im.instanceMatrix.needsUpdate = true;
    root.add(im);
    inst++; hidden += list.length;
    const idx = geo.index ? geo.index.count / 3 : (geo.attributes.position.count / 3);
    tris += Math.round(idx) * list.length;

    // LOD: الديكور الصغير بس (أقل من 2.5 متر) بيتشال بعد 85 متر
    if (size < 2.5) {
      S.lod.push({ im, mats, pts: mats.map(mx => new THREE.Vector3().setFromMatrixPosition(mx)) });
    }
  }

  S.groups = inst;
  S.info = {
    instanced: inst,
    leftover: unified,
    meshesHidden: hidden,
    lodGroups: S.lod.length,
    lodRadius: LOD_R,
    tris,
  };
}

function applyLod(cam) {
  const p = cam.position;
  const tmp = new THREE.Matrix4();
  for (const g of S.lod) {
    let n = 0;
    for (let i = 0; i < g.pts.length; i++) {
      if (g.pts[i].distanceToSquared(p) < LOD_R2) {
        tmp.copy(g.mats[i]);
        g.im.setMatrixAt(n++, tmp);
      }
    }
    if (n !== g.im.count) {
      g.im.count = n;
      g.im.instanceMatrix.needsUpdate = true;
    }
  }
}

register('perf', {
  init(ctx) {
    S.ctx = ctx;
    S.built = false;
    S.lod.length = 0;
    S.lodPos.set(1e9, 1e9, 1e9);
    try {
      if (!ready(ctx)) return;
      build(ctx);
      S.built = true;
      if (ctx.camera) applyLod(ctx.camera);
    } catch (e) {
      console.warn('[perf] build failed', e);
    }
  },
  update(dt, now) {
    const ctx = S.ctx;
    if (!ctx) return;
    if (!S.built) {
      if (!ready(ctx)) return;
      try { build(ctx); S.built = true; } catch (e) { console.warn('[perf] build failed', e); return; }
    }
    if (!S.lod.length || !ctx.camera) return;
    if (now - S.lodAt < 300) return;
    if (ctx.camera.position.distanceToSquared(S.lodPos) < LOD_STEP * LOD_STEP) return;
    S.lodAt = now;
    S.lodPos.copy(ctx.camera.position);
    applyLod(ctx.camera);
  },
});

window.__PERF = {
  info: () => S.info,
  perf: () => { const r = S.ctx && S.ctx.renderer; return r ? { calls: r.info.render.calls, tris: r.info.render.triangles } : null; },
};

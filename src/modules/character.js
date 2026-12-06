// src/modules/character.js — شخصية اللاعب/البوتات (assets-character)
// ---------------------------------------------------------------------------
// ملف واحد char_saqr_base.glb + ٢٠ تنويعة ألوان في variants.json.
// الألوان بتتحط على material.color فوق التكستشرات الأصلية (baseColorFactor).
//   preload()            -> يحمّل الملف والتنويعات مرة واحدة
//   variants()           -> قائمة التنويعات
//   make(i, opts)        -> THREE.Group لتنويعة رقم i (مقاسها ١.٧٥م)
//   applyVariant(obj, v) -> يلوّن موديل موجود
//   randomIndex()        -> رقم تنويعة عشوائي
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { clone as skeletonClone } from 'three/examples/jsm/utils/SkeletonUtils.js';

const DIR = 'assets/chars/';
const TINT_KEYS = ['shemagh', 'jacket', 'pants', 'litham'];

let base = null;          // THREE.Group الأصلي
let variantsList = [];
let loading = null;
let baseHeight = 1.75;

function measure(obj) {
  const b = new THREE.Box3().setFromObject(obj);
  const h = b.max.y - b.min.y;
  return h > 0.1 ? h : 1.75;
}

export function preload() {
  if (loading) return loading;
  const gl = new GLTFLoader();
  loading = Promise.all([
    new Promise((res, rej) => gl.load(DIR + 'char_saqr_base.glb', g => res(g.scene), undefined, rej)),
    fetch(DIR + 'variants.json').then(r => r.json()).catch(() => ({ variants: [] })),
  ]).then(([scene, json]) => {
    base = scene;
    baseHeight = measure(base);
    base.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; o.frustumCulled = false; } });
    variantsList = (json && json.variants) || [];
    return { ok: true, height: baseHeight, variants: variantsList.length };
  }).catch(e => {
    console.warn('[character] preload failed', e);
    return { ok: false, error: String(e && e.message || e) };
  });
  return loading;
}

export function variants() { return variantsList; }
export function ready() { return !!base; }
export function randomIndex() { return variantsList.length ? Math.floor(Math.random() * variantsList.length) : 0; }

export function applyVariant(root, v) {
  if (!root || !v) return root;
  root.traverse(o => {
    if (!o.isMesh || !o.material) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    const out = mats.map(m => {
      const key = (m.name || '').toLowerCase();
      const hit = TINT_KEYS.find(k => key.indexOf(k) >= 0);
      if (!hit || !v[hit]) return m;
      const c = m.clone();
      c.color = new THREE.Color(v[hit]);
      c.needsUpdate = true;
      return c;
    });
    o.material = Array.isArray(o.material) ? out : out[0];
  });
  return root;
}

export function make(index, opts) {
  const o = opts || {};
  if (!base) return null;
  const root = skeletonClone(base);
  const s = (o.height || 1.75) / baseHeight;
  root.scale.setScalar(s);
  const v = variantsList.length ? variantsList[((index | 0) % variantsList.length + variantsList.length) % variantsList.length] : null;
  applyVariant(root, v);
  if (o.yaw !== undefined) root.rotation.y = o.yaw;
  root.userData.variant = v ? v.id : null;
  return root;
}

export const TINT = TINT_KEYS.slice();

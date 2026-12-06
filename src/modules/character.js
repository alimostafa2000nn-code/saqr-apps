// src/modules/character.js — شخصية اللاعب/البوتات (assets-character + assets-anims)
// ---------------------------------------------------------------------------
// ملف واحد char_saqr_base.glb (النسخة اللي فيها ١٨ كليب أنيميشن) + ٢٠ تنويعة ألوان.
// الألوان بتتحط على material.color فوق التكستشرات الأصلية (baseColorFactor).
//   preload()            -> يحمّل الملف والتنويعات مرة واحدة
//   variants()           -> قائمة التنويعات
//   make(i, opts)        -> THREE.Group لتنويعة رقم i (مقاسها ١.٧٥م) + ميكسر
//   update(dt)           -> يحرّك الميكسرات ويبدّل idle/walk/run حسب حركة المجموعة
//   play(obj, name)      -> يشغّل كليب بالاسم (idle/walk/run/aim/fire/death/...)
//   applyVariant(obj, v) -> يلوّن موديل موجود
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { clone as skeletonClone } from 'three/examples/jsm/utils/SkeletonUtils.js';

const DIR = 'assets/chars/';
const TINT_KEYS = ['shemagh', 'jacket', 'pants', 'litham'];

let base = null;          // THREE.Group الأصلي
let clips = [];           // كليبات الأنيميشن
let variantsList = [];
let loading = null;
let baseHeight = 1.75;
const rigs = [];          // { root, mixer, actions, cur, last }

function measure(obj) {
  const b = new THREE.Box3().setFromObject(obj);
  const h = b.max.y - b.min.y;
  return h > 0.1 ? h : 1.75;
}

export function preload() {
  if (loading) return loading;
  const gl = new GLTFLoader();
  loading = Promise.all([
    new Promise((res, rej) => gl.load(DIR + 'char_saqr_base.glb', g => res(g), undefined, rej)),
    fetch(DIR + 'variants.json').then(r => r.json()).catch(() => ({ variants: [] })),
  ]).then(([gltf, json]) => {
    base = gltf.scene || gltf.scenes[0];
    clips = gltf.animations || [];
    baseHeight = measure(base);
    // البوت نفسه (الكابسولة) هي اللي بترمي الظل، فالجلد ما يرميش ظل تاني (توفير draw calls)
    base.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = true; o.frustumCulled = false; } });
    variantsList = (json && json.variants) || [];
    return { ok: true, height: baseHeight, variants: variantsList.length, clips: clips.length };
  }).catch(e => {
    console.warn('[character] preload failed', e);
    return { ok: false, error: String(e && e.message || e) };
  });
  return loading;
}

export function variants() { return variantsList; }
export function ready() { return !!base; }
export function clipNames() { return clips.map(c => c.name); }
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

function findRig(root) {
  for (let i = 0; i < rigs.length; i++) if (rigs[i].root === root) return rigs[i];
  return null;
}

export function play(obj, name, fade) {
  const rig = findRig(obj);
  if (!rig) return null;
  return playRig(rig, name, fade);
}

function playRig(rig, name, fade) {
  const next = rig.actions[name];
  if (!next || rig.cur === name) return null;
  const prev = rig.actions[rig.cur];
  next.reset();
  next.setEffectiveTimeScale(1);
  next.setEffectiveWeight(1);
  next.play();
  if (prev && prev !== next) {
    const f = fade === undefined ? 0.18 : fade;
    if (f > 0) { try { prev.crossFadeTo(next, f, false); } catch (e) { prev.stop(); } }
    else prev.stop();
  }
  rig.cur = name;
  return name;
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

  // ميكسر الأنيميشن: idle افتراضياً، والحركة بتتحدد من حركة المجموعة
  const rig = { root, mixer: null, actions: {}, cur: null, last: new THREE.Vector3().copy(root.position) };
  if (clips.length) {
    rig.mixer = new THREE.AnimationMixer(root);
    for (const c of clips) rig.actions[c.name] = rig.mixer.clipAction(c);
    rigs.push(rig);
    if (rig.actions.idle) playRig(rig, 'idle', 0);
    else if (rig.actions.walk) playRig(rig, 'walk', 0);
  }
  root.userData.rig = rig;
  root.userData.play = (name, fade) => playRig(rig, name, fade);
  return root;
}

// تحريك كل الشخصيات: walk/run لو المجموعة بتتحرك، idle لو واقفة
export function update(dt) {
  if (!rigs.length || !(dt > 0)) return;
  for (let i = 0; i < rigs.length; i++) {
    const rig = rigs[i];
    if (!rig.mixer) continue;
    const p = rig.root.position;
    const d = p.distanceTo(rig.last);
    rig.last.copy(p);
    const spd = d / dt;
    const want = spd > 3.4 ? 'run' : spd > 0.3 ? 'walk' : 'idle';
    if (rig.actions[want] && rig.cur !== want) playRig(rig, want, 0.16);
    else if (!rig.actions[want] && rig.cur === null) playRig(rig, 'idle', 0);
    rig.mixer.update(dt);
  }
}

// إزالة شخصية من قائمة التحريك (لما البوت يختفي/يتبدّل)
export function forget(obj) {
  for (let i = rigs.length - 1; i >= 0; i--) if (rigs[i].root === obj) rigs.splice(i, 1);
}

export const TINT = TINT_KEYS.slice();

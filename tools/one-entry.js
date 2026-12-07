import * as THREE from 'three';
import * as chars from '../src/modules/character.js';

const R = { ok: false, shots: [], info: {} };
const q = new URLSearchParams(location.search);
const SKIN = q.get('skin') || '';
const IDX = (q.get('idx') || '1').split(',').map(Number);
const HIDE = q.get('hide') || '';
const W = +(q.get('w') || 900), H = +(q.get('h') || 1000);

const rnd = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
rnd.setPixelRatio(1); rnd.setSize(W, H);
rnd.outputColorSpace = THREE.SRGBColorSpace;
rnd.shadowMap.enabled = true;
document.body.style.margin = '0';
document.body.appendChild(rnd.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9ea19c);
const cam = new THREE.PerspectiveCamera(20, W / H, 0.05, 100);
scene.add(new THREE.HemisphereLight(0xdfe6ef, 0x6b6555, 0.9));
const key = new THREE.DirectionalLight(0xfff2dd, 2.0); key.position.set(2.5, 5, 5); key.castShadow = true; scene.add(key);
const fill = new THREE.DirectionalLight(0xc8d6ff, 0.6); fill.position.set(-5, 3, -4); scene.add(fill);
const ground = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshLambertMaterial({ color: 0x8d9088 }));
ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

chars.preload().then(() => {
  const list = chars.variants();
  const models = IDX.map(i => {
    const g = chars.make(i, { height: 1.75, skin: SKIN });
    scene.add(g);
    if (HIDE === 'body') g.traverse(o => { if (o.isMesh && o.material && /mil_/.test((o.material.name || '')) ) o.visible = false; });
    if (HIDE === 'gear') g.traverse(o => { if (o.isMesh && o.userData && o.userData.gear) o.visible = false; });
    return g;
  });
  const n = models.length;
  const gap = 0.9;
  models.forEach((g, k) => g.position.set((k - (n - 1) / 2) * gap, 0, 0));
  const shoot = (pos, tgt, fov) => {
    cam.fov = fov; cam.updateProjectionMatrix();
    cam.position.set(pos[0], pos[1], pos[2]);
    cam.lookAt(new THREE.Vector3(tgt[0], tgt[1], tgt[2]));
    rnd.render(scene, cam);
    R.shots.push(rnd.domElement.toDataURL('image/png'));
  };
  const d = n * gap * 1.1 / (2 * Math.tan((20 * Math.PI) / 360) * (W / H)) + 1.6;
  shoot([0, 1.0, d], [0, 0.92, 0], 20);
  shoot([0, 1.62, 1.55], [0, 1.60, 0], 20);
  shoot([d * 0.55, 1.35, d * 0.75], [0, 1.05, 0], 20);
  shoot([0, 1.3, -d * 0.95], [0, 1.1, 0], 20);
  R.info.models = models.map(g => ({ v: g.userData.variant, skin: g.userData.skin, h: g.userData.bodyH }));
  const mats = [];
  models[0].traverse(o => {
    if (!o.isMesh || !o.material) return;
    const mm = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of mm) mats.push({ n: m.name || (o.userData.gear ? 'GEAR' : '?'), c: m.color ? m.color.getHexString() : null, map: !!m.map, vc: !!m.vertexColors, vis: o.visible });
  });
  R.info.mats = mats;
  R.ok = true;
  window.__PROBE = R;
}).catch(e => { R.err = String(e && e.stack || e); window.__PROBE = R; });

import * as THREE from 'three';
import * as chars from '../src/modules/character.js';
const R = { ok: false, shots: [] };
const rnd = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
rnd.setPixelRatio(1); rnd.setSize(800, 800);
rnd.outputColorSpace = THREE.SRGBColorSpace;
document.body.style.margin = '0'; document.body.appendChild(rnd.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x14171c);
const cam = new THREE.PerspectiveCamera(16, 1, 0.02, 40);
scene.add(new THREE.HemisphereLight(0xdfe6ef, 0x5a5a52, 0.9));
const key = new THREE.DirectionalLight(0xfff2dd, 3.0); key.position.set(1.2, 3.0, 2.4); scene.add(key);
const fill = new THREE.DirectionalLight(0xc8d6ff, 1.0); fill.position.set(-2.0, 1.6, 1.2); scene.add(fill);
chars.preload().then(() => {
  const g = chars.make(4, { height: 1.75, skin: 'desert' });
  scene.add(g);
  cam.position.set(0.06, 1.60, 0.95);
  cam.lookAt(new THREE.Vector3(0, 1.57, 0));
  const shot = () => { rnd.render(scene, cam); return rnd.domElement.toDataURL('image/png'); };
  const shots = [shot()];
  let head = null, names = [];
  g.traverse(o => { if (o.isMesh && o.material) { const n = (o.material.name || '').toLowerCase(); names.push(n); if (n === 'mil_head') head = o; } });
  // ٢) من غير تلوين: نشوف التكستشر عريان
  if (head) { const m = head.material.clone(); m.color = new THREE.Color(0xffffff); head.material = m; }
  shots.push(shot());
  // ٣) نخفي الراس خالص: نشوف لو البقع من الجيومتري
  if (head) head.visible = false;
  shots.push(shot());
  R.shots = shots; R.mats = names; R.ok = true; window.__PROBE = R;
}).catch(e => { R.err = String(e && e.stack || e); window.__PROBE = R; });

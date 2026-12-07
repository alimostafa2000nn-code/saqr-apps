import * as THREE from 'three';
import * as chars from '../src/modules/character.js';

const q = new URLSearchParams(location.search);
const S = +(q.get('s') || 320);
const rnd = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, alpha: false });
rnd.setPixelRatio(1);
rnd.setSize(S, S);
rnd.outputColorSpace = THREE.SRGBColorSpace;
rnd.toneMapping = THREE.ACESFilmicToneMapping;
rnd.toneMappingExposure = 1.15;
document.body.style.margin = '0';
document.body.style.background = '#14171c';
document.body.appendChild(rnd.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x14171c);

const cam = new THREE.PerspectiveCamera(30, 1, 0.05, 40);
cam.position.set(0.42, 1.60, 0.72);
cam.lookAt(new THREE.Vector3(0, 1.55, 0));

// نفس إضاءة القايمة: مفتاح دافي + fill بارد + rim بلون الفريق
scene.add(new THREE.HemisphereLight(0xdfe6ef, 0x4a4a44, 0.55));
const key = new THREE.DirectionalLight(0xfff2dd, 2.1);
key.position.set(2.2, 4.0, 3.0);
scene.add(key);
const fill = new THREE.DirectionalLight(0xc8d6ff, 0.55);
fill.position.set(-3.0, 1.6, 1.4);
scene.add(fill);
const rim = new THREE.DirectionalLight(0x1F6FE0, 2.4);
rim.position.set(-1.2, 2.4, -2.2);
scene.add(rim);
const rim2 = new THREE.DirectionalLight(0x1F6FE0, 1.1);
rim2.position.set(2.0, 1.2, -1.8);
scene.add(rim2);

let cur = null;
const C = { ready: false, ok: false };
chars.preload().then(() => {
  C.ready = true;
  C.render = (i, skin) => {
    const v = chars.variants()[i];
    if (cur) { scene.remove(cur); cur = null; }
    const g = chars.make(i, { height: 1.75, skin: skin });
    if (!g) return 'ERR make';
    scene.add(g);
    cur = g;
    const hex = new THREE.Color((v && v.team_color) || '#1F6FE0');
    rim.color = hex; rim2.color = hex;
    // كادر الراس والكتفين حسب طول الشخصية
    const hh = (g.userData.bodyH || 1.75) / 1.75;
    cam.position.set(0.28 * hh, 1.575 * hh, 1.18 * hh);
    cam.lookAt(new THREE.Vector3(0, 1.53 * hh, 0));
    rnd.render(scene, cam);
    return 'ok';
  };
  C.ok = true;
  window.__CARDS = C;
}).catch(e => { C.err = String(e && e.stack || e); window.__CARDS = C; });

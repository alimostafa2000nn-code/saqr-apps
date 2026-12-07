import * as THREE from 'three';
import * as chars from '../src/modules/character.js';
const C = { ready: false };
const rnd = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
rnd.setPixelRatio(2); rnd.setSize(520, 520);
rnd.outputColorSpace = THREE.SRGBColorSpace;
rnd.toneMapping = THREE.ACESFilmicToneMapping; rnd.toneMappingExposure = 1.25;
document.body.style.margin = '0'; document.body.style.background = '#14171c';
document.body.appendChild(rnd.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x14171c);
const cam = new THREE.PerspectiveCamera(17, 1, 0.02, 40);
scene.add(new THREE.HemisphereLight(0xdfe6ef, 0x5a5a52, 0.85));
const key = new THREE.DirectionalLight(0xfff2dd, 2.9); key.position.set(1.4, 3.0, 2.6); scene.add(key);
const fill = new THREE.DirectionalLight(0xc8d6ff, 1.0); fill.position.set(-2.2, 1.6, 1.4); scene.add(fill);
const rim = new THREE.DirectionalLight(0xffffff, 0.5); rim.position.set(-0.6, 2.2, -2.0); scene.add(rim);
let cur = null;
chars.preload().then(() => {
  C.ready = true;
  C.render = (i, skin) => {
    if (cur) { scene.remove(cur); cur = null; }
    const g = chars.make(i, { height: 1.75, skin: skin });
    if (!g) return { err: 'make' };
    scene.add(g); cur = g;
    const vis = [];
    g.traverse(o => { if (o.isMesh && o.material && o.visible) { const n = (o.material.name || '?'); if (vis.indexOf(n) < 0) vis.push(n); } });
    cam.position.set(0.07, 1.598, 0.96);
    cam.lookAt(new THREE.Vector3(0, 1.575, 0));
    rnd.render(scene, cam);
    return { vis: vis };
  };
  window.__HEADS = C;
}).catch(e => { C.err = String(e && e.stack || e); window.__HEADS = C; });

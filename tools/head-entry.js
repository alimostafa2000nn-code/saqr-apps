import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
const R = { ok: false, shots: [] };
const W = 460, H = 520;
const rnd = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
rnd.setSize(W, H); rnd.outputColorSpace = THREE.SRGBColorSpace;
document.body.style.margin = '0'; document.body.appendChild(rnd.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x8a8f96);
scene.add(new THREE.HemisphereLight(0xffffff, 0x777777, 1.0));
const d1 = new THREE.DirectionalLight(0xffffff, 1.6); d1.position.set(1.2, 2.0, 2.4); scene.add(d1);
const cam = new THREE.PerspectiveCamera(22, W / H, 0.02, 20);
new GLTFLoader().load('assets/chars/humanoid/variants/char_01.glb', g => {
  const sc = g.scene; scene.add(sc); sc.updateMatrixWorld(true);
  const by = {};
  sc.traverse(o => { if (o.isMesh) by[o.material.name] = o; });
  const only = names => { for (const k in by) by[k].visible = names.indexOf(k) >= 0; };
  const shoot = pos => {
    cam.position.set(pos[0], pos[1], pos[2]);
    cam.lookAt(new THREE.Vector3(0, 1.63, 0.02));
    rnd.render(scene, cam);
    R.shots.push(rnd.domElement.toDataURL('image/png'));
  };
  only(['mil_head']); shoot([0, 1.66, 0.7]);
  only(['mil_mask']); shoot([0, 1.66, 0.7]);
  only(['mil_head', 'mil_mask']); shoot([0, 1.66, 0.7]);
  only(['mil_head', 'mil_mask']); by.mil_mask.material.color.set(0x8d6a4f); shoot([0, 1.66, 0.7]);
  only(['mil_head', 'mil_mask']); by.mil_mask.material.color.set(0x8d6a4f); by.mil_head.material.color.set(0x2a1d14); shoot([0.5, 1.70, 0.5]);
  R.ok = true; window.__PROBE = R;
}, undefined, e => { R.err = String(e); window.__PROBE = R; });

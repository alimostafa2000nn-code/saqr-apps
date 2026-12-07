import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const R = { ok: false };
const gl = new GLTFLoader();
gl.load('assets/chars/humanoid/variants/char_01.glb', g => {
  const sc = g.scene;
  sc.updateMatrixWorld(true);
  const meshes = [], bones = {};
  sc.traverse(o => {
    if (o.isMesh) {
      const b = new THREE.Box3().setFromObject(o);
      const pos = o.geometry.attributes.position;
      meshes.push({ name: o.name, mat: o.material && o.material.name, isSkinned: !!o.isSkinnedMesh,
        verts: pos.count, box: [b.min.toArray().map(n => +n.toFixed(3)), b.max.toArray().map(n => +n.toFixed(3))],
        scale: o.scale.toArray(), bindMode: o.bindMode });
    }
    if (o.isBone) { const p = new THREE.Vector3(); o.getWorldPosition(p); bones[o.name] = p.toArray().map(n => +n.toFixed(4)); }
  });
  const bb = new THREE.Box3().setFromObject(sc);
  R.meshes = meshes; R.bones = bones;
  R.bbox = [bb.min.toArray().map(n => +n.toFixed(3)), bb.max.toArray().map(n => +n.toFixed(3))];
  R.rootChildren = sc.children.map(c => c.name + ':' + c.type);

  // render 4 views
  const W = 480, H = 700;
  const rnd = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  rnd.setSize(W, H); rnd.setClearColor(0x8a8f96, 1);
  rnd.outputColorSpace = THREE.SRGBColorSpace;
  document.body.appendChild(rnd.domElement);
  const cam = new THREE.PerspectiveCamera(35, W / H, 0.05, 60);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x8a8f96);
  scene.add(sc);
  const a = new THREE.AmbientLight(0xffffff, 0.75); scene.add(a);
  const d1 = new THREE.DirectionalLight(0xffffff, 1.6); d1.position.set(2.2, 3.4, 2.6); scene.add(d1);
  const d2 = new THREE.DirectionalLight(0xdfe6ff, 0.6); d2.position.set(-2.6, 1.6, -2.0); scene.add(d2);
  const grid = new THREE.GridHelper(4, 8, 0x555555, 0x6a6a6a); grid.position.y = 0; scene.add(grid);
  const shots = [];
  const angles = [0, Math.PI / 2, Math.PI, -Math.PI / 4];
  const target = new THREE.Vector3(0, 0.95, 0);
  for (const ang of angles) {
    cam.position.set(Math.sin(ang) * 4.2, 1.15, Math.cos(ang) * 4.2);
    cam.lookAt(target);
    rnd.render(scene, cam);
    shots.push(rnd.domElement.toDataURL('image/png'));
  }
  R.shots = shots;
  R.ok = true;
  window.__PROBE = R;
}, undefined, e => { R.err = String(e && e.message || e); window.__PROBE = R; });

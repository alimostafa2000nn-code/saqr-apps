import * as THREE from 'three';
import * as chars from '../src/modules/character.js';

const R = { ok: false, shots: [], info: {} };
const q = new URLSearchParams(location.search);
const SKIN = q.get('skin') || '';
const W = +(q.get('w') || 2400), H = +(q.get('h') || 760);
const LABEL = q.get('labels') !== '0';

const rnd = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
rnd.setPixelRatio(1);
rnd.setSize(W, H);
rnd.outputColorSpace = THREE.SRGBColorSpace;
rnd.shadowMap.enabled = true;
rnd.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.style.margin = '0';
document.body.appendChild(rnd.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9ea19c);
const cam = new THREE.PerspectiveCamera(13, W / H, 0.1, 200);

scene.add(new THREE.HemisphereLight(0xdfe6ef, 0x6b6555, 0.9));
const key = new THREE.DirectionalLight(0xfff2dd, 2.0);
key.position.set(3, 8, 7);
key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
key.shadow.camera.left = -9; key.shadow.camera.right = 9;
key.shadow.camera.top = 6; key.shadow.camera.bottom = -3;
key.shadow.bias = -0.0006;
scene.add(key);
const fill = new THREE.DirectionalLight(0xc8d6ff, 0.6);
fill.position.set(-7, 3, -6);
scene.add(fill);

const ground = new THREE.Mesh(new THREE.PlaneGeometry(120, 60), new THREE.MeshLambertMaterial({ color: 0x8d9088 }));
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

function label(shot, pts) {
  if (!LABEL) return shot;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  const img = new Image();
  return new Promise(res => {
    img.onload = () => {
      g.drawImage(img, 0, 0);
      g.font = '600 20px system-ui, sans-serif';
      g.textAlign = 'center';
      for (const p of pts) {
        g.fillStyle = 'rgba(20,22,20,0.72)';
        g.fillRect(p.x - 17, p.y - 15, 34, 26);
        g.fillStyle = '#f4f1e6';
        g.fillText(p.t, p.x, p.y + 5);
      }
      res(c.toDataURL('image/png'));
    };
    img.src = shot;
  });
}

chars.preload().then(res => {
  R.info.preload = res;
  const list = chars.variants();
  const n = list.length;
  const GAP = 0.52;
  const models = [];
  for (let i = 0; i < n; i++) {
    const g = chars.make(i, { height: 1.75, skin: SKIN });
    if (!g) continue;
    g.position.set((i - (n - 1) / 2) * GAP, 0, 0);
    scene.add(g);
    models.push({ i, g, id: list[i].id, h: g.userData.bodyH });
  }
  R.info.models = models.map(m => ({ id: m.id, h: m.h, head: list[m.i].head, face: list[m.i].face, gear: list[m.i].gear }));
  R.info.gear = chars.gearStats ? chars.gearStats() : null;

  const project = (v3) => {
    const p = v3.clone().project(cam);
    return { x: (p.x * 0.5 + 0.5) * W, y: (-p.y * 0.5 + 0.5) * H };
  };

  const shots = [];
  const shoot = (camPos, target, fov) => {
    cam.fov = fov; cam.updateProjectionMatrix();
    cam.position.set(camPos[0], camPos[1], camPos[2]);
    cam.lookAt(new THREE.Vector3(target[0], target[1], target[2]));
    rnd.render(scene, cam);
    return rnd.domElement.toDataURL('image/png');
  };

  const span = n * GAP;
  const aspect = W / H;
  const halfFov = (13 * Math.PI) / 360;
  const dist = (span * 1.04) / (2 * Math.tan(halfFov) * aspect);

  // 1) الصف الكامل
  const s0 = shoot([0, 1.05, dist], [0, 0.92, 0], 13);
  const pts = models.map(m => {
    const p = project(new THREE.Vector3(m.g.position.x, 0.02, 0));
    return { x: p.x, y: Math.min(H - 8, p.y + 26), t: String(m.i + 1) };
  });

  return label(s0, pts).then(l0 => {
    shots.push(l0);
    // 2) أربع صور نص علوي (٥ لكل صورة) للتفاصيل
    const rows = [models.slice(0, 5), models.slice(5, 10), models.slice(10, 15), models.slice(15, 20)];
    for (const row of rows) {
      const saved = row.map(m => m.g.position.clone());
      for (let k = 0; k < row.length; k++) row[k].g.position.set((k - 2) * 0.34, 0, 0);
      const db = 0.58 / (2 * Math.tan((11 * Math.PI) / 180));
      const s = shoot([0, 1.665, db], [0, 1.665, 0], 22);
      shots.push(s);
      row.forEach((m, k) => m.g.position.copy(saved[k]));
    }
    // 3) زاوية ٣/٤ للصف
    shots.push(shoot([span * 0.30, 1.55, dist * 0.80], [0, 0.95, 0], 15));
    R.shots = shots;
    R.ok = true;
    window.__PROBE = R;
  });
}).catch(e => { R.err = String(e && e.stack || e); window.__PROBE = R; });

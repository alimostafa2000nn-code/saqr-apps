// props.js — وشوش المباني + ديكور أرضي + تفاصيل على الأرض + حدود الخريطة.
// وحدة مستقلة: register('props',{init,update}) — مش بتلمس أي ملف تاني.
// اللي بتقراه من ctx: scene, worldMeshes, boxes, loot, P
// اللي بتعمله: InstancedMesh لكل نوع (draw call واحد لكل نوع)، ومفيش أي تصادم جديد.
import * as THREE from 'three';
import { register } from '../shared.js';
// ٩٤٣: قرار المخاريط بيتاخد في mapterrain (أرقام صافية ومتستة في node) مش هنا.
import { crateGeometry, barrelGeometry, palletGeometry, sandbagGeometry, burlapCanvas, SANDBAG_VARIANTS } from './propgeo.js';
import { mapIdFromGlobals, peaksOnMap } from './mapterrain.js';

const S = { ctx: null, root: null, built: false, groundUuid: '', info: null, last: 0 };

/* ---------- كانفس -> تكستشر ---------- */
function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function tex(c, rx, ry) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (rx || ry) t.repeat.set(rx || 1, ry || 1);
  t.anisotropy = 4;
  if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function noise(x, n, a, s) {
  for (let i = 0; i < n; i++) {
    const g = (Math.random() - .5) * s;
    x.fillStyle = 'rgba(' + (g > 0 ? 255 : 0) + ',' + (g > 0 ? 255 : 0) + ',' + (g > 0 ? 255 : 0) + ',' + (Math.abs(g) / 255 * a) + ')';
    const W = x.canvas.width, H = x.canvas.height;
    x.fillRect(Math.random() * W, Math.random() * H, 1 + Math.random() * 3, 1 + Math.random() * 3);
  }
}

/* ---------- تكستشر الشباك: إطار حجر + فتحة غاطسة + زجاج + عتبة ---------- */
function windowCanvas() {
  const c = cv(128, 160), x = c.getContext('2d');
  x.fillStyle = '#cbbda2'; x.fillRect(0, 0, 128, 160);            // إطار
  x.fillStyle = '#b7a88d'; x.fillRect(0, 0, 128, 10); x.fillRect(0, 0, 10, 160);
  x.fillStyle = '#e0d3b8'; x.fillRect(0, 150, 128, 10);           // عتبة
  // الفتحة الغاطسة: ظل جوّه من فوق ومن الشمال
  x.fillStyle = '#1b2129'; x.fillRect(14, 14, 100, 132);
  const g = x.createLinearGradient(0, 14, 0, 146);
  g.addColorStop(0, '#3c4a58'); g.addColorStop(.45, '#25303a'); g.addColorStop(1, '#0d1116');
  x.fillStyle = g; x.fillRect(14, 14, 100, 132);
  x.fillStyle = 'rgba(255,255,255,.10)'; x.beginPath();
  x.moveTo(20, 146); x.lineTo(74, 14); x.lineTo(96, 14); x.lineTo(42, 146); x.closePath(); x.fill();
  // الشبكة
  x.fillStyle = '#8d8271'; x.fillRect(60, 14, 6, 132); x.fillRect(14, 74, 100, 6);
  x.fillStyle = 'rgba(0,0,0,.45)'; x.fillRect(14, 14, 100, 7);
  noise(x, 260, .10, 40);
  return c;
}
/* ---------- تكستشر الباب: خشب + إطار ---------- */
function doorCanvas() {
  const c = cv(96, 192), x = c.getContext('2d');
  x.fillStyle = '#b7a88d'; x.fillRect(0, 0, 96, 192);
  x.fillStyle = '#4a3320'; x.fillRect(10, 10, 76, 182);
  for (let i = 0; i < 4; i++) {
    const v = Math.random() * 22 - 11;
    x.fillStyle = 'rgb(' + (110 + v) + ',' + (78 + v) + ',' + (46 + v) + ')';
    x.fillRect(13 + i * 19, 12, 16, 178);
  }
  x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(10, 10, 76, 8);
  x.fillStyle = '#c9b071'; x.beginPath(); x.arc(74, 100, 4, 0, 6.3); x.fill();
  x.strokeStyle = 'rgba(0,0,0,.5)'; x.lineWidth = 2; x.strokeRect(10, 10, 76, 182);
  return c;
}
/* ---------- ديكال: كفرات / آثار أقدام / بقع زيت / شقوق ---------- */
function decalCanvas(kind) {
  const c = cv(128, 128), x = c.getContext('2d');
  x.clearRect(0, 0, 128, 128);
  if (kind === 'track') {
    for (const ox of [18, 74]) {
      x.fillStyle = 'rgba(70,52,30,.55)'; x.fillRect(ox, 0, 34, 128);
      x.fillStyle = 'rgba(52,38,22,.45)';
      for (let y = 0; y < 128; y += 12) x.fillRect(ox + 2, y, 30, 6);
      x.fillStyle = 'rgba(255,240,210,.16)'; x.fillRect(ox + 34, 0, 3, 128);
    }
  } else if (kind === 'foot') {
    x.fillStyle = 'rgba(84,64,38,.45)';
    for (let i = 0; i < 5; i++) {
      const y = 8 + i * 24, ox = (i % 2) * 14;
      x.beginPath(); x.ellipse(24 + ox, y + 6, 4.5, 6.5, 0, 0, 6.3); x.fill();
      x.beginPath(); x.ellipse(70 + ox, y + 16, 4.5, 6.5, 0, 0, 6.3); x.fill();
    }
  } else if (kind === 'oil') {
    const g = x.createRadialGradient(64, 64, 4, 64, 64, 60);
    g.addColorStop(0, 'rgba(20,16,12,.62)'); g.addColorStop(.6, 'rgba(28,22,16,.34)');
    g.addColorStop(1, 'rgba(30,24,18,0)');
    x.fillStyle = g; x.beginPath(); x.ellipse(64, 64, 60, 48, .4, 0, 6.3); x.fill();
  } else {
    x.strokeStyle = 'rgba(48,36,22,.42)'; x.lineWidth = 2;
    for (let i = 0; i < 5; i++) {
      x.beginPath(); let px = Math.random() * 128, py = 0;
      x.moveTo(px, py);
      while (py < 128) { px += Math.random() * 18 - 9; py += 8 + Math.random() * 10; x.lineTo(px, py); }
      x.stroke();
    }
  }
  return c;
}
/* ---------- أطلس النخل: فوق لحاء، تحت وريقات ---------- */
function palmCanvas() {
  const c = cv(256, 256), x = c.getContext('2d');
  x.fillStyle = '#a87c4c'; x.fillRect(0, 0, 256, 128);
  for (let i = 0; i < 26; i++) {
    const y = i * 5 + Math.random() * 3;
    x.fillStyle = i % 2 ? 'rgba(215,185,140,.22)' : 'rgba(120,86,52,.20)';
    x.fillRect(0, y, 256, 1.5 + Math.random() * 2.5);
  }
  for (let i = 0; i < 90; i++) {
    x.fillStyle = 'rgba(' + (90 + Math.random() * 60) + ',' + (60 + Math.random() * 40) + ',28,' + (.10 + Math.random() * .25) + ')';
    x.fillRect(Math.random() * 256, Math.random() * 128, 2 + Math.random() * 3, 8 + Math.random() * 26);
  }
  x.clearRect(0, 128, 256, 128);
  const n = 30;
  for (let i = 0; i < n; i++) {
    const y = 128 + i * (128 / n);
    const taper = 1 - Math.abs(i / n - 0.5) * 1.15;
    x.fillStyle = i % 2 ? '#cfe0a8' : '#bcd49a';
    x.fillRect(128 - 128 * taper, y, 256 * taper, (128 / n) - 1.5);
  }
  x.fillStyle = '#e8f2c6'; x.fillRect(124, 128, 8, 128);
  return c;
}
/* ---------- رمل ---------- */
function sandCanvas() {
  const c = cv(256, 256), x = c.getContext('2d');
  x.fillStyle = '#dcc49a'; x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 26; i++) {
    const px = Math.random() * 256, py = Math.random() * 256;
    const rx = 22 + Math.random() * 70, ry = 14 + Math.random() * 46, rot = Math.random() * 3;
    const light = Math.random() > 0.5;
    x.fillStyle = light ? 'rgba(238,216,170,.30)' : 'rgba(186,158,112,.26)';
    for (const ox of [-256, 0, 256]) for (const oy of [-256, 0, 256]) {
      x.beginPath(); x.ellipse(px + ox, py + oy, rx, ry, rot, 0, 6.3); x.fill();
    }
  }
  x.strokeStyle = 'rgba(196,168,122,.22)'; x.lineWidth = 1.6;
  for (let i = 0; i < 12; i++) {
    x.beginPath();
    for (let px = 0; px <= 256; px += 8) {
      const yy = (i * 21.3 + Math.sin(px / 256 * Math.PI * 4 + i) * 6 + Math.sin(px / 256 * Math.PI * 2 + i * 2) * 3) % 256;
      px ? x.lineTo(px, yy) : x.moveTo(px, yy);
    }
    x.stroke();
  }
  noise(x, 2200, .14, 34);
  return c;
}
/* ---------- برميل معدن: أضلاع وصدأ ---------- */
function barrelCanvas() {
  const c = cv(128, 128), x = c.getContext('2d');
  x.fillStyle = '#9aa0a4'; x.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 16; i++) {
    x.fillStyle = i % 2 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.10)';
    x.fillRect(i * 8, 0, 4, 128);
  }
  x.fillStyle = 'rgba(0,0,0,.30)'; x.fillRect(0, 18, 128, 7); x.fillRect(0, 103, 128, 7);
  x.fillStyle = 'rgba(255,255,255,.16)'; x.fillRect(0, 16, 128, 2); x.fillRect(0, 101, 128, 2);
  for (let i = 0; i < 26; i++) {
    const w = 3 + Math.random() * 9, h = 8 + Math.random() * 46;
    x.fillStyle = 'rgba(' + (110 + Math.random() * 40) + ',' + (58 + Math.random() * 30) + ',30,' + (.18 + Math.random() * .3) + ')';
    x.fillRect(Math.random() * 128, Math.random() * 80, w, h);
  }
  noise(x, 300, .12, 40);
  return c;
}
/* ---------- تكستشر الغطا اللي جاي من الخريطة ---------- */
function coverCanvas() {
  const c = cv(128, 128), x = c.getContext('2d');
  x.fillStyle = '#b3a58c'; x.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 7; i++) {
    x.fillStyle = 'rgba(120,105,84,' + (.10 + Math.random() * .18) + ')';
    x.beginPath(); x.ellipse(Math.random() * 128, Math.random() * 128, 10 + Math.random() * 26, 8 + Math.random() * 18, Math.random() * 3, 0, 6.3); x.fill();
  }
  x.strokeStyle = 'rgba(78,66,50,.45)'; x.lineWidth = 1.4;
  for (let i = 0; i < 6; i++) {
    x.beginPath(); let px = Math.random() * 128, py = 0;
    x.moveTo(px, py);
    while (py < 128) { px += Math.random() * 16 - 8; py += 10 + Math.random() * 14; x.lineTo(px, py); }
    x.stroke();
  }
  x.strokeStyle = 'rgba(70,58,44,.5)'; x.lineWidth = 3; x.strokeRect(1.5, 1.5, 125, 125);
  noise(x, 420, .16, 44);
  return c;
}
/* ---------- صندوق الغنيمة: صندوق إمداد ---------- */
function lootCanvas() {
  const c = cv(96, 96), x = c.getContext('2d');
  x.fillStyle = '#8f8f8f'; x.fillRect(0, 0, 96, 96);
  x.fillStyle = 'rgba(255,255,255,.13)'; x.fillRect(4, 4, 88, 40);
  x.fillStyle = 'rgba(0,0,0,.22)'; x.fillRect(4, 52, 88, 40);
  x.strokeStyle = 'rgba(0,0,0,.42)'; x.lineWidth = 4; x.strokeRect(3, 3, 90, 90);
  x.strokeStyle = 'rgba(255,255,255,.30)'; x.lineWidth = 2;
  x.beginPath(); x.moveTo(48, 6); x.lineTo(48, 90); x.moveTo(6, 48); x.lineTo(90, 48); x.stroke();
  x.fillStyle = 'rgba(0,0,0,.35)';
  for (const pt of [[12, 12], [84, 12], [12, 84], [84, 84]]) { x.beginPath(); x.arc(pt[0], pt[1], 4, 0, 6.3); x.fill(); }
  return c;
}
/* ---------- خشب / كيس رمل ---------- */
function woodCanvas() {
  const c = cv(128, 128), x = c.getContext('2d');
  x.fillStyle = '#8a6236'; x.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 4; i++) {
    const v = Math.random() * 24 - 12;
    x.fillStyle = 'rgb(' + (168 + v) + ',' + (122 + v) + ',' + (70 + v) + ')';
    x.fillRect(2, i * 32 + 2, 124, 28);
    x.strokeStyle = 'rgba(70,46,24,.5)'; x.lineWidth = 1;
    for (let g = 0; g < 6; g++) { x.beginPath(); const y = i * 32 + 4 + Math.random() * 24; x.moveTo(0, y); x.lineTo(128, y + Math.random() * 3 - 1.5); x.stroke(); }
  }
  x.strokeStyle = '#5b3d20'; x.lineWidth = 3; x.strokeRect(1, 1, 126, 126);
  return c;
}
function bagCanvas() {
  const c = cv(64, 64), x = c.getContext('2d');
  x.fillStyle = '#b8a077'; x.fillRect(0, 0, 64, 64);
  noise(x, 400, .18, 30);
  x.strokeStyle = 'rgba(90,74,48,.55)'; x.lineWidth = 2;
  x.beginPath(); x.moveTo(0, 32); x.lineTo(64, 32); x.stroke();
  for (let i = 0; i < 8; i++) { x.beginPath(); x.moveTo(i * 8, 0); x.lineTo(i * 8, 64); x.stroke(); }
  return c;
}

/* ---------- دفعات InstancedMesh ---------- */
const ONE = new THREE.Vector3(1, 1, 1);
const YUP = new THREE.Vector3(0, 1, 0);
const GEO = {
  box: new THREE.BoxGeometry(1, 1, 1),
  plane: new THREE.PlaneGeometry(1, 1),
  cyl: new THREE.CylinderGeometry(.5, .5, 1, 8, 1),
  torus: new THREE.TorusGeometry(.34, .12, 4, 8),
  rock: new THREE.IcosahedronGeometry(.5, 0),
  bush: new THREE.SphereGeometry(.5, 5, 3),
  cone: new THREE.ConeGeometry(1, 1, 7, 1),
};
const BATCH = {};
function batch(name, geo, mat, cast) {
  BATCH[name] = { geo, mat, cast: cast !== false, m: [], c: [] };
  return BATCH[name];
}
function put(name, m4, color) {
  const b = BATCH[name];
  if (!b) return;
  b.m.push(m4);
  b.c.push(color || null);
}
// ٨٠٠: ارتفاع الأرض تحت نقطة — raycast لتحت وبيرجع أول سطح أفقي (normal.y > 0.7).
const _gyRay = new THREE.Raycaster();
const _gyDown = new THREE.Vector3(0, -1, 0);
const _gyFrom = new THREE.Vector3();
function groundYAt(scene, x, z) {
  if (!scene) return 0;
  _gyFrom.set(x, 80, z);
  _gyRay.set(_gyFrom, _gyDown);
  _gyRay.far = 200;
  let hits = [];
  try { hits = _gyRay.intersectObjects(scene.children, true); } catch (e) { return 0; }
  for (const h of hits) {
    if (!h.face) continue;
    const n = h.face.normal;
    if (n && n.y > 0.7 && h.point.y < 40) return h.point.y;
  }
  return 0;
}
function local(parent, lx, ly, lz, ry, sx, sy, sz) {
  const m = new THREE.Matrix4().compose(
    new THREE.Vector3(lx, ly, lz),
    new THREE.Quaternion().setFromAxisAngle(YUP, ry || 0),
    new THREE.Vector3(sx === undefined ? 1 : sx, sy === undefined ? 1 : sy, sz === undefined ? 1 : sz));
  return parent ? new THREE.Matrix4().multiplyMatrices(parent, m) : m;
}
const CH = 4;                       // تقسيم مكاني ٤×٤ للـculling
function bake(parent, half) {
  let tris = 0, calls = 0; const parts = {};
  const span = (2 * (half || 125)) / CH;
  for (const k in BATCH) {
    const b = BATCH[k];
    if (!b.m.length) continue;
    // عدد الخلايا على حسب حجم الدفعة: الكبيرة ٤×٤، المتوسطة ٢×٢، الصغيرة من غير تقسيم
    const n0 = b.m.length;
    const ch = n0 >= 260 ? CH : n0 >= 90 ? 2 : 1;
    const sp = span * (CH / ch);
    const cells = new Map();
    for (let i = 0; i < b.m.length; i++) {
      const e = b.m[i].elements;
      const cx = Math.max(0, Math.min(ch - 1, Math.floor((e[12] + half) / sp)));
      const cz = Math.max(0, Math.min(ch - 1, Math.floor((e[14] + half) / sp)));
      const key = cx * ch + cz;
      let arr = cells.get(key);
      if (!arr) { arr = []; cells.set(key, arr); }
      arr.push(i);
    }
    let t = 0;
    for (const arr of cells.values()) {
      const im = new THREE.InstancedMesh(b.geo, b.mat, arr.length);
      im.castShadow = b.cast; im.receiveShadow = true;
      let tinted = false;
      for (let j = 0; j < arr.length; j++) {
        im.setMatrixAt(j, b.m[arr[j]]);
        if (b.c[arr[j]]) { im.setColorAt(j, b.c[arr[j]]); tinted = true; }
      }
      im.instanceMatrix.needsUpdate = true;
      if (tinted && im.instanceColor) im.instanceColor.needsUpdate = true;
      im.computeBoundingSphere();
      im.frustumCulled = true;
      im.name = 'props_' + k;
      parent.add(im);
      const g = b.geo, n = g.index ? g.index.count / 3 : (g.attributes.position ? g.attributes.position.count / 3 : 0);
      t += n * arr.length; calls++;
    }
    tris += t;
    parts[k] = { n: b.m.length, tris: Math.round(t) };
  }
  return { tris: Math.round(tris), calls, parts };
}

/* ---------- قراءة الصندوق من الـmesh ---------- */
function boxOf(m) {
  const g = m.geometry;
  if (!g || g.type !== 'BoxGeometry' || !g.parameters) return null;
  const p = g.parameters;
  return { m, x: m.position.x, y: m.position.y, z: m.position.z, w: p.width, h: p.height, d: p.depth, r: m.rotation.y };
}

/* ---------- وشوش المباني ---------- */
function buildFacades(blds, boxes, doors) {
  batch('win', GEO.plane, new THREE.MeshLambertMaterial({ map: tex(windowCanvas()) }), false);
  batch('door', GEO.plane, new THREE.MeshLambertMaterial({ map: tex(doorCanvas()) }), false);
  batch('trim', GEO.box, new THREE.MeshLambertMaterial({ color: 0xffffff }), true);
  const C = {
    plaster: new THREE.Color(0xd9ceb4), plinth: new THREE.Color(0x9b8461),
    eave: new THREE.Color(0xc9bda2), coping: new THREE.Color(0xcfc3a8),
  };
  let winCount = 0;

  for (const b of blds) {
    const MB = new THREE.Matrix4().compose(new THREE.Vector3(b.x, b.y, b.z),
      new THREE.Quaternion().setFromAxisAngle(YUP, b.r), ONE);
    const hw = b.w / 2, hd = b.d / 2, hh = b.h / 2;
    const floors = Math.max(1, Math.round(b.h / 3.2));
    const fh = b.h / floors;

    // ---- ناحية الباب: أوسع فراغ قدامها ----
    const sides = [
      { len: b.w, ry: 0, ax: 0, pos: (t) => [t, hd + 2.6] },
      { len: b.w, ry: Math.PI, ax: 0, pos: (t) => [t, -hd - 2.6] },
      { len: b.d, ry: Math.PI / 2, ax: 1, pos: (t) => [hw + 2.6, t] },
      { len: b.d, ry: -Math.PI / 2, ax: 1, pos: (t) => [-hw - 2.6, t] },
    ];
    let best = sides[0], bestClear = -1;
    for (const s of sides) {
      const o = s.pos(0), ox = o[0], oz = o[1];
      const wx = b.x + ox * Math.cos(b.r) + oz * Math.sin(b.r);
      const wz = b.z - ox * Math.sin(b.r) + oz * Math.cos(b.r);
      let clear = 99;
      for (const c of boxes) {
        if (c === b) continue;
        const dx = wx - c.x, dz = wz - c.z, co = Math.cos(c.r), si = Math.sin(c.r);
        const lx = dx * co - dz * si, lz = dx * si + dz * co;
        const dd = Math.max(Math.abs(lx) - c.w / 2, Math.abs(lz) - c.d / 2);
        if (dd < clear) clear = dd;
      }
      if (clear > bestClear) { bestClear = clear; best = s; }
    }
    const doorSide = bestClear > -0.2 ? best : null;

    // ---- الشبابيك ----
    for (const s of sides) {
      const isDoor = s === doorSide;
      const margin = 1.15, usable = s.len - margin * 2;
      const cols = Math.max(0, Math.floor(usable / 2.35));
      if (!cols) continue;
      const step = cols > 1 ? usable / (cols - 1) : 0;
      for (let f = 0; f < floors; f++) {
        const cy = -hh + f * fh + fh * 0.58;
        if (cy + 0.75 > hh) continue;
        for (let i = 0; i < cols; i++) {
          const t = cols > 1 ? -usable / 2 + i * step : 0;
          if (f === 0 && isDoor && Math.abs(t) < 1.15) continue;
          const o = s.pos(t), off = 0.035;
          const lx = s.ax === 0 ? o[0] : (o[0] > 0 ? hw + off : -hw - off);
          const lz = s.ax === 0 ? (o[1] > 0 ? hd + off : -hd - off) : o[1];
          const ww = 1.0 + Math.random() * 0.12, wh = 1.28 + Math.random() * 0.1;
          const sh = 0.88 + Math.random() * 0.14;
          put('win', local(MB, lx, cy, lz, s.ry, ww, wh, 1), new THREE.Color(sh, sh, sh));
          winCount++;
        }
      }
    }

    // ---- الباب ----
    if (doorSide) {
      const o = doorSide.pos(0), off = 0.04;
      const lx = doorSide.ax === 0 ? 0 : (o[0] > 0 ? hw + off : -hw - off);
      const lz = doorSide.ax === 0 ? (o[1] > 0 ? hd + off : -hd - off) : 0;
      put('door', local(MB, lx, -hh + 1.12, lz, doorSide.ry, 1.22, 2.24, 1));
      const ax = doorSide.ax === 0 ? 0 : (o[0] > 0 ? hw + 0.42 : -hw - 0.42);
      const az = doorSide.ax === 0 ? (o[1] > 0 ? hd + 0.42 : -hd - 0.42) : 0;
      put('trim', local(MB, ax, -hh + 2.44, az, doorSide.ry, 1.6, 0.1, 0.9), C.eave);
      const wdx = lx * Math.cos(b.r) + lz * Math.sin(b.r);
      const wdz = -lx * Math.sin(b.r) + lz * Math.cos(b.r);
      doors.push([b.x + wdx, b.z + wdz]);
    }

    // ---- طنف تحت السقف ----
    const out = 0.14;
    for (const sz of [1, -1]) {
      put('trim', local(MB, 0, hh - 0.16, sz * (hd + out / 2), 0, b.w + out * 2, 0.2, out), C.eave);
      put('trim', local(MB, sz * (hw + out / 2), hh - 0.16, 0, 0, out, 0.2, b.d), C.eave);
    }
    // ---- سور السطح ----
    const pw = 0.26, ph = 0.46;
    put('trim', local(MB, 0, hh + ph / 2, hd - pw / 2, 0, b.w, ph, pw), C.plaster);
    put('trim', local(MB, 0, hh + ph / 2, -hd + pw / 2, 0, b.w, ph, pw), C.plaster);
    put('trim', local(MB, hw - pw / 2, hh + ph / 2, 0, 0, pw, ph, b.d - pw * 2), C.plaster);
    put('trim', local(MB, -hw + pw / 2, hh + ph / 2, 0, 0, pw, ph, b.d - pw * 2), C.plaster);
    // ---- خط أفق عند القاعدة ----
    const pl = 0.62;
    put('trim', local(MB, 0, -hh + pl / 2, hd + 0.03, 0, b.w + 0.06, pl, 0.06), C.plinth);
    put('trim', local(MB, 0, -hh + pl / 2, -hd - 0.03, 0, b.w + 0.06, pl, 0.06), C.plinth);
    put('trim', local(MB, hw + 0.03, -hh + pl / 2, 0, 0, 0.06, pl, b.d + 0.06), C.plinth);
    put('trim', local(MB, -hw - 0.03, -hh + pl / 2, 0, 0, 0.06, pl, b.d + 0.06), C.plinth);
  }
  return winCount;
}

/* ---------- طبانة فوق الحوائط ---------- */
function buildWallCaps(walls) {
  batch('cap', GEO.box, new THREE.MeshLambertMaterial({ color: 0xffffff }), true);
  batch('rubble', GEO.box, new THREE.MeshLambertMaterial({ color: 0xffffff }), true);
  const c = new THREE.Color(0xd2c6ab);
  const c1 = new THREE.Color(0xc9ad84), c2 = new THREE.Color(0xb79a71), c3 = new THREE.Color(0xd8c19b);
  let seed = 4241;
  const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
  for (const w of walls) {
    const MB = new THREE.Matrix4().compose(new THREE.Vector3(w.x, w.y, w.z),
      new THREE.Quaternion().setFromAxisAngle(YUP, w.r), ONE);
    put('cap', local(MB, 0, w.h / 2 + 0.06, 0, 0, w.w + 0.16, 0.14, w.d + 0.16), c);
    const alongX = w.w >= w.d;
    const L = Math.max(w.w, w.d), T = Math.min(w.w, w.d);
    const n = Math.max(2, Math.round(L / 2.0));
    for (let i = 0; i < n; i++) {
      if (rnd() < 0.26) continue;
      const off = ((i + 0.5) / n * 2 - 1) * L * 0.48 + (rnd() - 0.5) * 0.25;
      const bw = 0.4 + rnd() * 0.8, bh = 0.16 + rnd() * 0.46;
      const lx = alongX ? off : (rnd() - 0.5) * T * 0.35;
      const lz = alongX ? (rnd() - 0.5) * T * 0.35 : off;
      const cc = [c1, c2, c3][Math.floor(rnd() * 3)];
      put('rubble', local(MB, lx, w.h / 2 + 0.12 + bh / 2, lz, (rnd() - 0.5) * 0.4,
        alongX ? bw : T * (0.9 + rnd() * 0.25), bh, alongX ? T * (0.9 + rnd() * 0.25) : bw), cc);
    }
  }
}

/* ---------- هندسة مساعدة للتوزيع ---------- */
function boxDist(x, z, c) {
  const dx = x - c.x, dz = z - c.z, co = Math.cos(c.r), si = Math.sin(c.r);
  const lx = dx * co - dz * si, lz = dx * si + dz * co;
  const ax = Math.abs(lx) - c.w / 2, az = Math.abs(lz) - c.d / 2;
  if (ax > 0 && az > 0) return Math.hypot(ax, az);
  return Math.max(ax, az);
}
function makeField(boxes, loot, doors, px, pz) {
  const lootP = [], doorP = [];
  for (const it of loot) if (it && it.m) lootP.push([it.m.position.x, it.m.position.z]);
  for (const d of doors) doorP.push(d);
  return function ok(x, z, pad, minWall, maxWall, spacing, placed) {
    let nd = 99;
    for (const c of boxes) { const d = boxDist(x, z, c); if (d < nd) nd = d; }
    if (nd < pad) return false;
    if (nd < minWall || nd > maxWall) return false;
    for (const l of lootP) if (Math.hypot(x - l[0], z - l[1]) < 3.4) return false;
    for (const d of doorP) if (Math.hypot(x - d[0], z - d[1]) < 2.4) return false;
    if (Math.hypot(x - px, z - pz) < 3.5) return false;
    for (const p of placed) if (Math.hypot(x - p[0], z - p[1]) < spacing) return false;
    return true;
  };
}

/* ---------- ديكور أرضي + تفاصيل أرضية + حدود ---------- */
function buildDecor(cfg) {
  const { boxes, loot, doors, half, groundY, px, pz, seed, area, blds, scene } = cfg;
  const rnd = (() => { let s = seed >>> 0 || 7; return () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; }; })();
  const ok = makeField(boxes, loot, doors, px, pz);
  const placed = [];
  const scale = Math.max(0.45, Math.min(1.6, area / 9000));   // 250×250 ≈ 1

  // --- مواد ---
  const M = {
    barrel: new THREE.MeshLambertMaterial({ color: 0xffffff, vertexColors: true, map: tex(barrelCanvas()) }),
    crate: new THREE.MeshLambertMaterial({ color: 0xffffff, vertexColors: true, map: tex(woodCanvas()) }),
    bag: (() => { const bt = tex(burlapCanvas(), 3, 2); return new THREE.MeshLambertMaterial({ color: 0xffffff, vertexColors: true, map: bt, bumpMap: bt, bumpScale: 2.5 }); })(),
    tire: new THREE.MeshLambertMaterial({ color: 0x1d1f22 }),
    rock: new THREE.MeshLambertMaterial({ color: 0xffffff }),
    bush: new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true }),
    pole: new THREE.MeshLambertMaterial({ color: 0x8a8478 }),
  };
  /* نماذج حقيقية (propgeo.js): ألواح وقوايم وحديد / ضلوع وحلقتين / طبلية — مش box+تكستشر */
  batch('barrel', barrelGeometry(), M.barrel, false);
  batch('crate', crateGeometry(), M.crate, false);
  batch('pallet', palletGeometry(), M.crate, false);
  for (let vi = 0; vi < SANDBAG_VARIANTS; vi++) batch('bag' + vi, sandbagGeometry(vi, true), M.bag, false);
  batch('tire', GEO.torus, M.tire, false);
  batch('rock', GEO.rock, M.rock, false);
  batch('bush', GEO.rock, M.bush, false);
  batch('pole', GEO.cyl, M.pole, false);

  const col = {
    rust: new THREE.Color(0xb4674a), olive: new THREE.Color(0x7f8663), blue: new THREE.Color(0x5b7d94),
    khaki: new THREE.Color(0xc0a878), stone: new THREE.Color(0xa89a86),
    dry: new THREE.Color(0x7e7a45), dry2: new THREE.Color(0x6d6a3c),
  };

  // نقطة لازقة في حيطة مبني (أغلب الديكور بيتحط جنب المباني مش وسط الفراغ)
  function nearWall() {
    const b = blds[Math.floor(rnd() * blds.length)];
    const side = Math.floor(rnd() * 4), t = (rnd() * 2 - 1) * 0.44;
    const hw = b.w / 2, hd = b.d / 2, g = sc(0.85, 2.4);
    let lx, lz;
    if (side === 0) { lx = t * b.w; lz = hd + g; }
    else if (side === 1) { lx = t * b.w; lz = -hd - g; }
    else if (side === 2) { lx = hw + g; lz = t * b.d; }
    else { lx = -hw - g; lz = t * b.d; }
    return [b.x + lx * Math.cos(b.r) + lz * Math.sin(b.r),
            b.z - lx * Math.sin(b.r) + lz * Math.cos(b.r)];
  }
  function place(name, count, fn, spacing, minWall, maxWall) {
    let made = 0, tries = 0;
    while (made < count && tries < count * 90) {
      tries++;
      let x, z;
      if (blds && blds.length && rnd() < 0.78) { const p = nearWall(); x = p[0]; z = p[1]; }
      else { x = (rnd() * 2 - 1) * (half - 7); z = (rnd() * 2 - 1) * (half - 7); }
      if (!ok(x, z, 0.45, minWall, maxWall, spacing, placed)) continue;
      fn(x, z);
      placed.push([x, z]);
      made++;
    }
    return made;
  }
  const yaw = () => rnd() * Math.PI * 2;
  const sc = (a, b) => a + rnd() * (b - a);

  // براميل — لازقة في الحيشان
  const nb = place('barrel', Math.round(34 * scale), (x, z) => {
    const c = [col.rust, col.olive, col.blue][Math.floor(rnd() * 3)];
    const s = sc(.85, 1.05);
    put('barrel', local(null, x, 0.44 * s, z, yaw(), 0.58 * s, 0.88 * s, 0.58 * s), c);
  }, 1.05, 0.5, 2.8);

  // صناديق خشب
  const nc = place('crate', Math.round(30 * scale), (x, z) => {
    const s = sc(.8, 1.1);
    const r0 = yaw(), onPal = rnd() > 0.5, py = onPal ? 0.132 : 0;
    if (onPal) put('pallet', local(null, x, 0, z, r0, 1.0 * s, 1, 0.9 * s), new THREE.Color(1, 1, 1));
    put('crate', local(null, x, py + 0.31 * s, z, r0, 0.62 * s, 0.62 * s, 0.62 * s), new THREE.Color(1, 1, 1));
    if (rnd() > 0.65) put('crate', local(null, x + sc(-.05, .05), py + 0.62 * s + 0.25 * s, z + sc(-.05, .05), r0 + sc(-.4, .4), 0.5 * s, 0.5 * s, 0.5 * s), new THREE.Color(.9, .9, .9));
  }, 1.15, 0.5, 3.4);

  // أكياس رمل (٣ في الكومة)
  const ns = place('bag', Math.round(26 * scale), (x, z) => {
    const r = yaw();
    // ٣ أكياس: اتنين تحت جنب بعض وواحد فوقهم متقاطع، كل كيس ملفلف شوية ولونه مختلف (٠٫٩ لـ١٫١)
    const spots = [[-0.27, 0, 0], [0.27, 0, 0], [0, 0.17, 0.5]];
    for (let i = 0; i < 3; i++) {
      const o = spots[i], cx = Math.cos(r), sx = Math.sin(r);
      const px = x + cx * o[0] - sx * o[1] * 0, pz = z + sx * o[0] + cx * o[1] * 0;
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(sc(-.12, .12), r + (i === 2 ? Math.PI / 2 : 0) + sc(-.25, .25), sc(-.1, .1), 'YXZ'));
      const m = new THREE.Matrix4().compose(new THREE.Vector3(px, i === 2 ? 0.255 : 0.09, pz), q, new THREE.Vector3(0.5, 0.15, 0.25));
      const v = sc(0.9, 1.1);
      put('bag' + Math.floor(rnd() * SANDBAG_VARIANTS), m, new THREE.Color(0.93 * v, 0.85 * v, 0.7 * v));
    }
  }, 1.35, 0.45, 2.4);

  // إطارات مرمية
  const nt = place('tire', Math.round(16 * scale), (x, z) => {
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, 0.13, z), q, new THREE.Vector3(1, 1, 1));
    put('tire', m);
    if (rnd() > 0.5) put('tire', m.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0, 0.26)));
  }, 1.25, 0.45, 2.8);

  // حجارة
  const nr = place('rock', Math.round(30 * scale), (x, z) => {
    const s = sc(.5, 1.5);
    put('rock', local(null, x, 0.18 * s, z, yaw(), s, s * sc(.5, .8), s * sc(.8, 1.2)), col.stone);
  }, 1.1, 0.4, 14);

  // شجيرات جافة
  const nbu = place('bush', Math.round(34 * scale), (x, z) => {
    const s = sc(.45, .82);
    const gy = scene ? groundYAt(scene, x, z) : groundY;
    put('bush', local(null, x, gy + 0.16 * s, z, yaw(), s * 0.95, s * 0.72, s * 0.95), rnd() > .5 ? col.dry : col.dry2);
    if (rnd() > .55) { const bx = x + sc(-.6, .6), bz = z + sc(-.6, .6); put('bush', local(null, bx, (scene ? groundYAt(scene, bx, bz) : groundY) + 0.12 * s, bz, yaw(), s * .6, s * .45, s * .6), col.dry2); }
  }, 1.5, 0.5, 16);

  // أعمدة كهربا
  const np = place('pole', Math.round(9 * scale), (x, z) => {
    const py = yaw();
    put('pole', local(null, x, 3.6, z, 0, 0.3, 7.2, 0.3));
    put('pole', local(null, x, 6.55, z, py, 0.16, 0.16, 2.4));
    put('pole', local(null, x, 5.95, z, py, 0.14, 0.14, 1.7));
    put('pole', local(null, x, 6.1, z, py, 0.1, 1.0, 0.1));
  }, 8, 0.6, 9);

  // --- تفاصيل على الأرض (ديكال) ---
  const decalMat = (kind) => new THREE.MeshLambertMaterial({
    map: tex(decalCanvas(kind)), transparent: true, depthWrite: false,
    polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
  });
  batch('decal_track', GEO.plane, decalMat('track'), false);
  batch('decal_foot', GEO.plane, decalMat('foot'), false);
  batch('decal_oil', GEO.plane, decalMat('oil'), false);
  batch('decal_crack', GEO.plane, decalMat('crack'), false);

  const flat = (x, z, ry, sx, sz, y) => {
    const q = new THREE.Quaternion().setFromAxisAngle(YUP, ry)
      .premultiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0)));
    return new THREE.Matrix4().compose(new THREE.Vector3(x, y === undefined ? groundY + 0.03 : y, z), q, new THREE.Vector3(sx, sz, 1));
  };
  let nd = 0;
  for (let i = 0; i < 26 * scale; i++) {
    const x = (rnd() * 2 - 1) * (half - 8), z = (rnd() * 2 - 1) * (half - 8);
    if (Math.hypot(x - px, z - pz) < 4) continue;
    const L = sc(6, 15);
    put('decal_track', flat(x, z, yaw(), sc(1.3, 1.8), L));
    nd++;
  }
  for (let i = 0; i < 22 * scale; i++) {
    const x = (rnd() * 2 - 1) * (half - 8), z = (rnd() * 2 - 1) * (half - 8);
    const r = yaw();
    for (let k = 0; k < 6; k++) {
      put('decal_foot', flat(x + Math.cos(r) * k * 0.7 + sc(-.2, .2), z + Math.sin(r) * k * 0.7 + sc(-.2, .2), r + Math.PI / 2, 0.5, 0.7));
      nd++;
    }
  }
  for (let i = 0; i < 16 * scale; i++) {
    const x = (rnd() * 2 - 1) * (half - 8), z = (rnd() * 2 - 1) * (half - 8);
    put('decal_oil', flat(x, z, yaw(), sc(1.2, 2.6), sc(1.2, 2.6)));
    nd++;
  }
  for (let i = 0; i < 24 * scale; i++) {
    const x = (rnd() * 2 - 1) * (half - 8), z = (rnd() * 2 - 1) * (half - 8);
    put('decal_crack', flat(x, z, yaw(), sc(2, 4.5), sc(2, 4.5)));
    nd++;
  }

  // --- حدود الخريطة: متراس رملي + جبال بعيدة ---
  const sand = new THREE.Color(0xb99a6b), sand2 = new THREE.Color(0xa88a60);
  batch('berm', GEO.box, new THREE.MeshLambertMaterial({ color: 0xffffff }), false);
  for (let i = 0; i < 12; i++) {
    const t = (i + 0.5) / 12 * 2 - 1;
    const seg = half * 2 / 12;
    for (const s of [1, -1]) {
      put('berm', local(null, t * half, 1.2, s * (half + 2.2), 0, seg * 0.98, sc(2.2, 3.4), 3.2), sand);
      put('berm', local(null, s * (half + 2.2), 1.2, t * half, 0, 3.2, sc(2.2, 3.4), seg * 0.98), sand);
    }
  }
  let mountains = 0;
  /* ٩٤٣: على map_arena_saha الـ٤٤ مخروط والـ٢٢ تل بيتشالوا خالص (قرار الوالد) — شكلهم
     الهرمي المسطح بيخلّي الكادر يبان لعبة تانية. الأفق كله على wa_mtn. البلدة زي ما هي. */
  const _mapId = mapIdFromGlobals(window);
  if (peaksOnMap(_mapId, half)) {
    batch('mtn', GEO.cone, new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true }), false);
    const rock1 = new THREE.Color(0x827a6b), rock2 = new THREE.Color(0x736c5e), rock3 = new THREE.Color(0x8d8474);
    const hills = new THREE.Color(0x8e7f63);
    const n = 44;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2 + sc(-.05, .05);
      const r = half * sc(2.0, 3.1);
      const h = sc(16, 44) * (0.8 + half / 700);
      const rad = Math.min(sc(70, 165), r - half * 1.18);
      put('mtn', local(null, Math.cos(a) * r, h / 2 - 4, Math.sin(a) * r, yaw(), rad, h, rad * sc(.55, 1.25)),
        [rock1, rock2, rock3][i % 3]);
      mountains++;
    }
    for (let i = 0; i < 22; i++) {
      const a = i / 22 * Math.PI * 2 + sc(-.1, .1);
      const r = half * sc(1.22, 1.5);
      const h = sc(7, 17);
      const rad = Math.min(sc(30, 72), r - half * 1.1);
      put('mtn', local(null, Math.cos(a) * r, h / 2 - 2, Math.sin(a) * r, yaw(), rad, h, rad * sc(.7, 1.3)), hills);
      mountains++;
    }
  }
  // أرضية بعيدة تحت الجبال عشان ميبانش فراغ
  batch('skirt', GEO.box, new THREE.MeshLambertMaterial({ color: 0xbfa077 }), false);
  put('skirt', local(null, 0, -0.55, 0, 0, half * 9, 0.3, half * 9));

  return { barrels: nb, crates: nc, bags: ns, tires: nt, rocks: nr, bushes: nbu, poles: np, decals: nd, mountains };
}


/* ================= نخيل حقيقي (جذع بحلقات + سعف منفصل بيتحرك) ================= */
const WIND = { value: 0 };

function mergeParts(parts) {
  let vc = 0, ic = 0;
  for (const p of parts) { vc += p.pos.length / 3; ic += p.idx.length; }
  const pos = new Float32Array(vc * 3), nor = new Float32Array(vc * 3),
    uv = new Float32Array(vc * 2), col = new Float32Array(vc * 3), sway = new Float32Array(vc);
  const idx = new Uint16Array(ic);
  let vo = 0, io = 0;
  for (const p of parts) {
    pos.set(p.pos, vo * 3); nor.set(p.nor, vo * 3); uv.set(p.uv, vo * 2);
    col.set(p.col, vo * 3); sway.set(p.sway, vo);
    for (let i = 0; i < p.idx.length; i++) idx[io + i] = p.idx[i] + vo;
    vo += p.pos.length / 3; io += p.idx.length;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setAttribute('aSway', new THREE.BufferAttribute(sway, 1));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  return g;
}

// جذع: وحدة الارتفاع ١، نصف قطر ٠.٠٣٢، مايل شوية، بحلقات
function trunkPart(rings, rad, lean, rnd) {
  const seg = 6, pos = [], nor = [], uv = [], col = [], sway = [], idx = [];
  const c1 = new THREE.Color(0xa87c50), c2 = new THREE.Color(0xc49c6c), c3 = new THREE.Color(0x7a5432);
  for (let i = 0; i <= rings; i++) {
    const t = i / rings;
    const rr = rad * (1 - 0.42 * t) * (1 + 0.09 * Math.sin(t * Math.PI * 2 * rings * 0.5));
    const cx = lean * t * t, cy = t;
    const band = 0.5 + 0.5 * Math.sin(t * Math.PI * 2 * rings * 0.5 + 1.2);
    const cc = new THREE.Color().copy(c1).lerp(c2, band * 0.8).lerp(c3, (1 - band) * 0.35);
    for (let j = 0; j <= seg; j++) {
      const a = j / seg * Math.PI * 2;
      pos.push(cx + Math.cos(a) * rr, cy, Math.sin(a) * rr);
      nor.push(Math.cos(a), 0.15, Math.sin(a));
      uv.push(j / seg, ((t * 3) % 1) * 0.5);
      col.push(cc.r, cc.g, cc.b);
      sway.push(0);
    }
  }
  for (let i = 0; i < rings; i++) for (let j = 0; j < seg; j++) {
    const a = i * (seg + 1) + j, b = a + seg + 1;
    idx.push(a, b, a + 1, a + 1, b, b + 1);
  }
  return { pos, nor, uv, col, sway, idx };
}

// سعف: شريطة منحنية بتضيق عند الطرف، ٣ أضلاع في العرض (نص + حافتين)
function frondPart(yaw, elev, len, wid, droop, segs, cBase, cTip) {
  const pos = [], nor = [], uv = [], col = [], sway = [], idx = [];
  const ex = Math.cos(elev) * Math.cos(yaw), ey = Math.sin(elev), ez = Math.cos(elev) * Math.sin(yaw);
  const nx = -Math.sin(yaw), nz = Math.cos(yaw);
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const r = t * len;
    const w = wid * Math.pow(Math.sin(Math.PI * Math.min(1, t * 0.92 + 0.06)), 0.55) * (1 - 0.15 * t);
    const px = ex * r, py = ey * r - droop * Math.pow(t, 1.9) * len, pz = ez * r;
    const cc = new THREE.Color().copy(cBase).lerp(cTip, t);
    for (let k = -1; k <= 1; k++) {
      const off = k * w;
      pos.push(px + nx * off, 1.0 + py - Math.abs(k) * w * 0.45, pz + nz * off);
      nor.push(0, 1, 0);
      uv.push(k * 0.5 + 0.5, 0.5 + t * 0.5);
      col.push(cc.r, cc.g, cc.b);
      sway.push(Math.pow(t, 1.5));
    }
  }
  for (let i = 0; i < segs; i++) {
    const a = i * 3, b = a + 3;
    idx.push(a, b, a + 1, a + 1, b, b + 1, a + 1, b + 1, a + 2, a + 2, b + 1, b + 2);
  }
  return { pos, nor, uv, col, sway, idx };
}

function palmGeometry(variant, rnd) {
  const parts = [trunkPart(8, 0.042, 0.05, rnd)];
  const n = 10 + variant;
  const g1 = new THREE.Color(0x9dbe6a), g2 = new THREE.Color(0xd2e6a4), g3 = new THREE.Color(0x84a854);
  for (let i = 0; i < n; i++) {
    const yaw = i / n * Math.PI * 2 + rnd() * 0.35;
    const elev = 0.72 - 0.12 * rnd() - (i % 4) * 0.11;
    const len = 0.46 + rnd() * 0.14;
    const wid = 0.082 + rnd() * 0.022;
    const droop = 0.30 + rnd() * 0.28;
    const cb = new THREE.Color().copy(g1).lerp(g3, rnd() * 0.8);
    const ct = new THREE.Color().copy(g2).lerp(g3, rnd() * 0.5);
    parts.push(frondPart(yaw, elev, len, wid, droop, 4, cb, ct));
  }
  return mergeParts(parts);
}

function palmMaterial() {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, map: tex(palmCanvas()), alphaTest: 0.45 });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uWind = WIND;
    sh.vertexShader = 'uniform float uWind;\nattribute float aSway;\n' + sh.vertexShader.replace(
      '#include <begin_vertex>',
      '#include <begin_vertex>\n' +
      'float ph = instanceMatrix[3].x * 0.6 + instanceMatrix[3].z * 0.85;\n' +
      'float wv = sin(uWind * 1.55 + ph) * 0.65 + sin(uWind * 2.7 + ph * 1.7) * 0.35;\n' +
      'transformed.x += aSway * wv * 0.055;\n' +
      'transformed.z += aSway * wv * 0.035;\n' +
      'transformed.y -= abs(wv) * aSway * 0.012;\n');
  };
  return m;
}

// بيحوّل نخيل main.js (اسطوانة + كورة) لنخيل حقيقي في نفس المكان
// ٧٩٨: النخل بيتحط من داتا الخريطة (maps-arena7 فيها trees:0). النخل الإجرائي ده
// كان بيدفن جذوع الخريطة ويحط سعف billboard شكله مخروط — علي رفضه. اتقفل.
const PALMS_PROCGEN = false;
function buildPalms(ctx, root) {
  if (!PALMS_PROCGEN) {
    // ٨٠١: مفيش نخل إجرائي، بس مينفعش نسيب عمود بني واقف من غير تاج.
    // ٨٢٤: بنمشي على المشهد كله (مش worldMeshes بس) — شجر worldart اتعمل InstancedMesh برّاه
    let hidden = 0;
    const sps = [];
    try {
      const mj = ctx.mapJsonRaw || ctx.mapJson || {};
      for (const team of Object.values(mj.spawns || {})) for (const s2 of (team || [])) {
        const pp = s2 && (s2.position || s2);
        if (pp && pp.length >= 2) sps.push([pp[0] || 0, pp[2] || 0]);
      }
    } catch (e) {}
    const nearSpawn = (x, z) => sps.some(s3 => Math.hypot(x - s3[0], z - s3[1]) < 16);
    const visit = (o) => {
      if (!o || !o.isMesh || !o.userData || o.userData.kind !== 'wood') return;
      const g = o.geometry;
      const isCyl = g && /Cylinder/.test(g.type || '');
      let x = o.position.x, z = o.position.z;
      try { if (o.parent) { const e = o.matrixWorld.elements; x = e[12]; z = e[14]; } } catch (err) {}
      if (isCyl && (!o.userData.hasCrown || (o.isInstancedMesh && nearSpawn(x, z)))) { o.visible = false; hidden++; }
    };
    for (const m of (ctx.worldMeshes || [])) visit(m);
    try { if (ctx.scene) ctx.scene.traverse(visit); } catch (e) {}
    console.log('[props] palms hidden:', hidden, 'spawnPts:', sps.length);
    return 0;
  }
  if (!PALMS_PROCGEN) return 0;
  const cyl = [], sph = [];
  for (const m of ctx.worldMeshes) {
    if (!m.isMesh || !m.userData || m.userData.kind !== 'wood') continue;
    const g = m.geometry;
    if (!g || !g.parameters) continue;
    if (g.type === 'CylinderGeometry') cyl.push(m);
    else if (g.type === 'SphereGeometry') sph.push(m);
  }
  if (!cyl.length) return 0;
  const mat = palmMaterial();
  const VAR = 3;
  const geos = [];
  let seed = 991;
  const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
  for (let v = 0; v < VAR; v++) geos.push(palmGeometry(v, rnd));
  const lists = [[], [], []];
  for (const t of cyl) {
    const h = (t.geometry.parameters && t.geometry.parameters.height) || 7;
    const x = t.position.x, z = t.position.z;
    const v = Math.abs(Math.round(x * 13 + z * 7)) % VAR;
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler((rnd() - .5) * 0.09, rnd() * Math.PI * 2, (rnd() - .5) * 0.09));
    const s = h * (0.92 + rnd() * 0.18);
    lists[v].push(new THREE.Matrix4().compose(new THREE.Vector3(x, -0.05, z), q, new THREE.Vector3(s, s, s)));
    t.visible = false;                       // اشيل الشكل القديم
    for (const c of sph) if (Math.abs(c.position.x - x) < 0.01 && Math.abs(c.position.z - z) < 0.01) c.visible = false;
  }
  for (let v = 0; v < VAR; v++) {
    if (!lists[v].length) continue;
    const im = new THREE.InstancedMesh(geos[v], mat, lists[v].length);
    im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false;
    im.name = 'props_palm_' + v;
    lists[v].forEach((m, i) => im.setMatrixAt(i, m));
    im.instanceMatrix.needsUpdate = true;
    root.add(im);
  }
  return cyl.length;
}

/* ---------- تحسين خامات اللي جاي من main.js (الغطا والغنيمة) ---------- */
function polish(ctx, covers) {
  const cTex = tex(coverCanvas());
  let n = 0;
  for (const c of covers) {
    const mm = c.m.material;
    if (!mm) continue;
    const t = cTex.clone();
    t.needsUpdate = true;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(Math.max(1, c.w / 2.2), Math.max(1, c.h / 2.2));
    mm.map = t;
    const v = 0.86 + ((Math.abs(c.x * 7 + c.z * 13)) % 7) * 0.035;
    mm.color.setRGB(v, v * 0.98, v * 0.92);
    mm.needsUpdate = true;
    n++;
  }
  const lTex = tex(lootCanvas());
  for (const it of ctx.loot || []) {
    const mm = it && it.m && it.m.material;
    if (!mm) continue;
    mm.map = lTex;
    mm.needsUpdate = true;
    n++;
  }
  return n;
}

/* ---------- التجميع ---------- */
function mainGround(ctx) {
  let best = null, bestA = 0;
  for (const m of ctx.worldMeshes) {
    if (!m.isMesh) continue;
    const b = boxOf(m);
    if (!b || b.h > 0.7) continue;
    const a = b.w * b.d;
    if (a > bestA) { bestA = a; best = m; }
  }
  return best;
}
function mapReady(ctx) {
  const B = window.__BOOT && window.__BOOT();
  if (!B || !B.map) return false;
  return !!(ctx.worldMeshes && ctx.worldMeshes.length > 3 && ctx.scene);
}
function clear() {
  for (const k in BATCH) delete BATCH[k];
  if (S.root) {
    S.root.traverse(o => {
      if (o.isInstancedMesh && o.material && o.material.map && o.material.map.dispose) o.material.map.dispose();
    });
    if (S.root.parent) S.root.parent.remove(S.root);
    S.root = null;
  }
  S.built = false;
}
function build(ctx, groundMesh) {
  clear();
  const g0 = boxOf(groundMesh);
  if (!g0) return;
  const grounds = [], blds = [], walls = [], covers = [];
  for (const m of ctx.worldMeshes) {
    if (!m.isMesh) continue;
    const b = boxOf(m);
    if (!b) continue;
    if (b.h <= 0.7) { grounds.push(b); continue; }
    if (b.h >= 3.2 && Math.min(b.w, b.d) >= 4.5) { blds.push(b); continue; }
    if (b.h >= 1.3 && Math.min(b.w, b.d) <= 1.3) { walls.push(b); continue; }
    if (b.h > 0.3) covers.push(b);
  }
  const half = Math.max(g0.w, g0.d) / 2;
  const groundY = g0.y + g0.h / 2;
  const R = ctx.renderer;
  const base = R ? { calls: R.info.render.calls, tris: R.info.render.triangles } : null;
  const root = new THREE.Group();
  root.name = 'props_root';
  ctx.scene.add(root);
  S.root = root;

  const doors = [];
  const t0 = performance.now();
  const palms = buildPalms(ctx, root);
  // رمل حقيقي للأرض + وضوح أعلى لتكستشر المباني
  const sandT = tex(sandCanvas());
  for (const g of grounds) {
    const mm = g.m.material;
    if (!mm || !mm.map) continue;
    {
      const t = sandT.clone();
      t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(Math.max(1.2, g.w / 34), Math.max(1.2, g.d / 34));
      t.anisotropy = 8;
      mm.map = t;
      mm.needsUpdate = true;
    }
  }
  for (const b of blds.concat(walls, covers)) {
    const mm = b.m.material;
    if (mm && mm.map) { mm.map.anisotropy = 8; mm.map.needsUpdate = true; }
  }
  const coverFix = polish(ctx, covers);
  S.palmTris = root.children.filter(o => o.isInstancedMesh && /palm/.test(o.name))
    .reduce((a, o) => a + (o.geometry.index ? o.geometry.index.count / 3 : 0) * o.count, 0);
  const windows = buildFacades(blds, ctx.boxes, doors);
  buildWallCaps(walls.concat(covers.filter(c => Math.min(c.w, c.d) <= 1.9 && c.h <= 3.2)));
  const decor = buildDecor({
    boxes: ctx.boxes, loot: ctx.loot || [], doors, half, groundY, blds, scene: ctx.scene,
    px: (ctx.P && ctx.P.x) || 0, pz: (ctx.P && ctx.P.z) || 0,
    seed: (Math.round(half) * 7919 + blds.length * 131 + walls.length * 17) >>> 0,
    area: half * half * 4,
  });
  const stats = bake(root, half);
  const ms = Math.round(performance.now() - t0);
  S.info = {
    map: half * 2, buildings: blds.length, walls: walls.length, covers: coverFix, windows, doors: doors.length, palms,
    decor, tris: stats.tris, calls: stats.calls, parts: stats.parts, palmTris: S.palmTris || 0, ms, base,
  };
  S.groundUuid = groundMesh.uuid;
  S.built = true;
  try { console.log('[props]', JSON.stringify(S.info)); } catch (e) {}
}

register('props', {
  init(ctx) { S.ctx = ctx; },
  update(dt, now) {
    if (!S.ctx) return;
    WIND.value = now * 0.001;
    if (now - S.last < 200) return;
    S.last = now;
    try {
      const ctx = S.ctx;
      if (!mapReady(ctx)) return;
      const g = mainGround(ctx);
      if (!g) return;
      if (S.built && S.groundUuid === g.uuid) return;
      build(ctx, g);
    } catch (e) { console.warn('[props] build failed', e); }
  },
});

// هوك تشخيص للاختبار (زي __T في main.js): أرقام الوحدة وتكلفة المشهد
window.__PROPS = {
  info: () => S.info,
  scene: () => S.ctx && S.ctx.scene,
  perf: () => { const r = S.ctx && S.ctx.renderer; return r ? { calls: r.info.render.calls, tris: r.info.render.triangles } : null; },
  rebuild: () => { S.built = false; S.groundUuid = ''; },
};

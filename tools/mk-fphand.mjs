/* يبني ميش إيد أول-شخص من ريج الشخصية نفسه:
   يحمّل universal_rig_base_male.glb، يلفّ الصوابع على قبضة، يعمل bake للسكينينج،
   يستخرج فيرتكس اليد اليمنى + الساعد، ويصدّر GLB صغير. */
import fs from 'fs';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const SRC = 'www/assets/models/char/universal_rig_base_male.glb';
const OUT = process.argv[2] || '/tmp/fp_hand_r.glb';
const raw = fs.readFileSync(SRC);
/* نشيل الصور والخامات من الـGLB قبل التحميل — GLTFLoader محتاج DOM للصور، وإحنا محتاجين الهندسة بس */
function stripGLB(b) {
  const jsonLen = b.readUInt32LE(12);
  const json = JSON.parse(b.subarray(20, 20 + jsonLen).toString('utf8').replace(/[\s\u0000]+$/g, ''));
  const rest = b.subarray(20 + jsonLen);
  delete json.images; delete json.textures; delete json.samplers;
  json.materials = [{ name: 'MI_Superhero_Male', pbrMetallicRoughness: { baseColorFactor: [0.2, 0.22, 0.24, 1], metallicFactor: 0, roughnessFactor: 0.9 } }];
  for (const m of json.meshes || []) for (const pr of m.primitives) pr.material = 0;
  let js = Buffer.from(JSON.stringify(json), 'utf8');
  while (js.length % 4) js = Buffer.concat([js, Buffer.from(' ')]);
  const head = Buffer.alloc(20), total = 12 + 8 + js.length + rest.length;
  head.write('glTF', 0); head.writeUInt32LE(2, 4); head.writeUInt32LE(total, 8);
  head.writeUInt32LE(js.length, 12); head.write('JSON', 16);
  return Buffer.concat([head, js, rest]);
}
const buf = stripGLB(raw);
const gltf = await new Promise((res, rej) => new GLTFLoader().parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength), '', res, rej));
const root = gltf.scene;
root.updateMatrixWorld(true);

const bones = {};
root.traverse(o => { if (o.isBone) bones[o.name] = o; });
let skin = null;
root.traverse(o => { if (o.isSkinnedMesh && (!skin || o.geometry.attributes.position.count > skin.geometry.attributes.position.count)) skin = o; });
if (!skin) throw new Error('no skinned mesh');
const jointNames = skin.skeleton.bones.map(b => b.name);

/* محور اللف: عمودي على اتجاه الصابع وعلى مستوى الكف */
const V = (a, b) => new THREE.Vector3().subVectors(b, a).normalize();
const wp = n => bones[n].getWorldPosition(new THREE.Vector3());
const hand = wp('hand_r'), idxB = wp('index_01_r'), pkyB = wp('pinky_01_r');
const palmN = new THREE.Vector3().crossVectors(V(hand, idxB), V(hand, pkyB)).normalize();
console.log('palmNormal', palmN.toArray().map(v => +v.toFixed(2)));

/* لفّ الصوابع بتوجيه حقيقي: كل سلامية بتتدوّر حوالين محور عمودي على مستوى الكف
   بزاوية محددة، فالطرف بيقرّب من الراحة (قبضة حقيقية مش تقريب). */
const palmAxis = palmN.clone().normalize();
function aimBone(name, deg) {
  const b = bones[name]; if (!b) return;
  const kid = b.children.find(c => c.isBone); if (!kid) return;
  const p0 = b.getWorldPosition(new THREE.Vector3()), p1 = kid.getWorldPosition(new THREE.Vector3());
  const d = new THREE.Vector3().subVectors(p1, p0).normalize();
  const qW = new THREE.Quaternion().setFromAxisAngle(palmAxis, deg * Math.PI / 180);
  const parentQ = new THREE.Quaternion().setFromRotationMatrix(b.parent.matrixWorld);
  const m = parentQ.clone().invert().multiply(qW).multiply(parentQ);
  b.quaternion.premultiply(m);
  b.updateMatrixWorld(true);
}
const FINGERS = { index: 1.0, middle: 1.05, ring: 1.12, pinky: 1.18 };
const tipBefore = wp('middle_03_r').distanceTo(wp('hand_r'));
for (const [f, k] of Object.entries(FINGERS)) {
  aimBone(`${f}_01_r`, 55 * k); aimBone(`${f}_02_r`, 72 * k); aimBone(`${f}_03_r`, 45 * k);
}
/* الإبهام: يلف حوالين المقبض ناحية الصوابع */
aimBone('thumb_01_r', -34); aimBone('thumb_02_r', -30); aimBone('thumb_03_r', -18);
root.updateMatrixWorld(true);
console.log('tip dist', +tipBefore.toFixed(3), '->', +wp('middle_03_r').distanceTo(wp('hand_r')).toFixed(3));
root.updateMatrixWorld(true);
skin.skeleton.update();

/* bake: كل فيرتكس → فضاء عالم، مع اختيار اللي وزنه الأساسي في اليد/الساعد */
const g = skin.geometry, pos = g.attributes.position, nor = g.attributes.normal, uv = g.attributes.uv;
const J = g.attributes.skinIndex, Wt = g.attributes.skinWeight;
const HAND = /^(hand_r|lowerarm_r|(index|middle|ring|pinky|thumb)_0[1-4]_r)$/;
/* لازم نحافظ على التوپولوجي: بنمر على التراينجل الأصلية وناخد اللي تلات رؤوسها
   جوّه اليد. لو أخدنا الفيرتكس لوحدها التراينجل هتتكوّن عشوائي وتطلع شظايا. */
const keep = new Uint8Array(pos.count);
const bakedP = new Float32Array(pos.count * 3), bakedN = new Float32Array(pos.count * 3);
const v = new THREE.Vector3(), nv2 = new THREE.Vector3();
const wrist = wp('hand_r');
for (let i = 0; i < pos.count; i++) {
  let bi = 0, bw = -1;
  for (let k = 0; k < 4; k++) { const w = Wt.getComponent(i, k); if (w > bw) { bw = w; bi = J.getComponent(i, k); } }
  const nm = jointNames[bi] || '';
  if (!HAND.test(nm)) continue;
  v.fromBufferAttribute(pos, i); nv2.fromBufferAttribute(nor, i);
  skin.applyBoneTransform(i, v);
  v.applyMatrix4(skin.matrixWorld); nv2.transformDirection(skin.matrixWorld);
  if (nm === 'lowerarm_r' && v.distanceTo(wrist) > 0.19) continue;
  keep[i] = 1;
  bakedP[i * 3] = v.x; bakedP[i * 3 + 1] = v.y; bakedP[i * 3 + 2] = v.z;
  bakedN[i * 3] = nv2.x; bakedN[i * 3 + 1] = nv2.y; bakedN[i * 3 + 2] = nv2.z;
}
const idx = g.index ? g.index.array : null;
const outP = [], outN = [], outU = [];
const map = new Int32Array(pos.count).fill(-1);
/* بدون index: كل مثلث بيضيف رؤوسه التلاتة بالترتيب (soup) — الدمج بالـindex كان
   بيفصل الرؤوس عن مثلثاتها فتطلع شظايا. */
const pushV = (i) => {
  outP.push(bakedP[i * 3], bakedP[i * 3 + 1], bakedP[i * 3 + 2]);
  outN.push(bakedN[i * 3], bakedN[i * 3 + 1], bakedN[i * 3 + 2]);
  if (uv) outU.push(uv.getX(i), uv.getY(i));
};
const tris = idx ? idx.length / 3 : pos.count / 3;
let kept = 0;
for (let t = 0; t < tris; t++) {
  const a = idx ? idx[t * 3] : t * 3, b2 = idx ? idx[t * 3 + 1] : t * 3 + 1, c2 = idx ? idx[t * 3 + 2] : t * 3 + 2;
  if (!keep[a] || !keep[b2] || !keep[c2]) continue;
  pushV(a); pushV(b2); pushV(c2); kept++;
}
console.log('tris kept', kept, 'verts', outP.length / 3);
const geo = new THREE.BufferGeometry();
geo.setAttribute('position', new THREE.Float32BufferAttribute(outP, 3));
geo.setAttribute('normal', new THREE.Float32BufferAttribute(outN, 3));
if (outU.length) geo.setAttribute('uv', new THREE.Float32BufferAttribute(outU, 2));
geo.computeBoundingBox();
const bb = geo.boundingBox;
console.log('bbox', bb.min.toArray().map(x => +x.toFixed(3)), bb.max.toArray().map(x => +x.toFixed(3)));

/* نعيد التمركز: الرسغ في الأصل */
geo.translate(-wrist.x, -wrist.y, -wrist.z);
const mat = new THREE.MeshStandardMaterial({ name: 'fp_glove', color: 0x33383d, roughness: 0.86, metalness: 0.05 });
const mesh = new THREE.Mesh(geo, mat);
mesh.name = 'fp_hand_r';
const scene = new THREE.Scene(); scene.add(mesh);

/* ---- أساس اليد المطلوب للتركيب: بصمة اتجاه الصوابع ومستوى الكف ----
   بنطبع دوران بيحوّل: اتجاه الصوابع → -Z (قدام السلاح)، وعمود الكف → +X. */
{
  const tip = wp('middle_03_r').sub(wrist);
  const fdir = tip.clone().normalize();
  let pn = palmN.clone();
  pn.sub(fdir.clone().multiplyScalar(pn.dot(fdir))).normalize();          // نطهره من اتجاه الصوابع
  const f2 = fdir.clone(), p2 = pn.clone();
  const t2 = new THREE.Vector3().crossVectors(f2, p2).normalize();        // المحور التالت
  const A = new THREE.Matrix4().makeBasis(f2, p2, t2);                    // أساس اليد الحالي
  const D = new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, -1), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, -1, 0));
  const R = D.clone().multiply(A.clone().invert());
  const e = new THREE.Euler().setFromRotationMatrix(R);
  console.log('ROT euler', [e.x, e.y, e.z].map(v => +(v * 180 / Math.PI).toFixed(1)));
  console.log('wristToTip', tip.toArray().map(v => +v.toFixed(3)), 'len', +tip.length().toFixed(3));
  console.log('palmN', pn.toArray().map(v => +v.toFixed(2)));
}

/* كاتب GLB بسيط — GLTFExporter محتاج FileReader (API متصفح) مش موجود في node */
const P = geo.attributes.position.array, N = geo.attributes.normal.array, U = geo.attributes.uv ? geo.attributes.uv.array : null;
const pad4 = n => (n + 3) & ~3;
const chunks = [];
let off = 0;
const views = [];
const push = (arr, target) => {
  const b = Buffer.from(arr.buffer, arr.byteOffset, arr.byteLength);
  views.push({ buffer: 0, byteOffset: off, byteLength: b.length, target });
  chunks.push(b); off += b.length;
  const pad = pad4(off) - off; if (pad) { chunks.push(Buffer.alloc(pad)); off += pad; }
};
push(P, 34962); push(N, 34962); if (U) push(U, 34962);
const bin = Buffer.concat(chunks);
const nv = P.length / 3;
const json = {
  asset: { version: '2.0', generator: 'mk-fphand' },
  scene: 0, scenes: [{ nodes: [0] }],
  nodes: [{ mesh: 0, name: 'fp_hand_r' }],
  meshes: [{ name: 'fp_hand_r', primitives: [{ attributes: Object.assign({ POSITION: 0, NORMAL: 1 }, U ? { TEXCOORD_0: 2 } : {}), material: 0 }] }],
  materials: [{ name: 'fp_glove', doubleSided: true, pbrMetallicRoughness: { baseColorFactor: [0.16, 0.17, 0.19, 1], metallicFactor: 0.0, roughnessFactor: 0.88 } }],
  accessors: [
    { bufferView: 0, componentType: 5126, count: nv, type: 'VEC3', min: [Math.min(...P.filter((_, k) => k % 3 === 0)), Math.min(...P.filter((_, k) => k % 3 === 1)), Math.min(...P.filter((_, k) => k % 3 === 2))], max: [Math.max(...P.filter((_, k) => k % 3 === 0)), Math.max(...P.filter((_, k) => k % 3 === 1)), Math.max(...P.filter((_, k) => k % 3 === 2))] },
    { bufferView: 1, componentType: 5126, count: nv, type: 'VEC3' },
  ].concat(U ? [{ bufferView: 2, componentType: 5126, count: nv, type: 'VEC2' }] : []),
  bufferViews: views,
  buffers: [{ byteLength: bin.length }],
};
let js = Buffer.from(JSON.stringify(json), 'utf8');
while (js.length % 4) js = Buffer.concat([js, Buffer.from(' ')]);
const head = Buffer.alloc(20);
const total = 12 + 8 + js.length + 8 + bin.length;
head.write('glTF', 0); head.writeUInt32LE(2, 4); head.writeUInt32LE(total, 8);
head.writeUInt32LE(js.length, 12); head.write('JSON', 16);
const binHead = Buffer.alloc(8); binHead.writeUInt32LE(bin.length, 0); binHead.write('BIN\0', 4);
fs.writeFileSync(OUT, Buffer.concat([head, js, binHead, bin]));
console.log('wrote', OUT, (fs.statSync(OUT).size / 1024).toFixed(0) + 'KB', 'tris', Math.round(nv / 3));

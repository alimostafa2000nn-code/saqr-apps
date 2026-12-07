// اختبارات إضافات العربيات (كراسي · ضرر · انفجار · كاوتش · ساتر · بنزين · آثار كفرات).
// شغّله من جذر الريبو: node tests/vehicles-extras.test.mjs
import * as THREE from 'three';
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);
const { registry, on } = await import('../src/shared.js');

const mkEl = () => ({
  style: {}, dataset: {}, children: [], textContent: '', innerHTML: '',
  classList: { add() { }, remove() { } },
  appendChild() { }, addEventListener() { }, removeEventListener() { },
  querySelector: () => mkEl(), getBoundingClientRect: () => ({ left: 0, top: 0, width: 0, height: 0 }),
  getContext: () => null,
});
globalThis.document = {
  createElement: mkEl, body: { appendChild() { } }, head: { appendChild() { } },
  getElementById: () => null, querySelector: () => null, addEventListener() { },
};
globalThis.window = globalThis;
globalThis.addEventListener = () => { };
globalThis.localStorage = { getItem: () => null, setItem() { } };

const { __test: T } = await import('../src/modules/vehicles.js');

let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(70, 1, 0.05, 600);
const boxes = [];
const bots = [{ name: 'بوت', alive: true, hp: 100, m: new THREE.Object3D(), visible: true }];
bots[0].m.position.set(40, 1, 40);
const P = { x: 0, z: 0, y: 1.7, yaw: 0, pitch: 0, dead: 0, ads: 0, crouch: 0, grounded: 1, vy: 0 };
const ctx = { scene, camera, boxes, bots, keys: {}, P, worldMeshes: [], W: { mag: 30 }, toast() { } };

const mod = registry.get('vehicles');
mod.init(ctx);
const V = T.V;
V.ready = true;
const mk = (type, x, z) => {
  const spec = Object.assign({}, T.SPEC[type]);
  const v = T.addVehicle(spec, { x, z, yaw: 0 }, new THREE.Object3D(), { wheels: [] });
  scene.add(v.mesh); boxes.push(v.box); return v;
};
const pick = mk('pickup', 0, 0);
const bike = mk('motorcycle', 30, 30);
V.list.length = 2; V.placed = true;

/* ---------- كراسي (98 · 449) ---------- */
const st = T.seats(pick);
ok(st.length === 5, 'البيك أب ٥ كراسي من المانيفست: ' + st.length);
ok(T.freeSeat(pick) === 0, 'أول كرسي فاضي = السواق');
P.x = 1; P.z = 1;
ok(T.enter(pick), 'اللاعب ركب');
ok(V.seat === 0 && pick.driver === 'player', 'ركب على كرسي السواق');
ok(T.switchSeat() === 1, 'تبديل الكرسي للسواق اللي جنبه');
ok(V.seat === 1 && pick.driver === null, 'وانت في الكرسي التاني مش سايق');
P.x = 0; P.z = 40; P.y = 1.7;
/* الكرسي التاني مش بيسوق: العربية مش بتتحرك */
const z0 = pick.z;
for (let i = 0; i < 30; i++) { ctx.keys.KeyW = 1; mod.update(1 / 30, 1000 + i * 33); }
ok(Math.abs(pick.z - z0) < 0.01, 'الراكب مش بيسوق العربية');
T.exitVehicle(true);
P.x = 1; P.z = 1;
T.enter(pick);
ok(V.seat === 0, 'رجعت لكرسي السواق بركوب جديد');
ctx.keys.KeyW = 1;
for (let i = 0; i < 30; i++) mod.update(1 / 30, 2000 + i * 33);
ok(Math.abs(pick.z - z0) > 1, 'السواق بيسوق: تحركت ' + Math.abs(pick.z - z0).toFixed(1) + ' م');
ok(V.cam.ok && V.cam.z !== 0, 'كاميرا التالت شخص بتلحق العربية');
ok(!!pick.trk && pick.trk.n > 3, 'آثار كفرات اتكتبت: ' + (pick.trk ? pick.trk.n : 0));
ctx.keys.KeyW = 0;
T.exitVehicle(true);

/* ---------- النزول من عربية ماشية (453 · 680) ---------- */
const hits = [];
on('player_hit', (d) => hits.push(d.damage));
P.x = pick.x; P.z = pick.z;
T.enter(pick);
pick.speed = 14;
T.exitVehicle();
ok(hits.length === 1 && hits[0] > 0, 'النزول من عربية سريعة بيوجع: ' + (hits[0] || 0));
ok(V.driving === null, 'نزل من العربية');

/* ---------- ضرر وانفجار وساتر (100 · 101 · 679 · 826) ---------- */
const boomEv = [];
on('vehicle_explode', (d) => boomEv.push(d));
ok(pick.box && boxes.indexOf(pick.box) >= 0, 'العربية ساتر قبل ما تفرقع');
T.hurtVehicle(pick, pick.hpMax - 10, 'test');
ok(!pick.dead && pick.hp === 10, 'ضرر من غير انفجار');
T.hurtVehicle(pick, 50, 'test');
ok(pick.dead, 'العربية فرقعت عند صفر صحة');
ok(boomEv.length === 1, 'حدث vehicle_explode اتبعت');
ok(boxes.indexOf(pick.box) < 0, 'بعد الانفجار الصندوق اتشال (مفيش ساتر)');

/* ---------- كاوتش (677) ---------- */
T.puncture(bike, 'wheel_fl');
ok(bike.tyres[0] === true, 'الكاوتش اتضرب');
/* السحب فيه عشوائية، فقياس تجربة واحدة بيطلع متذبذب (كان بيفشل ~٢٥٪ من المرات).
   بنقيس متوسط الانزياح الجانبي على ٨ تجارب — سلوك مش رقم عشوائي. */
{
  const x0 = bike.x;
  let sum = 0; const N = 8;
  for (let k = 0; k < N; k++) {
    bike.x = x0; bike.z = 0; bike.yaw = 0; bike.speed = 8;
    for (let i = 0; i < 30; i++) T.driveVehicle(bike, 1 / 30, 1, 0);
    sum += Math.abs(bike.x - x0);
  }
  const avg = sum / N;
  ok(avg > 0.2, 'الكاوتش الضارب بيسحب العربية لجنب — متوسط ' + avg.toFixed(2) + ' م على ' + N + ' تجارب');
}

/* ---------- قلب العربية (110 · 678) ---------- */
bike.flipped = true; bike.roll = 1.4;
V.driving = bike; V.seat = 0;
ok(T.rightSelf(), 'زرار اقلب رجّع العربية');
ok(!bike.flipped && Math.abs(bike.roll) < 0.01, 'العربية بقت على عجلها');
bike.flipped = true; bike.roll = 1.4;
T.boomAt(bike.x, bike.z, 6, 0);
ok(!bike.flipped, 'قنبلة جنب العربية المقلوبة بترجعها');

/* ---------- الوقوف على السطح (455 · 794 · 795) ---------- */
const truck = mk('lighttruck', -40, -40);
V.list.push(truck);
T.publishFloors();
const F = window.__FLOORS || [];
ok(F.some((f) => f.veh && Math.abs(f.y - truck.top) < 0.01), 'سطح العربية اتنشر في __FLOORS');
P.x = truck.x; P.z = truck.z; P.y = truck.top + 1.7; P.grounded = 1;
ok(T.playerOn(truck, P), 'اللاعب واقف على السطح');
T.stepBoxes();
ok(boxes.indexOf(truck.box) < 0, 'الصندوق بيتشال وانت فوق السطح (مش بيتحبس)');
P.x = truck.x + 12; P.y = 1.7;
T.stepBoxes();
ok(boxes.indexOf(truck.box) >= 0, 'نزل → الصندوق رجع');

/* ---------- بنزين (102) ---------- */
ok(bike.fuelMax === 100 && bike.fuel > 90, 'خزان بنزين كامل: ' + bike.fuel.toFixed(1));
/* ---------- الموديلات الإجرائية الستة (662 · 663 · 665 · 666 · 667 · 668) ---------- */
for (const [type, want] of [['uaz_open', [2.0, 4.1]], ['uaz_closed', [2.0, 4.1]], ['sidecar', [1.45, 2.5]], ['dacia', [1.75, 4.2]], ['mirado', [1.9, 4.65]], ['van', [2.1, 5.2]], ['motorbike', [0.75, 2.3]], ['scooter', [0.70, 1.85]], ['rony', [1.35, 2.70]], ['tukshai', [1.40, 2.60]], ['snowmobile', [1.10, 3.00]], ['aquarail', [1.15, 2.90]], ['boat', [2.00, 6.00]], ['motorglider', [11.3, 6.6]], ['glider', [9.8, 5.6]], ['amphibious', [2.40, 5.60]]]) {
  const spec = T.SPEC[type];
  ok(!!spec && !!spec.proc, 'مواصفات ' + type + ' موجودة');
  const g = T.PROC[spec.proc](spec);
  const names = [];
  g.traverse((o) => { if (/^wheel_/.test(o.name)) names.push(o.name); });
  ok(names.length >= (['motorbike','scooter','snowmobile','aquarail','boat','motorglider','glider'].includes(type) ? 2 : 3), type + ': عجل باسم wheel_* (' + names.length + ')');
  const bb = new THREE.Box3().setFromObject(g);
  const sz = bb.getSize(new THREE.Vector3());
  ok(Math.abs(sz.x - want[0]) < 0.6 && Math.abs(sz.z - want[1]) < 0.6, type + ': مقاس ' + sz.x.toFixed(2) + ' × ' + sz.z.toFixed(2) + ' م');
  ok(bb.min.y > -0.05, type + ': واقفة على الأرض (' + bb.min.y.toFixed(2) + ')');
}
/* ---------- الدركسيون من جوه الكابينة ---------- */
{
  const cam = new THREE.PerspectiveCamera(70, 1.6, 0.05, 600);
  const car = { x: 0, z: 0, y: 0, yaw: 0, speed: 0, steer: 0.3, spec: T.SPEC.pickup, seats: [] };
  const prevView = globalThis.window.__VIEW;
  globalThis.window.__VIEW = { get: () => 'fps' };
  T.V.driving = car; T.V.seat = 0;
  T.driveCam(0.016);
  const w = T.V.wheelGrp;
  ok(!!w && w.name === 'veh_wheel_vm', 'الدركسيون اتعمل');
  ok(w.visible === true, 'الدركسيون باين في العربية من جوه');
  /* سلوك مش رقم: بيلف عكس اتجاه الدركسيون، وبنسبة الزاوية — من غير ما نثبّت نسبة الترس */
  const rot1 = T.V.wheelSpin.rotation.z;
  ok(Math.abs(rot1) > 0.05 && Math.sign(rot1) === -Math.sign(car.steer), 'الدركسيون بيلف عكس اتجاه الدركسيون: ' + rot1.toFixed(2));
  car.steer = 0.6; T.driveCam(0.016);
  const rot2 = T.V.wheelSpin.rotation.z;
  ok(Math.abs(rot2 - rot1 * 2) < Math.abs(rot1) * 0.05, 'الدركسيون بيلف بنسبة الزاوية: ' + rot1.toFixed(2) + ' → ' + rot2.toFixed(2));
  car.steer = 0.3; T.driveCam(0.016);
  const bike = { x: 0, z: 0, y: 0, yaw: 0, speed: 0, steer: 0, spec: T.SPEC.motorbike, seats: [] };
  T.V.driving = bike; T.V.seat = 0;
  T.driveCam(0.016);
  ok(w.visible === false, 'مفيش دركسيون على الموتوسيكل');
  globalThis.window.__VIEW = { get: () => 'tps' };
  T.driveCam(0.016);
  ok(w.visible === false, 'الدركسيون بيختفي في وضع TPS');
  T.V.driving = null; T.driveCam(0.016);
  ok(w.visible === false, 'الدركسيون بيختفي لما تنزل');
  if (prevView) globalThis.window.__VIEW = prevView;
}
/* ---------- 552: لون اللون على عربية اللاعب بس ---------- */
{
  const mk = () => {
    const spec = T.SPEC.uaz_open;
    const src = T.PROC.uaz_open(spec);
    const built = T.buildModel(src, spec);
    return T.addVehicle(spec, { x: 0, z: 0, yaw: 0 }, built.root, built);
  };
  const a = mk(), b = mk();
  const bodyCol = (v) => { let g = null; v.mesh.traverse((o) => { if (o.isMesh && o.name === 'veh_body') g = o.geometry.attributes.color; }); return g ? [g.getX(0), g.getY(0), g.getZ(0)] : null; };
  const b0 = bodyCol(b);
  ok(T.repaintVehicle(a, 0xff0000) === true, 'إعادة الصبغ رجعت true');
  const a1 = bodyCol(a);
  ok(a1 && a1[0] > 0.8 && a1[1] < 0.2, 'العربية اللي ساكنها اتغيّر لونها: ' + JSON.stringify(a1));
  const b1 = bodyCol(b);
  ok(JSON.stringify(b0) === JSON.stringify(b1), 'عربية تانية من نفس النوع ما اتغيرتش');
  globalThis.window.__ECO = { vehiclePaint: () => 0x123456 };
  ok(T.paintOfPlayer() === 0x123456, 'لون اللاعب بيتقري من __ECO.vehiclePaint');
  globalThis.window.__ECO = { vehiclePaint: () => null };
  ok(T.paintOfPlayer() === null, 'لو مفيش لون مخصص مفيش صبغ');
  delete globalThis.window.__ECO;
  ok(T.paintOfPlayer() === null, 'لو __ECO مش موجود مفيش كراش');
}
/* ---------- 883: الضرب من العربية بيأذي الركاب ---------- */
{
  const { emit } = await import('../src/shared.js');
  const spec = T.SPEC.uaz_open;
  const built = T.buildModel(T.PROC.uaz_open(spec), spec);
  const v = T.addVehicle(spec, { x: 0, z: 0, yaw: 0 }, built.root, built);
  const bot = { hp: 40, alive: true, m: { visible: true } };
  v.occ[0] = 'player'; v.occ[1] = bot;
  T.V.driving = v; T.V.seat = 0;
  emit('player_shot', { from: 'player' });
  emit('player_shot', { from: 'player' });
  ok(bot.hp === 30, 'الراكب بياخد ضرر من الضرب جوّه العربية: ' + bot.hp);
  T.V.seat = 1;
  emit('player_shot', { from: 'player' });
  ok(bot.hp === 30, 'الراكب اللي مش سايق مكانش بيضرب، مفيش ضرر زيادة');
  T.V.seat = 0;
  const bikeSpec = T.SPEC.motorbike;
  const bikeBuilt = T.buildModel(T.PROC.motorbike(bikeSpec), bikeSpec);
  const bk = T.addVehicle(bikeSpec, { x: 0, z: 0, yaw: 0 }, bikeBuilt.root, bikeBuilt);
  const bot2 = { hp: 40, alive: true, m: { visible: true } };
  bk.occ[0] = 'player'; bk.occ[1] = bot2;
  T.V.driving = bk;
  emit('player_shot', { from: 'player' });
  ok(bot2.hp === 40, 'الموتوسيكل مفيش كابينة، مفيش ضرر للراكب');
  T.V.driving = null;
}
/* ---------- 99: الرمي من العربية ---------- */
{
  const spec = T.SPEC.uaz_open;
  const built = T.buildModel(T.PROC.uaz_open(spec), spec);
  const v = T.addVehicle(spec, { x: 0, z: 0, yaw: 0 }, built.root, built);
  T.V.driving = null;
  ok(T.fireRule('rifle').ok === true, 'على رجلك: أي سلاح');
  T.V.driving = v; T.V.seat = 1;
  ok(T.fireRule('rifle').ok === true && T.fireRule('rifle').driver === false, 'الراكب بيضرب بأي سلاح');
  T.V.seat = 0;
  ok(T.fireRule('pistol').ok === true, 'السواق بالمسدس: مسموح');
  ok(T.fireRule('rifle').ok === false, 'السواق بالبندقية: ممنوع');
  ok(T.fireRule('rifle').pistolOnly === true, 'القاعدة بتقول للسواق: مسدس بس');
  T.V.driving = null;
}
/* ---------- 649: عتاد الميكانيكي (إصلاح تدريجي) ---------- */
{
  const spec = T.SPEC.pickup;
  const built = T.buildModel(T.PROC.uaz_open(spec), spec);
  const v = T.addVehicle(spec, { x: 0, z: 0, yaw: 0 }, built.root, built);
  ok(v.kits === 2, 'العربية معاها ٢ أطقم إصلاح: ' + v.kits);
  ok(T.repairVehicle(v) === false, 'هيكل كامل: مفيش إصلاح ومفيش طقم بيتهدر');
  ok(v.kits === 2, 'الطقم ما اتصرفش على عربية سليمة');
  v.hp = Math.round(v.hpMax * 0.3);
  const before = v.hp;
  ok(T.repairVehicle(v) === true, 'بدء جلسة إصلاح على عربية متضررة');
  ok(v.kits === 1, 'الطقم اتصرف عند بدء الجلسة: ' + v.kits);
  ok(v.hp === before, 'الإصلاح مش فوري — الهيكل ما اتغيرش في نفس اللحظة');
  T.driveVehicle(v, 1.0, 0, 0);
  ok(v.hp > before, 'الهيكل بيرجع بالتدريج بعد ثانية: ' + before + ' → ' + Math.round(v.hp));
  ok(v.hp < v.hpMax, 'الإصلاح مش بيتم في ثانية واحدة');
  v.speed = 12;
  T.driveVehicle(v, 0.05, 0, 0);
  ok(!v.repairing, 'لو اتحركت، جلسة الإصلاح بتتلغي');
  v.speed = 0; v.hp = 1; v.kits = 0;
  ok(T.repairVehicle(v) === false, 'مفيش أطقم: مفيش إصلاح');
  v.speed = 20; v.kits = 2;
  ok(T.repairVehicle(v) === false, 'وانت ماشي بسرعة: مفيش إصلاح');
}
/* ---------- الفيزيكس الأساسية: التعجيل ---------- */
{
  const car = mk('pickup', 70, 70);
  car.yaw = 0;
  let sp40 = 0, sp80 = 0;
  for (let i = 0; i < 120; i++) {
    T.driveVehicle(car, 1 / 60, 1, 0);
    T.collide(car);
    if (i === 39) sp40 = car.speed;
    if (i === 79) sp80 = car.speed;
  }
  ok(sp40 > 4, 'بعد 0.67 ثانية السرعة > 4 م/ث: ' + sp40.toFixed(1));
  ok(sp80 > sp40 + 2, 'السرعة بتزيد مع الوقت: ' + sp40.toFixed(1) + ' → ' + sp80.toFixed(1));
  ok(car.speed > 12, 'بعد ثانيتين السرعة > 12 م/ث: ' + car.speed.toFixed(1));
  ok(car.z < 68, 'العربية اتحركت لقدام: z=' + car.z.toFixed(1));
}

/* ---------- التصادم على السرعة العالية: مفيش تخطّي للحيطة ---------- */
{
  const wall = { x: 0, z: -60, w: 10, d: 2, r: 0 };
  boxes.push(wall);
  const car = mk('pickup', 0, 0);
  car.yaw = 0;
  let maxSp = 0, minZ = 0;
  for (let i = 0; i < 600; i++) {
    T.driveVehicle(car, 1 / 60, 1, 0);
    T.collide(car);
    if (Math.abs(car.speed) > maxSp) maxSp = Math.abs(car.speed);
    if (car.z < minZ) minZ = car.z;
  }
  ok(maxSp > 14, 'وصلت سرعة عالية قبل الحيطة: ' + maxSp.toFixed(1) + ' م/ث');
  ok(minZ > -60, 'معدّتش الحيطة على 60 فريم/ث (أقرب z=' + minZ.toFixed(1) + ')');
  const car2 = mk('pickup', 0, 0);
  car2.yaw = 0;
  let minZ2 = 0;
  for (let i = 0; i < 60; i++) {
    T.driveVehicle(car2, 0.25, 1, 0);
    T.collide(car2);
    if (car2.z < minZ2) minZ2 = car2.z;
  }
  ok(minZ2 > -60, 'معدّتش الحيطة على 4 فريم/ث (أقرب z=' + minZ2.toFixed(1) + ')');
}

/* ---------- الراكب: بيبان على القريب وبيتخبى بعد ٤٠ متر ---------- */
{
  const car = mk('pickup', 10, 10);
  const pax = bots[0];
  pax.m.visible = true; pax.alive = true; pax.veh = car;
  car.occ[1] = pax;
  ctx.P.x = 10; ctx.P.z = 14;            // قريب
  registry.get('vehicles').update(1 / 60, 1000);
  ok(pax.m.visible === true, 'الراكب باين والعربية قريبة');
  const near = pax.m.position.clone();
  ok(Math.abs(near.x - car.x) < 3 && Math.abs(near.z - car.z) < 3, 'الراكب قاعد في مكانه جوّه العربية');
  ctx.P.x = 10; ctx.P.z = 200;           // بعيد
  registry.get('vehicles').update(1 / 60, 1001);
  ok(pax.m.visible === false && pax.m.userData.paxHidden === true, 'الراكب اتخبى بعد ٤٠ متر');
  ok(car.occ[1] === pax, 'الراكب البعيد فضل في الكرسي (متشالش بسبب الإخفاء)');
  ctx.P.x = 10; ctx.P.z = 14;
  registry.get('vehicles').update(1 / 60, 1002);
  ok(pax.m.visible === true && !pax.m.userData.paxHidden, 'رجعت قربت → الراكب بان تاني');
  car.occ[1] = null; pax.veh = null;
}

/* ---------- الوصول من الـregistry زي ما فريق الخرايط بينادي ---------- */
{
  const reg = registry.get('vehicles');
  ok(reg && typeof reg.parkedCarsMesh === 'function', 'registry.get("vehicles").parkedCarsMesh موجودة');
  ok(reg && typeof reg.parkedCarMesh === 'function', 'registry.get("vehicles").parkedCarMesh موجودة');
  const im = reg && reg.parkedCarsMesh([{ x: 1, z: 2, ry: 0 }, { x: 3, z: 4, ry: 1 }]);
  ok(!!im && im.isInstancedMesh && im.count === 2, 'النداء من الـregistry بيرجّع InstancedMesh بعدد صح');
  ok(!!(im && im.geometry && im.geometry.attributes.position && im.geometry.attributes.position.count > 0),
    'چيومتري العربية فيها رؤوس: ' + (im && im.geometry && im.geometry.attributes.position ? im.geometry.attributes.position.count : 'مفيش'));
  ok(im && im.frustumCulled === false, 'القص على الـfrustum مقفول (النسخ البعيدة عن الأصل متتشالش)');
}

/* ---------- العقد الجماعي: parkedCarsMesh(list) ---------- */
{
  const im = T.parkedCarsMesh([{ x: 10, z: 20, ry: 0.5 }, { x: -5, z: 8, ry: 0 }]);
  ok(!!im && im.isInstancedMesh, 'parkedCarsMesh بترجّع InstancedMesh');
  ok(im.count === 2, 'عدد النسخ = عدد المواقع: ' + (im && im.count));
  ok(T.parkedCarsMesh([]) === null, 'قايمة فاضية بترجّع null');
  ok(T.parkedCarsMesh(null) === null, 'null بترجّع null');
  let meshes = 0; im.traverse((o) => { if (o.isMesh) meshes++; });
  ok(meshes === 1, 'العربيات كلها ميش واحد: ' + meshes);
}

/* ---------- عقد parkedCarMesh مع فريق الخرايط ---------- */
{
  const m = T.parkedCarMesh(5, 7, 1.2);
  ok(!!m && m.isObject3D, 'parkedCarMesh بترجّع Object3D');
  ok(m.position.x === 5 && m.position.z === 7 && m.position.y === 0, 'العربية اتحطت على (5,7) والأرض 0');
  ok(Math.abs(m.rotation.y - 1.2) < 1e-6, 'الدوران اللي اتبعت اتطبق');
  let meshes = 0; m.traverse((o) => { if (o.isMesh) meshes++; });
  ok(meshes === 1, 'العربية المركونة ميش واحد بس (draw call واحد): ' + meshes);
  const m2 = T.parkedCarMesh(5, 7, 1.2);
  ok(m2.material === m.material, 'المادة مشتركة بين كل العربيات المركونة');
}

/* ---------- عربيات واقفة (parkedCarMesh موصولة بالعالم) ---------- */
{
  const n = T.placeParked();
  ok(n > 0, 'عربيات واقفة اتحطت في الخريطة: ' + n);
  let found = 0;
  T.V.ctx.scene.traverse((o) => { if (/^veh_parked_/.test(o.name || '')) found++; });
  ok(found === n, 'كل العربيات الواقفة موجودة في المشهد: ' + found);
  ok(T.placeParked() === n, 'التحطيم بيحصل مرة واحدة بس');
  let inside = 0;
  T.V.ctx.scene.traverse((o) => {
    if (!/^veh_parked_/.test(o.name || '')) return;
    for (const b of T.V.ctx.boxes) {
      if (Math.abs(o.position.x - b.x) < (b.w || 1) / 2 && Math.abs(o.position.z - b.z) < (b.d || 1) / 2) inside++;
    }
  });
  ok(inside === 0, 'مفيش عربية واقفة جوّه مبنى: ' + inside);
}
T.V.list.length = 0;
/* ---------- 112: الأرض الأساسية = أكبر سطح معلّم، والافتراضي رمل ---------- */
{
  const scene2 = new THREE.Scene();
  const saveScene = V.ctx.scene, saveKind = V.gkind;
  V.ctx.scene = scene2; V.gkind = null;
  const sandPlane = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), new THREE.MeshBasicMaterial());
  sandPlane.userData = { ground: true, kind: 'sand' }; scene2.add(sandPlane);
  const metalPlate = new THREE.Mesh(new THREE.BoxGeometry(2, 0.2, 2), new THREE.MeshBasicMaterial());
  metalPlate.userData = { ground: true, kind: 'metal' }; scene2.add(metalPlate);
  ok(T.surfAt(500, 500) === 'sand', 'أرض الخريطة الأساسية رمل مش قطعة معدن صغيرة: ' + T.surfAt(500, 500));
  V.gkind = null;
  const empty = new THREE.Scene();
  V.ctx.scene = empty;
  ok(T.surfAt(900, 900) === 'sand', 'مفيش أرض معلّمة → الافتراضي رمل: ' + T.surfAt(900, 900));
  V.ctx.scene = saveScene; V.gkind = saveKind;
}

/* ---------- أرقام المواصفات تتبع نص الاقتراح (666 · 667 · 668 · 672 · 108) ---------- */
{
  ok(T.SPEC.dacia.seats === 4, '666: داشيا ٤ كراسي — ' + T.SPEC.dacia.seats);
  ok(T.SPEC.mirado.seats === 4, '667: ميرادو ٤ كراسي — ' + T.SPEC.mirado.seats);
  ok(T.SPEC.van.seats === 6, '668: فان ٦ كراسي — ' + T.SPEC.van.seats);
  ok(T.SPEC.tukshai.seats === 3, '672: توكساي ٣ كراسي — ' + T.SPEC.tukshai.seats);
  const flying = ['glider', 'motorglider'];
  const ground = Object.keys(T.SPEC).filter((k) => flying.indexOf(k) < 0).map((k) => [k, T.SPEC[k].max]).sort((a, b) => b[1] - a[1]);
  ok(ground[0][0] === 'motorcycle', '108: الدراجة أسرع حاجة على الأرض — الأسرع ' + ground[0][0] + ' @' + ground[0][1]);
  ok(T.SPEC.mirado.max < T.SPEC.motorcycle.max, '108: الميرادو أبطأ من الدراجة — ' + T.SPEC.mirado.max + ' < ' + T.SPEC.motorcycle.max);
}

/* ---------- ضرر الرصاص على العربية بيتبع جدول الأسلحة الحقيقي ---------- */
{
  const { WEAPONS } = await import('../src/data.js');
  ok(T.shotDmgToCar('kar98k') >= 30, 'قناصة kar98k بتأذي العربية: ' + T.shotDmgToCar('kar98k'));
  ok(T.shotDmgToCar('m416') === 14, 'm416 زي ما هي: ' + T.shotDmgToCar('m416'));
  const weak = Object.keys(WEAPONS).filter((id) => T.shotDmgToCar(id) < 6);
  ok(weak.length === 0, 'كل سلاح في data.js بيأذي العربية (مفيش سلاح بيرجع صفر): ' + weak.join(','));
  ok(T.shotDmgToCar('zzz') === 10, 'سلاح مش معروف = افتراضي ١٠');
}

/* ---------- دريكسون ظاهر وبيتلف مع الطارة ---------- */
{
  V.list.length = 0;
  const v = mk('pickup', 600, 600);
  const w = v.mesh.getObjectByName('steer_wheel');
  ok(!!w, 'الدريكسون موجود في العربية');
  const before = w ? w.rotation.z : 0;
  v.steer = 0; T.driveVehicle(v, 0.05, 0, 1);
  const afterRight = w ? w.rotation.z : 0;
  T.driveVehicle(v, 0.05, 0, -1);
  const afterLeft = w ? w.rotation.z : 0;
  ok(afterRight !== before && afterLeft !== afterRight, 'الدريكسون بيتلف مع الطارة: ' + before.toFixed(3) + ' → ' + afterRight.toFixed(3) + ' → ' + afterLeft.toFixed(3));
}

/* ---------- برج الدبابة بيلف مع تصويب اللاعب ---------- */
{
  V.list.length = 0;
  const tankSpec = Object.assign({}, T.SPEC.tank);
  const tankRoot = T.PROC.tank(tankSpec);
  const t = T.addVehicle(tankSpec, { x: 700, z: 700, yaw: 0 }, tankRoot, { wheels: [] });
  scene.add(tankRoot); boxes.push(t.box);
  ok(!!t.turret, 'الدبابة فيها برج باسم turret');
  P.yaw = t.yaw + 0.5;
  T.driveVehicle(t, 0.05, 0, 0);
  const r1 = t.turret ? t.turret.rotation.y : 0;
  P.yaw = t.yaw - 0.8;
  T.driveVehicle(t, 0.05, 0, 0);
  const r2 = t.turret ? t.turret.rotation.y : 0;
  ok(Math.abs(r1 - 0.5) < 0.05 && Math.abs(r2 + 0.8) < 0.05, 'البرج بيتابع التصويب: ' + r1.toFixed(2) + ' / ' + r2.toFixed(2));
  P.yaw = 0;
}

console.log(fail ? '\n' + fail + ' FAILED' : '\nALL VEHICLE EXTRAS PASSED', '(' + pass + ' passed)');
process.exit(fail ? 1 : 0);
/* ---------- 552: لون اللون على عربية اللاعب بس ---------- */
{
  const mk = () => {
    const spec = T.SPEC.uaz_open;
    const src = T.PROC.uaz_open(spec);
    const built = T.buildModel(src, spec);
    return T.addVehicle(spec, { x: 0, z: 0, yaw: 0 }, built.root, built);
  };
  const a = mk(), b = mk();
  const bodyCol = (v) => { let g = null; v.mesh.traverse((o) => { if (o.isMesh && o.name === 'veh_body') g = o.geometry.attributes.color; }); return g ? [g.getX(0), g.getY(0), g.getZ(0)] : null; };
  const b0 = bodyCol(b);
  ok(T.repaintVehicle(a, 0xff0000) === true, 'إعادة الصبغ رجعت true');
  const a1 = bodyCol(a);
  ok(a1 && a1[0] > 0.8 && a1[1] < 0.2, 'العربية اللي ساكنها اتغيّر لونها: ' + JSON.stringify(a1));
  const b1 = bodyCol(b);
  ok(JSON.stringify(b0) === JSON.stringify(b1), 'عربية تانية من نفس النوع ما اتغيرتش');
  globalThis.window.__ECO = { vehiclePaint: () => 0x123456 };
  ok(T.paintOfPlayer() === 0x123456, 'لون اللاعب بيتقري من __ECO.vehiclePaint');
  globalThis.window.__ECO = { vehiclePaint: () => null };
  ok(T.paintOfPlayer() === null, 'لو مفيش لون مخصص مفيش صبغ');
  delete globalThis.window.__ECO;
  ok(T.paintOfPlayer() === null, 'لو __ECO مش موجود مفيش كراش');
}
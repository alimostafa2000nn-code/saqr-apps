// اختبار مشي حقيقي: من جوّه البيت لحد السطح بفيزيكس player.js — node tests/roofwalk.test.mjs
import * as THREE from 'three';
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);

const ctx2d = () => ({
  fillStyle: '', strokeStyle: '', lineWidth: 1, canvas: { width: 128, height: 128 },
  fillRect() { }, strokeRect() { }, clearRect() { }, beginPath() { }, moveTo() { }, lineTo() { },
  arc() { }, ellipse() { }, stroke() { }, fill() { }, setLineDash() { }, save() { }, restore() { }, translate() { }, rotate() { },
});
const mkEl = () => ({
  style: {}, width: 128, height: 128, children: [], textContent: '', innerHTML: '',
  appendChild() { }, addEventListener() { }, getContext: () => ctx2d(),
  getBoundingClientRect: () => ({ left: 0, top: 0, width: 128, height: 128 }), querySelector: () => mkEl(),
});
globalThis.document = {
  createElement: () => mkEl(), createElementNS: () => mkEl(),
  body: { appendChild() { } }, head: { appendChild() { } },
  getElementById: () => null, querySelector: () => null, addEventListener() { },
};
globalThis.window = globalThis;
globalThis.addEventListener = () => { };

let pass = 0, fail = 0, skipped = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const skip = (m) => { skipped++; console.log('SKIP', m); };

const { registry } = await import('../src/shared.js');
await import('../src/modules/interiors.js');
const { P, move } = await import('../src/modules/player.js');

const scene = new THREE.Scene();
const boxes = [];
for (let i = 0; i < 12; i++) boxes.push({ x: (i % 4) * 60 - 90, z: Math.floor(i / 4) * 60 - 60, w: 12, d: 12, r: 0, h: i === 5 ? 7.2 : 4, k: 'concrete' });
const worldMeshes = [];
for (let i = 0; i < 4; i++) { const mm = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2)); worldMeshes.push(mm); scene.add(mm); }
const ctx = { scene, boxes, worldMeshes, P, camera: new THREE.PerspectiveCamera(70, 1, .1, 500), renderer: null };
registry.get('interiors').init(ctx);
const I = globalThis.__INTER;
const house = I.info().dressedSpots.filter(b => b.h >= 5.2)[0];
ok(!!house, 'فيه بيت عالي متلبّس: ' + (house ? house.h + 'م' : 'لأ'));
if (house) {
  const { x, z, w, d, h } = house, r = house.r || 0;
  const midY = 3.3;                                  // منسوب الدور التاني (interiors: FLOOR_H)
  // المسار من خطوات السلم الحقيقية اللي الوحدة بنتها (مش أرقام مكتوبة في التست)
  const entries = (I.stairPath ? I.stairPath() : []).filter(q => Math.abs(q.cx - x) < 0.01 && Math.abs(q.cz - z) < 0.01);
  ok(entries.length >= 2, 'قلبات السلم مسجّلة للبيت العالي: ' + entries.length);
  const st = [].concat(...entries.map(e => e.steps));
  ok(st.length >= 16, 'عدد درجات السلم: ' + st.length);
  const nrm = (ax, az, bx, bz) => { const dx = ax - bx, dz = az - bz, L = Math.hypot(dx, dz) || 1; return [dx / L, dz / L]; };
  const [bx0, bz0] = nrm(st[0].x, st[0].z, st[1].x, st[1].z);      // اتجاه النزول (لتحت)
  const path = [['قبل أول درجة', [st[0].x + bx0 * 1.4, st[0].z + bz0 * 1.4]]];
  for (let i = 0; i < st.length; i++) path.push(['درجة ' + (i + 1), [st[i].x, st[i].z]]);
  const [fx0, fz0] = nrm(st[st.length - 1].x, st[st.length - 1].z, st[st.length - 2].x, st[st.length - 2].z);
  path.push(['على السطح', [st[st.length - 1].x + fx0 * 1.6, st[st.length - 1].z + fz0 * 1.6]]);
  P.x = path[0][1][0]; P.z = path[0][1][1]; P.y = 1.7; P.dead = 0; P.hp = 100; P.vy = 0;
  const keys = { KeyW: true };
  const env = { keys, boxes, BND: 400 };
  const log = [];
  let stuckAt = null;
  const trace = [];
  let maxFeet = 0;
  for (let i = 1; i < path.length; i++) {
    const [label, [tx, tz]] = path[i];
    let frames = 0, best = 1e9, noProg = 0;
    while (frames < 1400) {
      const dx = tx - P.x, dz = tz - P.z, dist = Math.hypot(dx, dz);
      if (dist < 0.3) break;
      P.yaw = Math.atan2(-dx, -dz);
      const yBefore = P.y;
      move(1 / 60, env);
      frames++;
      if (P.y - 1.7 > maxFeet) maxFeet = +(P.y - 1.7).toFixed(2);
      if (P.y < yBefore - 0.02) trace.push({ wp: label, f: frames, feet: +(P.y - 1.7).toFixed(2), from: +(yBefore - 1.7).toFixed(2), x: +P.x.toFixed(2), z: +P.z.toFixed(2), lx: +((P.x - x) * c - (P.z - z) * s).toFixed(2), lz: +((P.x - x) * s + (P.z - z) * c).toFixed(2) });
      if (dist < best - 0.01) { best = dist; noProg = 0; } else if (++noProg > 90) break;
    }
    const reached = Math.hypot(tx - P.x, tz - P.z) < 0.45;
    // أعلى سطح مشي تحت اللاعب دلوقتي (نفس منطق floorAt في player.js)
    let under = 0;
    for (const f of (globalThis.__FLOORS || [])) {
      if (f.y > P.y + 0.45) continue;
      const dx = P.x - f.x, dz = P.z - f.z, cc = Math.cos(f.r || 0), ss = Math.sin(f.r || 0);
      if (Math.abs(dx * cc - dz * ss) <= (f.w || 1) / 2 + 0.25 && Math.abs(dx * ss + dz * cc) <= (f.d || 1) / 2 + 0.25 && f.y > under) under = f.y;
    }
    log.push({ label, reached, y: +P.y.toFixed(2), under: +under.toFixed(2), dist: +Math.hypot(tx - P.x, tz - P.z).toFixed(2) });
    if (!reached && !stuckAt) {
      stuckAt = log[log.length - 1];
      // إيه اللي واقف قصاده؟ الصناديق الصلبة جوه 2.5م
      const near = [];
      for (const b of boxes) {
        const dd = Math.hypot(b.x - P.x, b.z - P.z);
        if (dd < 2.5) near.push({ dx: +(b.x - P.x).toFixed(2), dz: +(b.z - P.z).toFixed(2), w: b.w, d: b.d, h: b.h, k: b.k });
      }
      console.log('   محبوس قصاد', near.length, 'صندوق:', JSON.stringify(near.slice(0, 5)));
    }
  }
  for (const l of log) console.log('   ', l.reached ? 'وصل' : 'وقف', '·', l.label, '· y =', l.y, '· سطح تحته =', l.under, l.reached ? '' : '· بعيد ' + l.dist + 'م');
  console.log('   --- أول 8 لحظات نزول (محلي: lx,lz نسبة لمركز البيت) ---');
  for (const t of trace.slice(0, 8)) console.log('    ', t.wp, '· فريم', t.f, '· نزل من', t.from, 'لـ', t.feet, '· محلي', t.lx + ',' + t.lz);
  // TODO(player.js): الباج مقيس ومفتوح عند فريق البناء — اللاعب بيوصل 1.13م على سلم
  // منسوبه 3.6م، وبينزل 0.02-0.04 كل فريم وهو ماشي (الرفع في player.js:128 بيحصل بعد
  // الجاذبية). لما الإصلاح يوصل: شيل skip() وخلي ok() — التست لازم يعدّي وقتها.
  // اتشال الـskip بعد إصلاح player.js (0d5316e): الصعود بقى فوري بدل ١٩٪ كل فريم
  ok(maxFeet >= midY - 0.05, 'roofwalk: الطالب يوصل وسط الدور التاني (' + maxFeet.toFixed(2) + ' من ' + midY + ')');
  // اتصلح سلم السطح (أول درجة على منسوب الدور، فرق 0.41م < 0.45): اللاعب بيطلع السطح فعلًا
  ok(maxFeet >= h - 0.5, 'roofwalk: اللاعب بيطلع السطح (' + maxFeet.toFixed(2) + ' من ' + h + ')');
}
console.log(fail ? `ROOFWALK TESTS FAILED (${pass} passed, ${fail} failed, ${skipped} skipped)` : `ALL ROOFWALK TESTS PASSED (${pass} passed, ${skipped} skipped)`);
if (fail) process.exitCode = 1;

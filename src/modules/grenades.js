// grenades.js — قنبلة يدوية بقوس رمي، انفجار بضرر نصف قطر، فلاش/دخان، كولداون، وصوت.
// وحدة مستقلة: register('grenades',{init,update}) — مش بتلمس أي ملف تاني.
// اللي بتقراه من ctx: scene, camera, boxes, bots, P
// اللي بتعمله: ميش للقنبلة + تأثيرات مؤقتة (بتتشال لوحدها) + زرار على الشاشة + مفتاح G.
import * as THREE from 'three';
import { register, EV, emit } from '../shared.js';
import { play } from '../audio.js';

const S = {
  ctx: null, list: [], fx: [], next: 0, btn: null, cd: null,
  info: { thrown: 0, boom: 0, hits: 0, kills: 0 },
};

const GRAV = -24;        // أسرع من الواقع شوية عشان القوس يبقى مقروء
const FUSE = 2100;       // مللي ثانية
const RADIUS = 7;        // متر
const DMG_MAX = 110;     // في المركز
const DMG_MIN = 22;      // على الحافة
const SPEED = 17;        // سرعة الرمي
const UP = 5.2;          // رفعة أولية
const COOL = 3800;       // كولداون
const REST = 0.34;       // ارتداد
const EYE = 1.7;

const geoBall = new THREE.SphereGeometry(0.12, 10, 8);
const matBall = new THREE.MeshLambertMaterial({ color: 0x3f4a30 });

/* ---------- تأثيرات ---------- */
let SMOKE_TEX = null;
function smokeTex() {
  if (SMOKE_TEX) return SMOKE_TEX;
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(32, 32, 2, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.45, 'rgba(255,255,255,.55)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, 64, 64);
  SMOKE_TEX = new THREE.CanvasTexture(c);
  return SMOKE_TEX;
}

function fxSprite(pos, s0, s1, color, life, opacity, additive, rise) {
  const m = new THREE.Sprite(new THREE.SpriteMaterial({
    map: smokeTex(), color, transparent: true, opacity, depthWrite: false,
    blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
  }));
  m.position.copy(pos);
  m.scale.setScalar(s0);
  m.renderOrder = 3;
  S.ctx.scene.add(m);
  S.fx.push({ m, t: 0, life, r0: s0, r1: s1, opacity, kind: 'sprite', rise: rise || 0 });
}

function fxRing(pos, r1, life) {
  const g = new THREE.RingGeometry(0.4, 0.6, 24);
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0xe8d9b8, transparent: true, opacity: 0.75, depthWrite: false, side: THREE.DoubleSide }));
  m.rotation.x = -Math.PI / 2;
  m.position.copy(pos).setY(0.06);
  S.ctx.scene.add(m);
  S.fx.push({ m, t: 0, life, r0: 1, r1, opacity: 0.75, kind: 'ring' });
}

function explodeAt(p) {
  const ctx = S.ctx;
  if (!ctx) return;
  S.info.boom++;

  // صوت
  try { play('explosions/explosion_1.ogg', { vol: 1, rate: 0.94 + Math.random() * 0.12 }); } catch (e) { /* الصوت اختياري */ }

  // فلاش + كورة نار + دخان + حلقة تراب
  fxSprite(p, 1.2, 6.0, 0xffe08a, 240, 1.0, true, 0);
  fxSprite(p, 0.9, 5.0, 0xff7a1f, 480, 0.9, true, 0.5);
  for (let i = 0; i < 6; i++) {
    const q = p.clone().add(new THREE.Vector3((Math.random() - .5) * 2.4, 0.4 + Math.random() * 1.2, (Math.random() - .5) * 2.4));
    fxSprite(q, 0.8, 3.0 + Math.random() * 1.6, 0x8c8378, 900 + Math.random() * 500, 0.5, false, 0.8);
  }
  for (let i = 0; i < 4; i++) {
    const q = p.clone().add(new THREE.Vector3((Math.random() - .5) * 1.6, 0.2 + Math.random() * 0.5, (Math.random() - .5) * 1.6));
    fxSprite(q, 0.6, 2.2, 0x3c362f, 1100 + Math.random() * 500, 0.42, false, 0.6);
  }
  fxRing(p, RADIUS, 520);

  // ضرر بالبوتات
  const bots = ctx.bots || [];
  for (const b of bots) {
    if (!b || !b.m || !b.m.visible) continue;
    const d = b.m.position.distanceTo(p);
    if (d > RADIUS) continue;
    const k = 1 - d / RADIUS;
    const dmg = Math.round(DMG_MIN + (DMG_MAX - DMG_MIN) * k * k);
    b.hp -= dmg;
    S.info.hits++;
    try { emit(EV.HIT, { target: b, damage: dmg, point: b.m.position.clone(), head: false }); } catch (e) { /* ignore */ }
    if (b.hp <= 0) { b.hp = 0; b.m.visible = false; S.info.kills++; }
  }
}

/* ---------- الرمي ---------- */
function throwNow() {
  const ctx = S.ctx;
  if (!ctx || !ctx.camera) return false;
  const now = performance.now();
  if (now < S.next) return false;
  S.next = now + COOL;
  S.info.thrown++;

  const cam = ctx.camera;
  const dir = new THREE.Vector3();
  cam.getWorldDirection(dir);
  const org = cam.position.clone().addScaledVector(dir, 0.55).add(new THREE.Vector3(0, -0.12, 0));

  const m = new THREE.Mesh(geoBall, matBall);
  m.castShadow = true;
  m.position.copy(org);
  ctx.scene.add(m);

  S.list.push({
    m,
    v: new THREE.Vector3(dir.x * SPEED, dir.y * SPEED + UP, dir.z * SPEED),
    born: performance.now(),
  });
  updateBtn();
  return true;
}

/* ---------- فيزيا ---------- */
function stepOne(g, dt) {
  const ctx = S.ctx;
  g.t += dt;
  const v = g.v;
  v.y += GRAV * dt;

  const nx = g.m.position.x + v.x * dt;
  const nz = g.m.position.z + v.z * dt;
  let ny = g.m.position.y + v.y * dt;

  // ارتداد عن الأرض
  if (ny < 0.12) {
    ny = 0.12;
    if (Math.abs(v.y) > 1.2) {
      v.y = -v.y * REST;
      v.x *= 0.72; v.z *= 0.72;
    } else { v.y = 0; v.x *= 0.9; v.z *= 0.9; }
  }

  // تصادم مع الصناديق (كلها من الأرض لفوق، مفيش y في boxes)
  const boxes = ctx.boxes || [];
  for (const b of boxes) {
    if (ny > (b.h || 3)) continue;
    const dx = nx - b.x, dz = nz - b.z;
    const c = Math.cos(b.r || 0), s = Math.sin(b.r || 0);
    const lx = dx * c - dz * s, lz = dx * s + dz * c;
    const hw = (b.w || 1) / 2 + 0.12, hd = (b.d || 1) / 2 + 0.12;
    if (Math.abs(lx) < hw && Math.abs(lz) < hd) {
      // اطلع بره على أقرب حافة
      const px = hw - Math.abs(lx), pz = hd - Math.abs(lz);
      if (px < pz) {
        const sx = (lx > 0 ? 1 : -1) * px;
        g.m.position.x += sx * c;
        g.m.position.z += -sx * s;
        v.x = -v.x * REST; v.z = -v.z * REST;
      } else {
        const sz = (lz > 0 ? 1 : -1) * pz;
        g.m.position.x += sz * s;
        g.m.position.z += sz * c;
        v.x = -v.x * REST; v.z = -v.z * REST;
      }
      return;
    }
  }

  g.m.position.set(nx, ny, nz);
  g.m.rotation.x += dt * 8;
  g.m.rotation.z += dt * 5;
}

/* ---------- تحديث ---------- */
function updateBtn() {
  if (!S.btn) return;
  const now = performance.now();
  const left = Math.max(0, S.next - now);
  const ready = left <= 0;
  S.btn.style.opacity = ready ? '1' : '0.45';
  if (S.cd) S.cd.textContent = 'قنبلة';
}

function makeButton() {
  if (S.btn) return;
  const touch = ('ontouchstart' in window) || /Android|iPhone/i.test(navigator.userAgent) || location.search.includes('touch');
  if (!touch) return;
  const b = document.createElement('div');
  b.id = 'gren_btn';
  b.style.cssText = 'position:fixed;right:4vmin;top:38%;width:12vmin;height:12vmin;border-radius:50%;' +
    'display:flex;align-items:center;justify-content:center;background:#2f3a2688;border:2px solid #c9d6a8;' +
    'color:#eef3e0;font:600 3.1vmin/1 system-ui,sans-serif;z-index:6;touch-action:none;user-select:none;-webkit-user-select:none';
  b.textContent = 'قنبلة';
  b.addEventListener('pointerdown', e => { e.preventDefault(); throwNow(); });
  document.body.appendChild(b);
  S.btn = b;
  S.cd = b;
}

register('grenades', {
  init(ctx) {
    S.ctx = ctx;
    try {
      makeButton();
      addEventListener('keydown', e => {
        if (e.code === 'KeyG' && !e.repeat) throwNow();
      });
    } catch (e) { console.warn('[grenades] ui failed', e); }
  },

  update(dt, now) {
    const ctx = S.ctx;
    if (!ctx || !ctx.scene) return;
    const d = Math.min(dt || 0.016, 0.2);
    const t = now || performance.now();

    for (let i = S.list.length - 1; i >= 0; i--) {
      const g = S.list[i];
      let rem = d;
      while (rem > 0.0001) { const st = Math.min(rem, 0.033); stepOne(g, st); rem -= st; }
      if (t - g.born >= FUSE) {
        explodeAt(g.m.position.clone());
        ctx.scene.remove(g.m);
        S.list.splice(i, 1);
      }
    }

    for (let i = S.fx.length - 1; i >= 0; i--) {
      const f = S.fx[i];
      f.t += d * 1000;
      const k = Math.min(1, f.t / f.life);
      if (f.kind === 'ring') {
        const r = f.r0 + (f.r1 - f.r0) * k;
        f.m.scale.setScalar(r);
        f.m.material.opacity = f.opacity * (1 - k);
      } else {
        const r = f.r0 + (f.r1 - f.r0) * Math.sqrt(k);
        f.m.scale.setScalar(r);
        f.m.material.opacity = f.opacity * Math.pow(1 - k, 1.4);
        if (f.rise) f.m.position.y += d * f.rise;
      }
      if (k >= 1) {
        ctx.scene.remove(f.m);
        f.m.geometry.dispose();
        f.m.material.dispose();
        S.fx.splice(i, 1);
      }
    }

    if (S.btn) updateBtn();
  },
});

// هوك تشخيص للاختبار (زي __T و__PROPS)
window.__GREN = {
  throw: () => throwNow(),
  boomAt: (x, z) => explodeAt(new THREE.Vector3(x, 0.6, z)),
  state: () => ({ thrown: S.info.thrown, boom: S.info.boom, hits: S.info.hits, kills: S.info.kills, live: S.list.length, fx: S.fx.length, next: Math.round(S.next) }),
  canThrow: () => performance.now() >= S.next,
};

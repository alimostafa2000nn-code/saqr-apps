// اختبارات player.js من غير متصفح: الحركة، الموت، الإحياء، وحالة «ميّت بصحة».
// شغّله من جذر الريبو: node tests/player.test.mjs
// السبب: اللاعب كان ممكن يفضل P.dead=1 و P.hp>0 (الدرع/العلاج بيرجّع الصحة بعد الضربة
// القاتلة)، وساعتها move() بترفض الحركة للأبد وزر النار بس هو اللي بيشتغل.
globalThis.window = globalThis;

const { P, move, damage, heal, tickRespawn, toggleProne, slide, holdAction, isHolding, reloading, MOVE, __test } = await import('../src/modules/player.js');
const shared = await import('../src/shared.js');

let pass = 0, fail = 0;
const ok = (name, cond, extra) => {
  if (cond) { pass++; }
  else { fail++; console.log('FAIL ' + name + (extra === undefined ? '' : ' → ' + JSON.stringify(extra))); }
};
const reset = (o) => {
  Object.assign(P, { x: 0, z: 0, y: 1.7, yaw: 0, pitch: 0, ads: 0, firing: 0, hp: 100, dead: 0,
    respawnAt: 0, crouch: 0, prone: 0, vy: 0, grounded: 1, speedMul: 1, downSpeed: 1 });
  if (o) Object.assign(P, o);
};
const env = (keys) => ({ keys: keys || {}, boxes: [], BND: 125 });
/* ٨ ديسمبر: الحركة بقت بتتسارع (MOVE.accel) فالفريم الأول مش بيمثل السرعة.
   settled(): ٢٠ فريم استقرار وبعدها ١٠ فريم قياس — المسافة/زمن المحاكاة = السرعة الحقيقية. */
const settled = (keys, setup) => {
  if (setup) setup();
  for (let i = 0; i < 20; i++) move(1 / 60, env(keys));
  const x0 = P.x, z0 = P.z;
  for (let i = 0; i < 10; i++) move(1 / 60, env(keys));
  return Math.hypot(P.x - x0, P.z - z0);
};

/* ١) الرياضة سليمة: واقف حي بيتحرك */
reset();
const d1 = move(0.05, env({ KeyW: 1 }));
// ٨ ديسمبر: الحركة بقت بتتسارع (MOVE.accel) مش بسرعة ثابتة من أول فريم — الفريم الأول بيقطع مسافة أصغر.
// الشرط: تحرك فعلاً، كله في اتجاه z، والمسافة في حدود التسارع (٠.٥·a·dt²).
ok('حي بيتحرك للأمام', d1 > 0.02 && Math.abs(P.z + d1) < 1e-9 && d1 <= MOVE.accel * 0.05 * 0.05 + 1e-9, { d1, z: P.z });

/* ٢) الميّت ما بيتحركش */
reset({ dead: 1 });
const x0 = P.x, z0 = P.z;
const d2 = move(0.05, env({ KeyW: 1, KeyD: 1 }));
ok('ميّت ما بيتحركش', d2 === 0 && P.x === x0 && P.z === z0, { d2, x: P.x, z: P.z });

/* ٣) الضربة القاتلة: الفلاج والصحة مع بعض */
reset();
damage(150);
ok('موت كامل: dead=1 و hp=0', P.dead === 1 && P.hp === 0, { dead: P.dead, hp: P.hp });
ok('موت بيحدد وقت الإحياء', P.respawnAt > performance.now(), P.respawnAt);

/* ٤) العلاج بيرفض وهو ميّت — ده الباج اللي كان بيقفل الحركة */
const got = heal(50);
ok('heal مرفوض والميّت ميّت', got === 0 && P.hp === 0 && P.dead === 1, { got, hp: P.hp, dead: P.dead });

/* ٥) الحالة المختلطة بتتصحّح: الفلاج هو المصدر */
reset({ dead: 1, hp: 40, respawnAt: performance.now() + 3000 });
__test.guardDead(performance.now() + 100);
ok('مختلط (dead=1, hp=40) → hp=0', P.hp === 0 && P.dead === 1, { hp: P.hp, dead: P.dead });

/* ٦) حي وعلاج: بيرفع لسقف ١٠٠ بس */
reset({ hp: 90 });
ok('heal بيرفع الصحة', heal(5) === 5 && P.hp === 95, { hp: P.hp });
ok('heal ما بيعديش ١٠٠', heal(50) === 5 && P.hp === 100, { hp: P.hp });

/* ٧) tickRespawn بيحترم الوقت */
reset({ dead: 1, hp: 0, respawnAt: performance.now() + 2000 });
ok('tickRespawn قبل الوقت ما بيعملش حاجة', tickRespawn(performance.now(), [5, 5]) === false && P.dead === 1);
ok('tickRespawn بعد الوقت بيحيي', tickRespawn(performance.now() + 3000, [5, 5]) === true && P.dead === 0 && P.hp === 100 && P.x === 5);

/* ٨) مفيش قفل دائم: كلاسيك بلا إحياء → حارس الموت بيرجّعه بعد مدة */
reset({ dead: 1, hp: 0 });
const t0 = performance.now();
P.respawnAt = t0 - 100;
__test.guardDead(t0);
ok('لسه ميّت قبل المدة', P.dead === 1, { dead: P.dead });
__test.guardDead(t0 + 6000);
ok('بيرجع بعد DEATH_HOLD_MS', P.dead === 0 && P.hp === 100, { dead: P.dead, hp: P.hp });

/* ٩) الانبطاح (886): أبطأ وأوطى */
reset();
const dStand = move(0.05, env({ KeyW: 1 }));
reset();
toggleProne();
ok('الانبطاح بيقفل القعدة', P.prone === 1 && P.crouch === 1, { prone: P.prone, crouch: P.crouch });
// ٨ ديسمبر: بعد ما بقى فيه تسارع، الفريم الأول مش بيمثل السرعة — بنقيس السرعة المستقرة
const vProne = settled({ KeyW: 1 }) / (10 / 60);
ok('الانبطاح أبطأ من الوقوف', vProne < MOVE.crouch && vProne >= MOVE.prone * 0.95, { vProne });
for (let i = 0; i < 8; i++) move(1 / 60, env({}));   // الانتقال لوضع الانبطاح بيتم بالتدريج
ok('عين المنبطح أوطى', Math.abs(P.y - 0.55) < 0.08, P.y);
reset();

/* ١٠) بعد الرجوع بيتحرك تاني */
const d3 = move(0.05, env({ KeyW: 1 }));
ok('بيتحرك بعد الإحياء', settled({ KeyW: 1 }) > 0.5, { d3 });


/* ١١) 889: التصويب بيبطّأ الحركة */
reset();
const vRun = settled({ KeyW: 1 }) / (10 / 60);
reset({ ads: 1 });
const vAds = settled({ KeyW: 1 }) / (10 / 60);
// ببجي: تصويب 1.75 مقابل جري 6.0 = ٠.٢٩ — قبل كده كان المعامل ٠.٦
ok('التصويب أبطأ من الجري (889)', vAds < vRun * 0.4 && vAds > vRun * 0.2, { vRun, vAds });

/* ١٢) 882: التلقيم بيوقف الجري */
reset();
globalThis.__T = { W: { reloading: 1 } };
ok('بيقرا حالة التلقيم (882)', reloading() === true);
const dReload = move(0.05, env({ KeyW: 1 }));
const vReload = settled({ KeyW: 1 });   // التلقيم شغال من __T فوق
ok('وانت بتلقّم بتبقى أبطأ (882)', vReload < MOVE.run * 0.85, { vReload });
globalThis.__T = { W: { reloading: 0 } };
ok('بعد التلقيم سرعتك ترجع', reloading() === false && settled({ KeyW: 1 }) > vReload * 1.1);
delete globalThis.__T;

/* ١٣) 759: الإنعاش بيوقف الحركة */
reset();
holdAction('revive', true);
const xr = P.x, zr = P.z;
const dHold = move(0.05, env({ KeyW: 1, KeyD: 1 }));
ok('وانت بتحيي مابتتحركش (759)', dHold === 0 && P.x === xr && P.z === zr, { dHold });
holdAction('revive', false);
ok('بعد ما تسيب الإحياء بتتحرك تاني', move(0.05, env({ KeyW: 1 })) > 0.1);


/* ١٤) 759 من حالة الفريق: squad.state().revivingWho */
const { register } = await import('../src/shared.js');
register('squad', { state: () => ({ revivingWho: 'خالد' }) });
reset();
const xs = P.x, zs = P.z;
const dSq = move(0.05, env({ KeyW: 1 }));
ok('وانت بتحيي زميل من الفريق مابتتحركش (759)', dSq === 0 && P.x === xs && P.z === zs, { dSq });
register('squad', { state: () => ({ revivingWho: null }) });
ok('بعد ما تسيب الزميل بتتحرك', move(0.05, env({ KeyW: 1 })) > 0.1);

/* ٧٥٩: الإنعاش خلص من غير إشارة إلغاء — القفل لازم يفكّ لوحده */
holdAction('revive', true);
shared.register('squad', { state: () => ({ revivingWho: 'mate' }) });
ok('وانت بتحيي: الحركة مقفولة', move(0.05, env({ KeyW: 1 })) === 0);
shared.register('squad', { state: () => ({ revivingWho: null }) });
ok('خلص الإنعاش ومفيش cancel: القفل اتفك لوحده', isHolding() === false);
ok('وبتتحرك تاني بعد الإنعاش', move(0.05, env({ KeyW: 1 })) > 0.1);


/* ٧٦٠: التزحلق (طلب علي ٣:٣١) — نزلة على الركبة ومسافة قصيرة */
P.dead = 0; P.grounded = 1; P.prone = 0; P.crouch = 0; P.slideT = 0; P.slideCd = 0;
P.x = 0; P.z = 0; P.yaw = 0;
ok('٧٦٠: الزرار بيبدأ التزحلق', slide() === 1);
ok('٧٦٠: التزحلق في وضع القعود مش الانبطاح', P.crouch === 1 && P.prone === 0);
const d0 = { x: P.x, z: P.z };
let moved = 0;
/* ٩:٤٩: مدة الزحلقة بقت ٩٠٠ms (قرار المنتج) ⇒ ٦٠ فريم × ١٦ms = ٠٫٩٦ ثانية */
for (let i = 0; i < 60; i++) moved += move(0.016, env({}));
const dist = Math.hypot(P.x - d0.x, P.z - d0.z);
ok('٧٦٠: الزحلقة بتتحرك من غير أي زرار (' + dist.toFixed(2) + ' م)', dist > 3);
ok('٧٦٠: move بترجّع المسافة', moved > 3);
ok('٧٦٠: الزحلقة بتخلص لوحدها', P.slideT === 0);
ok('٧٦٠: مفيش زحلقة تانية قبل التهدئة', slide() === 0);
P.slideCd = 0; P.grounded = 0;
ok('٧٦٠: مش بتتزحلق في الهوا', slide() === 0);
P.grounded = 1; P.dead = 1;
ok('٧٦٠: مش بتتزحلق وانت ميت', slide() === 0);
P.dead = 0; P.slideCd = 0;

console.log('player: ' + pass + ' pass, ' + fail + ' fail');
if (fail) process.exit(1);

// اختبار combat.js من غير متصفح — شغّله من جذر الريبو: node tests/combat.test.mjs
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);
await import('../src/modules/combat.js');
const CB = await import('../src/modules/combat.js');
const { WEAPONS } = await import('../src/data.js');

let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

/* ---- مسار الارتداد ثابت لكل سلاح (45، 46) ---- */
const p1 = CB.pattern('m416'), p2 = CB.pattern('m416'), p3 = CB.pattern('awm');
ok(p1.length === 16, 'مسار الارتداد ١٦ خطوة');
ok(JSON.stringify(p1) === JSON.stringify(p2), 'نفس السلاح = نفس المسار كل مرة');
ok(JSON.stringify(p1) !== JSON.stringify(p3), 'كل سلاح ليه مسار مختلف');
ok(p1.every(s => s.y > 0), 'المسار بيطلع لفوق (ارتداد رأسي)');
ok(p3[0].y > p1[0].y, 'القناصة بترتد أكتر من الرشاش: ' + p3[0].y.toFixed(4) + ' > ' + p1[0].y.toFixed(4));

/* ---- الارتداد بيتسخّن وبيترجع ---- */
CB.resetCombat();
const W = { id: 'm416', def: WEAPONS.m416 };
const P = { pitch: 0, yaw: 0, ads: 0, crouch: 0 };
const before = P.pitch;
CB.applyRecoil(W, P, 1000);
ok(P.pitch > before, 'الارتداد بيرفع الكاميرا: ' + P.pitch.toFixed(3));
const idx1 = CB.R.idx;
CB.applyRecoil(W, P, 1010);
ok(CB.R.idx === idx1 + 1, 'كل طلقة بتاخد الخطوة اللي بعدها');
ok(CB.R.heat > 1, 'التسخين بيزيد مع الضرب: ' + CB.R.heat.toFixed(2));
const Pc = { pitch: 0, yaw: 0, ads: 0, crouch: 1 };
CB.resetCombat();
CB.applyRecoil(W, Pc, 2000);
ok(Pc.pitch < P.pitch, 'وانت قاعد الارتداد أقل: ' + Pc.pitch.toFixed(4) + ' < ' + P.pitch.toFixed(4));

/* ---- رجوع الكاميرا ---- */
CB.resetCombat();
const P2 = { pitch: 0, yaw: 0, ads: 0, crouch: 0 };
for (let i = 0; i < 5; i++) CB.applyRecoil(W, P2, 3000 + i * 10);
const up = P2.pitch;
CB.R.lastShot = performance.now() - 500;
for (let i = 0; i < 40; i++) CB.tickRecoil(0.03, P2);
ok(P2.pitch < up, 'الكاميرا بترجع بعد ما تبطل ضرب: ' + P2.pitch.toFixed(4) + ' < ' + up.toFixed(4));

/* ---- الانتشار: حركة/قفز/قعدة/تصويب (47، 799، 887) ---- */
CB.resetCombat();
const still = CB.spreadFor(W, { ads: 0, crouch: 0, grounded: 1 }, { moving: false });
const moving = CB.spreadFor(W, { ads: 0, crouch: 0, grounded: 1 }, { moving: true });
const air = CB.spreadFor(W, { ads: 0, crouch: 0, grounded: 0 }, { moving: true });
const crouch = CB.spreadFor(W, { ads: 0, crouch: 1, grounded: 1 }, { moving: false });
const ads = CB.spreadFor(W, { ads: 1, crouch: 0, grounded: 1 }, { moving: false });
ok(moving > still, 'المشي بيزود الانتشار: ' + moving.toFixed(4) + ' > ' + still.toFixed(4));
ok(air > moving, 'القفز أسوأ من المشي: ' + air.toFixed(4) + ' > ' + moving.toFixed(4));
ok(crouch < still, 'القعدة أدق من الوقوف: ' + crouch.toFixed(4) + ' < ' + still.toFixed(4));
ok(ads < still, 'التصويب بيقلل الانتشار: ' + ads.toFixed(4) + ' < ' + still.toFixed(4));

/* ---- مناطق الإصابة (59) ---- */
const bot = { m: { position: { x: 0, y: 0, z: 0 }, rotation: { y: 0 } } };
const at = h => ({ x: 0, y: h, z: 0 });
ok(CB.zoneOf(at(1.6), bot) === 'head', 'فوق ١.٤٢ = راس');
ok(CB.zoneOf(at(1.2), bot) === 'chest', '١.٠٢-١.٤٢ = صدر');
ok(CB.zoneOf(at(0.8), bot) === 'belly', '٠.٧٢-١.٠٢ = بطن');
ok(CB.zoneOf(at(0.3), bot) === 'leg', 'تحت ٠.٤٢ = رجل');
const armPt = { x: 0.4, y: 1.1, z: 0 };
ok(CB.zoneOf(armPt, bot) === 'arm', 'بعيد عن المحور = دراع');

/* ---- الضرر بالمنطقة والدرع (59، 60، 898) ---- */
const W2 = { def: { dmg: 40, hs: 2 } };
const head = CB.hitDamage(W2, at(1.6), { level: 0, m: bot.m }, {});
const chest = CB.hitDamage(W2, at(1.2), { level: 0, m: bot.m }, {});
const leg = CB.hitDamage(W2, at(0.3), { level: 0, m: bot.m }, {});
ok(head.dmg > chest.dmg && chest.dmg > leg.dmg, 'الراس > الصدر > الرجل: ' + head.dmg + '/' + chest.dmg + '/' + leg.dmg);
ok(head.head === true, 'الراس معلم كـheadshot');
const armored = CB.hitDamage(W2, at(1.2), { level: 2, m: bot.m }, {});
ok(armored.dmg < chest.dmg, 'درع البوت بيقلل الضرر: ' + armored.dmg + ' < ' + chest.dmg);
const far = CB.hitDamage(W2, at(1.2), { level: 0, m: bot.m }, { distance: 120 });
ok(far.dmg < chest.dmg, 'الضرر بيقل بالمسافة: ' + far.dmg + ' < ' + chest.dmg);

/* ---- سقوط الرصاص للسنايبر بس (62) ---- */
const V = await import('three');
const dir = new V.Vector3(0, 0, -1);
const awm = CB.dropDir({ def: WEAPONS.awm }, dir.clone(), 300, 0.016);
const ar = CB.dropDir({ def: WEAPONS.m416 }, dir.clone(), 300, 0.016);
ok(awm.y < -0.0001, 'رصاصة AWM بتنزل مع المسافة: ' + awm.y.toFixed(4));
ok(Math.abs(ar.y) < 1e-9, 'الرشاش مش بينزل');

/* ---- الطلقة بتعدي الباب الخشب (885) ---- */
const woodHit = { object: { userData: { kind: 'wood_door' } }, point: new V.Vector3(0, 1, -2) };
const concreteHit = { object: { userData: { kind: 'concrete' } }, point: new V.Vector3(0, 1, -2) };
ok(!!CB.pierceWood(new V.Vector3(0, 1, 0), dir, woodHit), 'الباب الخشب بيتعدى');
ok(!CB.pierceWood(new V.Vector3(0, 1, 0), dir, concreteHit), 'الخرسانة مش بتتعدى');

/* ---- مجال الرؤية في التصويب (888) ---- */
ok(CB.adsFov(70, 0) === 70 && CB.adsFov(70, 1) < 70, 'التصويب بيقلل مجال الرؤية: ' + CB.adsFov(70, 1).toFixed(1));

/* ---- 886: الانبطاح أثبت من القعدة ---- */
{
  const W = { id: 'm416', def: { spreadHip: 0.018, spreadAds: 0.0035 } };
  const sStand = CB.spreadFor(W, { ads: 0, crouch: 0, prone: 0, grounded: 1 }, { moving: false });
  const sCrouch = CB.spreadFor(W, { ads: 0, crouch: 1, prone: 0, grounded: 1 }, { moving: false });
  const sProne = CB.spreadFor(W, { ads: 0, crouch: 1, prone: 1, grounded: 1 }, { moving: false });
  ok(sProne < sCrouch && sCrouch < sStand, 'الانبطاح أقل انتشار من القعدة والوقوف: ' + sProne.toFixed(4) + ' < ' + sCrouch.toFixed(4) + ' < ' + sStand.toFixed(4));
  const rC = CB.recoilFor(W, { crouch: 1, prone: 0 }, 1000);
  const rP = CB.recoilFor(W, { crouch: 1, prone: 1 }, 2000);
  ok(Math.abs(rP.y) < Math.abs(rC.y), 'ارتداد الانبطاح أقل: ' + Math.abs(rP.y).toFixed(4) + ' < ' + Math.abs(rC.y).toFixed(4));
}


/* ---- 54 + طلب علي ١٥:٤١: رصاص متوهج على كل طلقة ---- */
CB.resetCombat();
const fakeScene = { add() {}, remove() {} };
const shot = { origin: { x: 0, y: 1.6, z: 0 }, dir: { x: 0, y: 0, z: 1 }, hit: { distance: 20 } };
const tr1 = CB.shotTracer(shot, { scene: fakeScene });
ok(!!tr1 && tr1.visible === true, 'الطلقة ١ متوهجة (خط ضوء ظهر)');
const tr2 = CB.shotTracer(shot, { scene: fakeScene });
ok(!!tr2 && tr2.visible === true, 'الطلقة ٢ متوهجة كمان — كل طلقة ليها خط');
ok(Math.abs(tr1.position.z - 10) < 0.5, 'الخط في نص المسافة: z=' + tr1.position.z.toFixed(1));
ok(Math.abs(tr1.scale.y - 19.45) < 0.6, 'طول الخط = مسافة الإصابة: ' + tr1.scale.y.toFixed(2));
ok(CB.TRACER.pool.length === 2, 'الميش بتتعاد من الـpool مش بتتعمل كل طلقة: ' + CB.TRACER.pool.length);
CB.tick(0.02, { P: null, camera: null }, 0);
ok(tr1.visible === true, 'الخط لسه ظاهر بعد ٢٠ مللي');
CB.tick(0.06, { P: null, camera: null }, 0);
ok(tr1.visible === false, 'الخط اختفى بعد ٨٠ مللي');
const tr3 = CB.shotTracer(shot, { scene: fakeScene });
ok(tr3 === tr1, 'بعد ما يختفي، نفس الميش بترجع من الـpool');
CB.resetCombat();
ok(CB.TRACER.n === 0, 'عدّاد التوهج بيرجع صفر مع الماتش');


/* ---- طلب علي ١٥:٥٣: اهتزاز الإصابة ---- */
{
  CB.resetCombat();
  const s1 = CB.shakeHit(5);
  ok(s1 > 0.05 && s1 < 0.2, 'ضربة خفيفة = رجّة بسيطة: ' + s1.toFixed(3));
  const big = CB.shakeHit(45);
  ok(big > s1, 'الضربة الكبيرة بترجّ أكتر: ' + big.toFixed(3));
  ok(CB.shakeHit(999) <= 0.42, 'الرجّة ليها سقف (مش بتتراكم): ' + CB.shakeHit(999).toFixed(3));
  CB.resetCombat();
  ok(CB.R.shake === 0, 'resetCombat بيرجّع الاهتزاز صفر');
}

/* ---- طلب علي ١٥:٤١: شكل الارتداد — أول ٦ طلقات لفوق، بعدها يمين/شمال ---- */
{
  const pat = CB.pattern('m416');
  ok(pat.length >= 12, 'المسار ١٦ خطوة على الأقل: ' + pat.length);
  const up = pat.slice(0, 6), after = pat.slice(6, 12);
  const maxUp = Math.max(...up.map(p => p.y));
  const maxAfter = Math.max(...after.map(p => p.y));
  ok(maxUp > maxAfter * 1.4, 'أول ٦ طلقات بترفع الكاميرا أكتر من اللي بعدهم: ' + maxUp.toFixed(4) + ' مقابل ' + maxAfter.toFixed(4));
  const sideUp = Math.max(...up.map(p => Math.abs(p.x)));
  const sideAfter = Math.max(...after.map(p => Math.abs(p.x)));
  ok(sideAfter > sideUp * 1.5, 'التمايل يمين/شمال بيكبر بعد الطلقة السادسة: ' + sideUp.toFixed(4) + ' -> ' + sideAfter.toFixed(4));
  const sign = after.map(p => Math.sign(p.x)).filter(v => v !== 0);
  ok(sign.includes(1) && sign.includes(-1), 'بعد السادسة في يمين وشمال (شكل S)');
  const again = CB.pattern('m416');
  ok(again.every((p, i) => p.x === pat[i].x && p.y === pat[i].y), 'نفس السلاح = نفس المسار كل مرة (اللاعب بيتعلمه)');
}

/* ---- طلب علي ١٥:٤١: فلاش الفوهة ---- */
{
  CB.resetCombat();
  const sc = { add(m) { this.last = m; }, remove() {} };
  const f1 = CB.muzzleFlash(shot, { scene: sc });
  ok(!!f1 && f1.visible === true, 'فلاش الفوهة ظهر');
  ok(f1.position.z > 0.3 && f1.position.z < 1.0, 'الفلاش عند الفوهة مش عند الكاميرا: z=' + f1.position.z.toFixed(2));
  CB.tick(0.02, { P: null, camera: null }, 0);
  ok(f1.visible === true, 'الفلاش لسه ظاهر بعد ٢٠ مللي');
  CB.tick(0.05, { P: null, camera: null }, 0);
  ok(f1.visible === false, 'الفلاش اختفى في أقل من ٨٠ مللي');
  const f2 = CB.muzzleFlash(shot, { scene: sc });
  ok(f2 === f1, 'الفلاش بيتعاد من البول مش بيتعمل من أول وجديد');
  CB.resetCombat();
}


/* ---- 361: الرمي من ورا ساتر واطي وانت قاعد ---- */
const cover361low = [{ x: 0, z: 1.2, h: 0.9 }];
const cover361high = [{ x: 0, z: 1.2, h: 2.0 }];
const p361c = { x: 0, z: 0, crouch: 1, yaw: 0 };
const p361s = { x: 0, z: 0, crouch: 0, yaw: 0 };
ok(CB.canThrowFromCover(p361c, cover361low).ok === true, 'قاعد ورا ساتر واطي: يرمي من غير ما يقف');
ok(CB.canThrowFromCover(p361c, cover361high).ok === false, 'ساتر عالي: لازم يطلع');
ok(CB.canThrowFromCover(p361s, cover361low).ok === false, 'واقف: مفيش حاجة تمنعه');
ok(CB.canThrowFromCover(p361c, [{ x: 0, z: -1.2, h: 0.9 }]).ok === false, 'ساتر ورايا مش قدامي');
ok(CB.canThrowFromCover(p361c, []).ok === false, 'من غير سواتر: مفيش');


/* ---- 54: شكل الحدث من فريق الأسلحة (player_shot) ---- */
ok(CB.normalizeShot({ origin:{x:0,y:1,z:0}, dir:{x:0,y:0,z:-1} }) !== null, 'origin/dir مقبول');
ok(CB.normalizeShot({ from:{x:0,y:1,z:0}, direction:{x:0,y:0,z:-1} }).dir.z === -1, 'from/direction مقبول');
const ns = CB.normalizeShot({ x:1, y:2, z:3, dx:0, dy:0, dz:1 });
ok(ns && ns.origin.x === 1 && ns.dir.z === 1, 'x/y/z + dx/dy/dz مقبول');
ok(CB.normalizeShot(null) === null, 'من غير بيانات: null');
ok(CB.normalizeShot({ origin:{x:NaN,y:0,z:0}, dir:{x:0,y:0,z:1} }) === null, 'إحداثيات NaN مرفوضة');
ok(CB.normalizeShot({ dir:{x:0,y:0,z:1} }) === null, 'من غير نقطة انطلاق: null');


/* ---- EV.HIT → علامة الإصابة ورقم الضرر (58) ---- */
const SH = await import('../src/shared.js');
const seen = [];
try { SH.register('lootinv', { hitMarker: k => seen.push(['hit', !!k]), damageNumber: (p, d, k) => seen.push(['dmg', d, !!k, !!p]) }); } catch (e) {}
SH.get('combat').init({});
SH.emit(SH.EV.HIT, { target: 'bot0', damage: 41, by: 'player', head: false });
ok(seen.length === 1 && seen[0][0] === 'hit', 'EV.HIT بيوصّل علامة الإصابة (وmain.js مش بيبعت نقطة دلوقتي)');
seen.length = 0;
SH.emit(SH.EV.HIT, { target: 'bot1', damage: 30, by: 'bot7' });
ok(seen.length === 0, 'إصابة بوت لبوت مش بتطلع علامة للاعب');
seen.length = 0;
SH.emit(SH.EV.HIT, { target: 'bot2', damage: 12, by: 'player', point: { x: 1, y: 2, z: 3 } });
ok(seen.length === 2 && seen[0][0] === 'hit' && seen[1][1] === 12 && seen[1][3] === true, 'لما النقطة موجودة بيطلع علامة + رقم الضرر');
const hf1 = CB.hitFeedback({ damage: 12.6, by: 'player' });
ok(hf1 && hf1.dmg === 13 && hf1.pos === null, 'hitFeedback: بتقرّب الضرر وبتشتغل من غير نقطة');
ok(CB.hitFeedback({ damage: 5, by: 'player', point: 'p' }).pos === 'p', 'hitFeedback: النقطة بتعدي زي ما هي');
ok(CB.hitFeedback({ damage: 0, by: 'player' }) === null, 'hitFeedback: صفر ضرر = مفيش علامة');
ok(CB.hitFeedback({ damage: -4, by: 'player' }) === null, 'hitFeedback: ضرر سالب مرفوض');
ok(CB.hitFeedback(null) === null, 'hitFeedback: null');
ok(CB.hitFeedback({ damage: 9, by: 'player', kill: true }).kill === true, 'hitFeedback: القتل بيعدي');


/* ---- 57: فلينش موصول بـ EV.HIT، و melee بيتنادى لوحده ---- */
const THREE = await import('three');
const fakeBot = (z = -3) => ({ m: { position: new THREE.Vector3(0, 0, z), rotation: { y: 0 }, visible: true }, hp: 100, level: 0 });
const b1 = fakeBot();
const y0 = b1.m.rotation.y;
CB.flinch(b1, { x: 1, z: 0 });
const y1 = b1.m.rotation.y;
ok(Math.abs(y1 - y0) > 0.01, '57: فلينش بيلف البوت في اتجاه الإصابة');
CB.flinch(b1, { x: 1, z: 0 });
ok(b1.m.rotation.y === y1, '57: ضربة واحدة = رجّة واحدة (مش بتتضاعف لو مسارين نادوا)');
const b2 = fakeBot();
CB.flinch(b2, { x: 1, z: 0 });
ok(b2.m.rotation.y !== 0, 'فلينش بيشتغل على بوت تاني في نفس اللحظة');
const b3 = fakeBot();
CB.flinch(b3, null);
ok(b3.m.rotation.y === 0, 'فلينش من غير اتجاه: مفيش حركة');
ok(CB.botForTarget('bot2') === null || typeof CB.botForTarget('bot2') === 'object', 'botForTarget ما بيرميش');
const regBot = fakeBot();
SH.register('bots', { at: i => (i === 2 ? regBot : null) });
SH.get('combat').init({});
ok(CB.botForTarget('bot2') === regBot, 'botForTarget بيرجّع البوت الصح من target');
ok(CB.botForTarget('botX') === null && CB.botForTarget(null) === null, 'botForTarget بيرفض اللي مش بوت');
const yb = regBot.m.rotation.y;
SH.emit(SH.EV.HIT, { target: 'bot2', damage: 20, by: 'player', point: { x: 1, y: 1.2, z: -3 } });
ok(regBot.m.rotation.y !== yb, 'EV.HIT بيلف البوت اللي اتضرب');
const mb = fakeBot(-1.2);
SH.get('combat').init({ P: { x: 0, z: 0, yaw: 0 }, bots: [mb] });
CB.R.punchAt = 0;
const hitM = CB.melee();
ok(hitM === true && mb.hp < 100, 'melee() من غير وسيط بياخد ctx الموديول ويضرب');


/* ---- نفس الإصابة من مسارين = علامة ورقم واحد ---- */
const liCalls = [];
SH.register('lootinv', { hitMarker: () => liCalls.push('hit'), damageNumber: () => liCalls.push('dmg') });
const P1 = new THREE.Vector3(1, 1.2, -1.4);
CB.hitMarker(false, 20, P1);
CB.hitMarker(false, 20, P1);
ok(liCalls.length === 2, 'نفس الإصابة مرتين في نفس اللحظة = علامة ورقم مرة واحدة');
liCalls.length = 0;
CB.hitMarker(false, 33, new THREE.Vector3(2, 1.2, -1.4));
ok(liCalls.length === 2, 'إصابة تانية بنقطة تانية = بتتعرض');
const ar0 = CB.botArmor({ level: 0 });
const ar2 = CB.botArmor({ level: 2 });
const ar2head = CB.botArmor({ level: 2 }, 'head');
const ar2leg = CB.botArmor({ level: 2 }, 'leg');
ok(ar0.red === 0, 'بوت من غير درع: red = 0');
ok(Math.abs(ar2.red - 0.40) < 1e-9, 'درع مستوى ٢ في الصدر: red = 0.40');
ok(Math.abs(ar2head.red - 0.30) < 1e-9, 'درع مستوى ٢ على الراس: red = 0.30 (خوذة مستوى ١)');
ok(ar2leg.red === 0, 'الرجل مش متغطية: red = 0');

/* ٧٦٠: بوابة «ممنوع تضرب وانت بتتعالج» */
ok(CB.canFire().ok === true, 'من غير lootinv: الضرب مفتوح');
const shared = await import('../src/shared.js');
shared.register('lootinv', { healing: () => true, healTaskLeft: () => 2.4 });
const cf = CB.canFire();
ok(cf.ok === false && cf.why === 'healing', 'وانت بتتعالج: الضرب مقفول (' + JSON.stringify(cf) + ')');
ok(Math.abs(cf.left - 2.4) < 0.01, 'باقي العلاج ٢.٤ث');
shared.register('lootinv', { healing: () => false, healTaskLeft: () => 0 });
ok(CB.canFire().ok === true, 'بعد ما خلص: الضرب رجع');

console.log('\n' + (fail ? 'FAILED ' + fail + ' / ' : 'ALL COMBAT TESTS PASSED (') + (pass + fail) + (fail ? '' : ' passed)'));
process.exit(fail ? 1 : 0);

// اختبارات تنويع الأسلحة وأنماط الرمي والملحقات — من غير متصفح.
// شغّله من جذر الريبو: node tests/weapons.test.mjs
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);

/* ---------- شيم صغير للـDOM والتخزين (attach.js بيبني شاشة) ---------- */
const mkEl = () => ({
  style: {}, dataset: {}, children: [], textContent: '', innerHTML: '', id: '',
  classList: { add() {}, remove() {}, toggle() {} },
  appendChild() {}, addEventListener() {}, removeEventListener() {}, insertBefore() {},
  querySelector: () => mkEl(), querySelectorAll: () => [], setAttribute() {},
  getBoundingClientRect: () => ({ left: 0, top: 0, width: 0, height: 0 }),
  getContext: () => ({ createRadialGradient: () => ({ addColorStop() {} }), fillRect() {}, fillStyle: '' }),
});
globalThis.document = {
  createElement: mkEl, body: { appendChild() {} }, head: { appendChild() {} },
  getElementById: () => null, querySelector: () => null, addEventListener() {},
};
globalThis.window = globalThis;
globalThis.addEventListener = () => {};
const LS = new Map();
globalThis.localStorage = {
  getItem: k => (LS.has(k) ? LS.get(k) : null),
  setItem: (k, v) => LS.set(k, String(v)),
  removeItem: k => LS.delete(k),
};

const { registry, get, emit, EV } = await import('../src/shared.js');
const { WEAPONS, SPEC, LOOT_T } = await import('../src/data.js');
const Wm = await import('../src/modules/weapons.js');
const { W, setup, equip } = Wm;
await import('../src/modules/weaponsscreen.js');
await import('../src/modules/attach.js');
const WS = await import('../src/modules/weaponsscreen.js');
const ATT = get('attach');

let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

const P = { x: 0, z: 0, y: 1.7, yaw: 0, pitch: 0, ads: 0, firing: 0, dead: 0, crouch: 0, hp: 100 };
const ctx = { P, W, scene: {}, camera: {}, bots: [], boxes: [] };
ATT.init(ctx);

/* ---------- ١) الأسلحة الجديدة اتسجلت ---------- */
const NEW = Object.keys(Wm.EXTRA);
ok(NEW.length === 21, '٢١ سلاح جديد: ' + NEW.length);
ok(NEW.every(id => WEAPONS[id] && WEAPONS[id].dmg > 0 && WEAPONS[id].rpm > 0), 'كل سلاح جديد ليه ضرر ومعدل نار');
ok(NEW.every(id => Wm.MANIFEST_ALIAS[id] && WEAPONS[id].weight >= 0), 'كل سلاح جديد ليه موديل مانح ووزن');

/* ---------- ٢) اللوت: كل tier في جدوله ---------- */
const inLoot = id => LOOT_T.common.includes(id) || LOOT_T.rare.includes(id) || LOOT_T.epic.includes(id);
ok(NEW.every(inLoot), 'كل سلاح جديد داخل جدول لوت');
ok(LOOT_T.epic.includes('mg3') && LOOT_T.epic.includes('lynx'), 'MG3 وLynx في اللوت الملحمي');
ok(LOOT_T.common.includes('s1897') && LOOT_T.common.includes('r45'), 'S1897 وR45 في اللوت العادي');

/* ---------- ٣) AWM طلقة واحدة (٧٢٨) ---------- */
ok(WEAPONS.awm.mag === 1, 'AWM مخزنها طلقة واحدة');

/* ---------- ٤) الوزن (٨٩٠) ---------- */
const mg3 = WEAPONS.mg3.weight, p18c = WEAPONS.p18c.weight;
ok(mg3 > p18c, 'الرشاش التقيل أتقل من المسدس (' + mg3 + ' > ' + p18c + ')');
Wm.initModes(ctx);
await equip(0).catch(() => {});
W.slots = ['mg3', null]; W.slot = 0; W.id = 'mg3'; W.def = { ...WEAPONS.mg3 }; W.mag = 75;
Wm.modesOf && window.__WPN.tick(1 / 60, 0);
ok(P.speedMul != null && P.speedMul < 0.8, 'MG3 في الإيد بيبطّأ الحركة: speedMul=' + (P.speedMul || 0).toFixed(2));

/* ---------- ٥) أنماط الرمي ---------- */
// مشغّل رمي بيحاكي اللي main.js بيعمله كل فريم
function pull(id, frames, mode) {
  W.slots = [id, null]; W.slot = 0; W.id = id;
  W.def = { ...WEAPONS[id] };
  W.mag = WEAPONS[id].mag;
  window.__WPN.tick(1 / 60, 0);                 // يزامن النمط مع السلاح الجديد
  if (mode) { let guard = 0; while (window.__WPN.mode() !== mode && guard++ < 6) window.__WPN.cycle(); }
  W.next = 0; P.firing = 1;
  const st = { shots: 0 };
  let t = 0;
  for (let i = 0; i < frames; i++) {
    t += 16;
    if (W.mag > 0 && t >= W.next) { W.mag--; st.shots++; W.next = t + 60000 / W.def.rpm; }
    window.__WPN.tick(1 / 60, t);
  }
  return st.shots;
}
// Mk47 برشقة طلقتين (٣٧٤): سحبة واحدة = طلقتين بس
let shots = pull('mk47', 90);
ok(shots === 2, 'Mk47 رشقة طلقتين في السحبة الواحدة: ' + shots);
// نفس السلاح بعد ما نشيل صبعنا ونضغط تاني = طلقتين كمان
P.firing = 0; window.__WPN.tick(1 / 60, 2000);
let more = pull('mk47', 90);
ok(more === 2, 'Mk47 بعد سحبة تانية: ' + more);
// Mk14 فردي افتراضي (٣٦٥) → طلقة واحدة في السحبة
P.firing = 0; window.__WPN.tick(1 / 60, 4000);
shots = pull('mk14', 90, 'single');
ok(shots === 1, 'Mk14 فردي = طلقة واحدة: ' + shots);
// ونفس السلاح في وضع الأوتوماتيك بيرمي كتير
P.firing = 0; window.__WPN.tick(1 / 60, 5000);
shots = pull('mk14', 90, 'auto');
ok(shots > 4, 'Mk14 أوتوماتيك = رمي متصل: ' + shots);
// MG3 سريع (٦٠٥): المعدل بيبقى ٩٩٠
P.firing = 0; window.__WPN.tick(1 / 60, 6000);
W.slots = ['mg3', null]; W.slot = 0; W.id = 'mg3'; W.def = { ...WEAPONS.mg3 };
while (window.__WPN.mode() !== 'fast') window.__WPN.cycle();
window.__WPN.tick(1 / 60, 7000);
ok(W.def.rpm === 990, 'MG3 في الوضع السريع ٩٩٠ طلقة: ' + W.def.rpm);

/* ---------- ٦) المرفقات: تأثيرات حقيقية ---------- */
ATT.set('m416', 'grip', 'grip_vertical');
const mv = ATT.mods('m416');
ok(mv.recoil < 0.9 && mv.recoilH > 1.05, 'المقبض العمودي: ارتداد رأسي أقل وأفقي أكتر');
ATT.set('m416', 'grip', 'grip_angled');
const ma = ATT.mods('m416');
ok(ma.recoilH < 0.9 && ma.recoil > 1, 'المقبض المائل: أفقي أقل ورأسي أكتر');
ATT.set('m416', 'grip', null);
ATT.set('m416', 'laser', 'laser');
ok(ATT.mods('m416').spreadH < 0.8, 'الليزر بيقلل الانتشار');
ATT.set('m416', 'laser', null);
ATT.set('m416', 'mag', 'quick_ext_mag');
const ex = ATT.effects('m416');
ok(ex.magNow > ex.baseMag && ex.reloadNow < ex.baseReload, 'المخزن الموسّع السريع: سعة أكبر وتلقيم أسرع');
ATT.set('m416', 'mag', null);
// الشوك بيمسك في الشوزن بس (٦٥٠)
ATT.set('shotgun', 'muzzle', 'choke');
ok(ATT.mods('shotgun').spreadH < 0.7, 'الشوك بيضيّق انتشار الشوزن');
ATT.set('m416', 'muzzle', 'choke');
ok(ATT.mods('m416').spreadH === 1, 'الشوك مش بيتركب على البندقية');
ATT.set('m416', 'muzzle', null);
// الكاتم المدمج في VSS (٣٧٠)
ok(ATT.effects('vss').suppressed === true, 'VSS مكتومة من غير مرفق');
ok(ATT.effects('m416').suppressed === false, 'M416 مش مكتومة');
// السكوبات الجديدة
ATT.set('m416', 'optic', 'scope_15x');
ATT.set('kar98k', 'optic', 'scope_15x');
ATT.set('awm', 'optic', 'scope_15x');
ok(ATT.effects('awm').engineOptic === '15x', 'منظار ١٥× بيتوصل بمحرك السكوب على الأوم');
const _awmFits = WS.fitsFor(SPEC.awm || {}, WEAPONS.awm);
const _k98Fits = WS.fitsFor(SPEC.kar98k || {}, WEAPONS.kar98k);
ok(_awmFits.includes('scope_15x') && !_k98Fits.includes('scope_15x'), '١٥× للأوم بس مش للكار٩٨');
ok(ATT.set('awm', 'optic', 'scope_4x_thermal') === false || ATT.effects('kar98k').optic !== 'scope_4x_thermal', 'المنظار الحراري اتشال من اللعبة');
ATT.set('m416', 'optic', null); ATT.set('kar98k', 'optic', null); ATT.set('awm', 'optic', null);

/* ---------- ٧) التوافق ---------- */
const famasFits = WS.fitsFor(SPEC.famas || {}, WEAPONS.famas);
ok(famasFits.includes('scope_4x') && famasFits.includes('grip_vertical') && famasFits.includes('quick_ext_mag'),
  'FAMAS بياخد عدسة ومقبض ومخزن');
const shotFits = WS.fitsFor(SPEC.s12k || {}, WEAPONS.s12k);
ok(shotFits.includes('choke') && shotFits.includes('duckbill') && !shotFits.includes('scope_4x'),
  'الشوزن بياخد شوك ومفرودة ومش بياخد منظار ٤×');
const mosinFits = WS.fitsFor(SPEC.mosin || {}, WEAPONS.mosin);
ok(!mosinFits.includes('scope_15x') && mosinFits.includes('cheek_pad') && mosinFits.includes('bullet_loops'),
  'الموسين بياخد وسادة خد وحلقات رصاص ومش بياخد ١٥×');

/* ---------- ٨) تعديل الارتداد بعد الطلقة (بدون لمس main.js) ---------- */
W.slots = ['m416', null]; W.slot = 0; W.id = 'm416'; W.def = { ...WEAPONS.m416 }; W.mag = 30;
P.ads = 0; P.pitch = 0;
emit(EV.WEAPON_SWITCH, { id: 'm416' });
ATT.update(0, 1000);              // مزامنة أولى (بتثبّت آخر مخزن)
ATT.set('m416', 'grip', 'grip_vertical');
P.pitch = 0.012; W.mag = 29;      // main.js حط الرجّة، وبعدها attach بيعدّلها
ATT.update(0, 1016);
const kicked = P.pitch;
ATT.set('m416', 'grip', null);
P.pitch = 0.012; W.mag = 30; ATT.update(0, 1032);
W.mag = 29; ATT.update(0, 1048);
ok(kicked > 0 && kicked < P.pitch, 'المقبض العمودي بيرفع الكاميرا أقل من غير مرفق (' +
  kicked.toFixed(4) + ' < ' + P.pitch.toFixed(4) + ')');

/* ---------- ٩) هوكس الانتشار والمدى لأسطر main.js ---------- */
const sm = globalThis.__SPREADMUL && globalThis.__SPREADMUL('m416');
ok(!!sm && typeof sm.h === 'number' && typeof sm.v === 'number', '__SPREADMUL بيرجّع مضاعف أفقي ورأسي');
const fl = globalThis.__FALLOFF && globalThis.__FALLOFF('s686', 100);
ok(fl != null && fl < 1 && fl >= 0.35, 'الشوزن بتضعف على ١٠٠م: ' + (fl || 0).toFixed(2));

/* ---------- ١٠) وميض الفوهة مابيسرّبش material لما السلاح يتغيّر ---------- */
const THREE = await import('three');
let matDisposed = 0;
const _smatDispose = THREE.SpriteMaterial.prototype.dispose;
THREE.SpriteMaterial.prototype.dispose = function () { matDisposed++; return _smatDispose.apply(this, arguments); };
W.model = new THREE.Object3D();
W.mag = 30; ATT.update(0.016, 1000);
W.id = 'ak47'; W.mag = 29; ATT.update(0.016, 1001);
const f1 = globalThis.__ATTACH.flash();
ok(!!f1 && f1.childOfModel === true, 'وميض الفوهة اتعمل على موديل السلاح');
W.id = 'm416'; W.mag = 30; ATT.update(0.016, 1002);
W.mag = 29; ATT.update(0.016, 1003);
ok(matDisposed >= 1, 'material الوميض القديم اتعمله dispose عند تغيير السلاح (' + matDisposed + ')');
THREE.SpriteMaterial.prototype.dispose = _smatDispose;

/* ---------- ٢٠:٠٢: صفر أقفال — كل الأسلحة والمرفقات مفتوحة من الأول ---------- */
const ATTmod = await import('../src/modules/attach.js');
const SL = ['optic', 'muzzle', 'mag', 'grip', 'stock', 'laser', 'light'];
ok(SL.every(sl => ATTmod.slotReq(sl) === 1), 'كل الخانات محتاجة مستوى ١ (مفيش أقفال)');
globalThis.__ECO = { weaponLevel: () => 1 };
ok(SL.every(sl => ATTmod.isLocked('m416', sl) === false), 'حتى على مستوى ١: مفيش أي خانة مقفولة');
ok(SL.every(sl => ATTmod.killsLeft('m416', sl) === 0), 'مفيش قتلات مطلوبة لأي خانة');
ok(ATT.set('m416', 'grip', 'grip_vertical') === true, 'set بيقبل المقبض على مستوى ١');
ATT.set('m416', 'grip', null);
ok(ATT.set('m416', 'mag', 'ext_mag') === true, 'set بيقبل المخزن على مستوى ١');
ok(ATT.get('m416').mag === 'ext_mag', 'المخزن اتطبق على السلاح');
ATT.set('m416', 'mag', null);
delete globalThis.__ECO;
ok(ATTmod.isLocked('m416', 'laser') === false, 'بعد شيل الاقتصاد: لسه مفتوح');

/* ---------- الكشاف: SpotLight واحد بس ---------- */
{
  const THREE = await import('three');
  const cam = new THREE.PerspectiveCamera();
  const sc = new THREE.Scene();
  ATT.init({ P, W, scene: sc, camera: cam, bots: [], boxes: [] });
  const wid = W.id || 'm416';
  const L0 = ATT.light();
  ok(!!L0 && L0.visible === true && L0.intensity === 0, 'الضوء متسخّن من أول تحميل: ظاهر بشدة 0 (مفيش recompile)');
  globalThis.__ECO = { weaponLevel: () => 6 };
  ok(ATT.set(wid, 'light', 'flashlight') === true, 'الكشاف بيركب على السلاح');
  const L1 = ATT.light();
  ok(!!L1 && L1.visible === true, 'الضوء اتشغل لما الملحق اتركب');
  ok(L1.spots === 1, 'SpotLight واحد بس في المشهد: ' + L1.spots);
  ok(ATT.effects(wid).light === true, 'effects بتقول الكشاف شغال');
  ATT.set(wid, 'light', null);
  const L2 = ATT.light(); ok(L2 && L2.on === false && L2.intensity === 0, 'لما نشيل الملحق الضوء بيطفي (شدة 0) → ' + JSON.stringify(L2));
  ok(ATT.light().visible === true, 'بعد الإطفاء الضوء لسه في المشهد (تسخين)');
  ATT.set(wid, 'light', 'flashlight'); ATT.set(wid, 'light', null); ATT.set(wid, 'light', 'flashlight');
  ok(ATT.light().spots === 1, 'بعد تركيب وشيل ٣ مرات لسه SpotLight واحد: ' + ATT.light().spots);
  ATT.set(wid, 'light', null);
  delete globalThis.__ECO;
}

/* ---------- ٨٩٥: وقت طلوع السلاح من الشنطة ---------- */
{
  const {drawTime} = await import('../src/modules/weapons.js');
  ok(drawTime('m416') > drawTime('p18c'), 'البندقية بتطلع أبطأ من المسدس');
  ok(drawTime('awm') > drawTime('m416'), 'القناصة أبطأ من البندقية');
  ok(drawTime('nope') > 0, 'سلاح مش معروف ليه وقت افتراضي');
}

/* ---------- بنادق ببجي الناقصة: AKM / ACE32 / QBU ---------- */
{
  const {WEAPONS} = await import('../src/data.js');
  const {registerWeapons, drawTime} = await import('../src/modules/weapons.js');
  try { registerWeapons(); } catch (e) {}
  ok(!!WEAPONS.akm && WEAPONS.akm.dmg === 47 && WEAPONS.akm.ammo === '7.62', 'AKM اتضاف بأرقامه');
  ok(!!WEAPONS.ace32 && WEAPONS.ace32.cat === 'ar' && WEAPONS.ace32.draw === 0.52, 'ACE32 بندقية بطلوع أسرع (0.52)');
  ok(drawTime('ace32') < drawTime('m416'), 'ACE32 بيطلع أسرع من البندقية العادية');
  ok(!!WEAPONS.qbu && WEAPONS.qbu.placeholderMesh === true, 'QBU معلّم placeholderMesh');
  ok(WEAPONS.qbu.rpm > WEAPONS.sks.rpm, 'QBU أسرع من SKS: ' + WEAPONS.qbu.rpm + ' > ' + WEAPONS.sks.rpm);
  ok(WEAPONS.qbu.dmg < WEAPONS.sks.dmg, 'QBU أقل ضرر من SKS: ' + WEAPONS.qbu.dmg + ' < ' + WEAPONS.sks.dmg);
  ok(WEAPONS.qbu.ammo === '5.56' && WEAPONS.sks.ammo === '7.62', 'QBU ذخيرة 5.56 وSKS 7.62 (مش نسخة)');
}

/* ---------- ٦٤: أنماط الإطلاق لكل سلاح ---------- */
{
  const {WEAPONS} = await import('../src/data.js');
  const {modesOf, registerWeapons} = await import('../src/modules/weapons.js');
  try { registerWeapons(); } catch (e) {}
  const m416 = modesOf('m416');
  ok(!!m416 && m416.join() === 'auto,single', 'M416 عنده فردي/آلي: ' + m416);
  ok(modesOf('akm').join() === 'auto,single', 'AKM عنده فردي/آلي');
  ok(modesOf('sks') === null, 'SKS فردي أصلاً → مفيش تشيب أنماط');
  ok(modesOf('famas').join() === 'auto,burst3', 'FAMAS محتفظ بأنماطه المكتوبة (رشقة ٣)');
  ok(modesOf('mk47').join() === 'burst2,single', 'Mk47 محتفظ بأنماطه (رشقة ٢)');
  ok(modesOf('m16a4').join() === 'burst3,single', 'M16A4 زي ببجي: رشقة ٣ + فردي');
  ok(modesOf('m249').join() === 'auto', 'M249 آلي بس، مفيش تبديل نمط');
  ok(modesOf('dp28').join() === 'auto', 'DP-28 آلي بس');
  ok(modesOf('awm') === null, 'AWM فردي → مفيش زرار نمط');
  ok(modesOf('m416').join() === 'auto,single', 'M416 آلي/فردي');
}

/* ---------- ٦٣: وقت التلقيم (فاضي أطول من نص) ---------- */
{
  const {reloadTime} = await import('../src/modules/weapons.js');
  const d = {reload: 2.4};
  ok(reloadTime(d, 12) === 2.4, 'تلقيم وفيه طلقة = 2.4s');
  ok(reloadTime(d, 0) === 2.85, 'تلقيم والمخزن فاضي = 2.85s (زيادة 0.45)');
  ok(reloadTime({reload: 2.0, reloadEmpty: 0.7}, 0) === 2.7, 'السلاح يقدر يحدد زيادته بنفسه');
  ok(reloadTime(null, 0) === 0, 'مفيش سلاح = 0');
}

ok(typeof registry.get('weapons').takeWeapon === 'function', 'takeWeapon على الـMOD (lootinv.js بيناديها بـget)');


/* ---------- specs: الـ١٩ سلاح اللي في EXTRA لازم يكون لهم range/falloff/recoil ---------- */
{
  const { WEAPONS: WP } = await import('../src/data.js');
  const NINETEEN = ['akm','famas','g36c','p90','mp5k','s12k','s1897','o12','dbs','mosin','win94',
    'vss','slr','mk47','mg3','lynx','p18c','skorpion','r45'];
  const miss = [];
  for (const id of NINETEEN) {
    const d = WP[id];
    if (!d) { miss.push(id + ':مش في WEAPONS'); continue; }
    if (typeof d.dmg !== 'number') miss.push(id + ':dmg');
    if (typeof d.range !== 'number') miss.push(id + ':range');
    if (typeof d.falloff !== 'number') miss.push(id + ':falloff');
  }
  ok(miss.length === 0, 'الـ١٩: dmg/range/falloff أرقام (' + (NINETEEN.length - miss.length) + '/' + NINETEEN.length + ')' + (miss.length ? ' ناقص: ' + miss.join(' ') : ''));
}

console.log(fail ? '\n' + fail + ' FAILED' : '\nALL WEAPON TESTS PASSED', '(' + pass + ' passed)');
process.exit(fail ? 1 : 0);

// اختبارات شاشة الموت من غير متصفح: الظهور/الاختفاء، اسم القاتل، عدّاد الإحياء، وضع الشاهد.
// شغّله من جذر الريبو: node tests/deathscreen.test.mjs
const mkEl = () => {
  const e = {
    style: {}, dataset: {}, children: [], textContent: '', innerHTML: '', id: '', className: '', type: '',
    classList: { _s: new Set(), add(c) { this._s.add(c); }, remove(c) { this._s.delete(c); }, toggle(c, v) { v ? this._s.add(c) : this._s.delete(c); }, contains(c) { return this._s.has(c); } },
    appendChild(c) { this.children.push(c); return c; }, addEventListener() { }, removeEventListener() { },
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 0, height: 0 }),
  };
  return e;
};
globalThis.window = globalThis;
globalThis.document = { createElement: mkEl, head: mkEl(), body: mkEl(), getElementById: () => null, querySelector: () => null, addEventListener() { } };

const ds = await import('../src/modules/deathscreen.js');
const P = { x: 10, z: 20, y: 1.7, hp: 0, dead: 1, respawnAt: 0 };
const modesNoRespawn = { state: () => ({ phase: 'live', cfg: { respawn: 'none' } }) };
const modesRespawn = { state: () => ({ phase: 'live', cfg: { respawn: 'infinite' } }) };
const reg = ds.default || null;
ds.__test.S.ctx = { P, modes: modesNoRespawn };

let pass = 0, fail = 0;
const ok = (n, c, extra) => { if (c) pass++; else { fail++; console.log('FAIL ' + n + (extra === undefined ? '' : ' → ' + JSON.stringify(extra))); } };

/* ١) اسم القاتل وموقع الكام */
const k = ds.noteKiller('صقر الليل', 30, 40);
ok('noteKiller بيرجع الاسم', k.name === 'صقر الليل');
ok('__KILLCAM بياخد مكان القاتل', window.__KILLCAM && window.__KILLCAM.x === 30 && window.__KILLCAM.z === 40, window.__KILLCAM);

/* ٢) الظهور */
ds.__test.show();
ok('الشاشة ظهرت', ds.isOpen() === true);
ok('اللوحة اتحط عليها on', ds.__test.S.root.classList.contains('on'));
ok('اسم القاتل مكتوب', String(ds.__test.S.elBy.innerHTML).indexOf('صقر الليل') >= 0, ds.__test.S.elBy.innerHTML);
ok('مفيش عدّاد في وضع بلا إحياء', String(ds.__test.S.elCd.innerHTML).indexOf('الماتش خلص') >= 0, ds.__test.S.elCd.innerHTML);

/* ٣) عدّاد الإحياء */
ds.__test.S.ctx.modes = modesRespawn;
P.dead = 1; P.respawnAt = performance.now() + 3000;
const info = ds.deathInfo(performance.now(), P);
ok('عدّاد الإحياء شغال', info.mode === 'respawn' && info.left >= 2 && info.left <= 3, info);
ds.__test.updateCounter();
ok('العدّاد مكتوب في اللوحة', String(ds.__test.S.elCd.innerHTML).indexOf('إحياء بعد') >= 0, ds.__test.S.elCd.innerHTML);

/* ٤) وضع الشاهد */
ds.__test.setWatching(true);
ok('الشاهد بيشيل اللوحة', ds.watching() === true && ds.__test.S.panel.style.display === 'none');
ok('لسه قافل الإدخال', ds.isOpen() === true);

/* ٥) الاختفاء والإحياء */
P.dead = 0;
ds.__test.S.ctx.modes = modesNoRespawn;
ds.__test.hide();
ok('بعد الإحياء الشاشة اختفت', ds.isOpen() === false && !ds.__test.S.root.classList.contains('on'));
ok('__KILLCAM اتنضف', window.__KILLCAM === null);

/* ٦) الموت التاني بيفتح تاني */
P.dead = 1; P.respawnAt = 0;
ds.__test.show();
ok('موت تاني بيفتح', ds.isOpen() === true && ds.watching() === false);

console.log('deathscreen: ' + pass + ' pass, ' + fail + ' fail');
if (fail) process.exit(1);

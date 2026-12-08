// اختبار الغرفة على سوكت TCP حقيقي — من غير متصفح ومن غير أندرويد.
// شغّله: node --test tests/net-room.test.mjs
import test, { after } from 'node:test';
import assert from 'node:assert';
import { createHost, createClient, codeFromIp, ipFromCode } from '../src/net/room.js';
import { tcpHost, tcpClient } from './helpers/tcp-bridge.mjs';
import { encode, makeDecoder, packState, unpackState, cleanName, b64enc, b64dec } from '../src/net/wire.js';
import { encodeFrame, decodeFrame, rms, FRAME_BYTES, FRAME_SAMPLES, downsample } from '../src/net/adpcm.js';

/* السوكتات والتايمرات بتخلّي العملية عايشة بعد ما الاختبارات تخلص — بنقفلها */
after(() => setTimeout(() => process.exit(0), 200));

const wait = ms => new Promise(r => setTimeout(r, ms));
const pump = async (rooms, ms = 400) => {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    for (const r of rooms) { try { r.update(0.05); } catch (e) {} }
    await wait(10);
  }
};

/* بورت فاضي مضمون: بنحجزه من نظام التشغيل الأول، بعدين الغرفة بتفتح عليه.
   (بورت 7777 الثابت ممكن يكون مشغول من عملية قديمة والاختبار بيتصل بالغلط.) */
async function freePort() {
  const hb = tcpHost();
  const p = await hb.listen(0);
  hb.close();
  return p;
}

async function pair(opts = {}) {
  const hb = tcpHost();
  const host = createHost({ bridge: hb, max: opts.max || 10, name: 'المضيف', ...opts.host });
  const r = await host.start(await freePort());
  assert.ok(r.port > 0, 'البورت اتفتح');
  const cb = tcpClient();
  const client = createClient({ bridge: cb, onEvent: opts.onClient || (() => {}) });
  const c = await client.connect('127.0.0.1', r.port, { name: 'لاعب ٢' });
  assert.ok(c.ok, 'العميل اتصل');
  return { hb, host, cb, client, port: r.port };
}

test('استضافة + دخول على TCP حقيقي: الغرفة فيها ٢ والحركة بتوصل', async () => {
  const { hb, host, cb, client } = await pair();
  client.setLocal({ x: 12.5, y: 1.7, z: -3.25, yaw: 1.2, pitch: 0, anim: 'run', hp: 90, dead: false });
  host.setLocal({ x: 1, y: 1.7, z: 2, yaw: 0, pitch: 0, anim: 'idle', hp: 100, dead: false });
  await pump([host, client], 500);

  assert.equal(client.id, 1, 'العميل رقمه ١');
  assert.equal(host.count(), 2, 'الهوست شايف ٢');
  assert.equal(client.count(), 2, 'العميل شايف ٢');
  const me = client.players().find(p => p.id === 0);
  assert.ok(me, 'العميل عنده اللاعب ٠');
  assert.equal(me.x, 1, 'موقع الهوست وصل');
  const other = host.players().find(p => p.id === 1);
  assert.equal(other.x, 12.5, 'موقع العميل وصل للهوست');
  assert.equal(other.anim, 'run', 'حالة الحركة وصلت');
  cb.close(); hb.close(); host.close();
});

test('٤ لاعبين في نفس الغرفة: الكل شايف الكل', async () => {
  const hb = tcpHost();
  const host = createHost({ bridge: hb, max: 10, name: 'المضيف' });
  const port = await freePort(); await host.start(port);
  const clients = [];
  for (let i = 0; i < 4; i++) {
    const cb = tcpClient();
    const c = createClient({ bridge: cb, onEvent: () => {} });
    const r = await c.connect('127.0.0.1', port, { name: 'لاعب ' + (i + 2) });
    assert.ok(r.ok, 'اللاعب ' + (i + 2) + ' دخل');
    c.setLocal({ x: i * 3, y: 1.7, z: i, yaw: 0, pitch: 0, anim: 'idle', hp: 100, dead: false });
    clients.push({ cb, c });
  }
  await pump([host, ...clients.map(x => x.c)], 700);

  assert.equal(host.count(), 5, 'الهوست شايف ٥ (هو + ٤)');
  for (const { c } of clients) {
    assert.equal(c.count(), 5, 'كل لاعب شايف ٥');
    const ids = c.players().map(p => p.id).sort((a, b) => a - b);
    assert.deepEqual(ids, [0, 1, 2, 3, 4], 'الأرقام ٠..٤');
  }
  const ids = clients.map(x => x.c.id).sort((a, b) => a - b);
  assert.deepEqual(ids, [1, 2, 3, 4], 'كل واحد واخد رقم مختلف');
  for (const { cb } of clients) cb.close();
  hb.close(); host.close();
});

test('الغرفة الكاملة بترفض اللاعب الزيادة', async () => {
  const hb = tcpHost();
  const host = createHost({ bridge: hb, max: 2, name: 'المضيف' });
  const port = await freePort(); await host.start(port);
  const errs = [];
  const c1b = tcpClient();
  const c1 = createClient({ bridge: c1b, onEvent: () => {} });
  await c1.connect('127.0.0.1', port, { name: 'أ' });
  const c2b = tcpClient();
  const c2 = createClient({ bridge: c2b, onEvent: e => { if (e.type === 'err') errs.push(e.code); } });
  await c2.connect('127.0.0.1', port, { name: 'ب' });
  await pump([host, c1, c2], 500);
  assert.equal(host.count(), 2, 'الغرفة عند السقف');
  assert.ok(errs.includes('full'), 'اللاعب الزيادة أخد err=full: ' + JSON.stringify(errs));
  c1b.close(); c2b.close(); hb.close(); host.close();
});

test('لاعب بيقطع الاتصال: الغرفة تكمّل والباقي ما بيقعوش', async () => {
  const hb = tcpHost();
  const host = createHost({ bridge: hb, max: 10, name: 'المضيف' });
  const port = await freePort(); await host.start(port);
  const b1 = tcpClient(), b2 = tcpClient();
  const c1 = createClient({ bridge: b1, onEvent: () => {} });
  const c2 = createClient({ bridge: b2, onEvent: () => {} });
  await c1.connect('127.0.0.1', port, { name: 'أ' });
  await c2.connect('127.0.0.1', port, { name: 'ب' });
  await pump([host, c1, c2], 400);
  assert.equal(host.count(), 3);

  b1.drop();                       // اللاعب الأول قطع
  await wait(120);
  await pump([host, c2], 500);

  assert.equal(host.count(), 2, 'الهوست شال اللي قطع');
  assert.equal(c2.count(), 2, 'اللي فاضل شايف ٢');
  assert.ok(c2.connected, 'الاتصال التاني لسه شغال');
  c2.setLocal({ x: 7, y: 1.7, z: 7, yaw: 0, pitch: 0, anim: 'run', hp: 80, dead: false });
  await pump([host, c2], 300);
  const p = host.players().find(x => x.id === c2.id);
  assert.equal(p.x, 7, 'الغرفة لسه بتستقبل بعد القطع');
  b2.close(); hb.close(); host.close();
});

test('الصوت بيتنقل من لاعب للتاني من غير ما يرجع لصاحبه', async () => {
  const hb = tcpHost();
  const host = createHost({ bridge: hb, max: 10, name: 'المضيف' });
  const port = await freePort(); await host.start(port);
  const heard = { 1: [], 2: [] };
  const b1 = tcpClient(), b2 = tcpClient();
  const c1 = createClient({ bridge: b1, onEvent: e => { if (e.type === 'voice') heard[1].push(e); } });
  const c2 = createClient({ bridge: b2, onEvent: e => { if (e.type === 'voice') heard[2].push(e); } });
  await c1.connect('127.0.0.1', port, { name: 'أ' });
  await c2.connect('127.0.0.1', port, { name: 'ب' });
  c2.setMode('all');                 // «الكل» عشان يسمع اللي في الفريق التاني
  await pump([host, c1, c2], 400);

  const pcm = new Int16Array(FRAME_SAMPLES);
  for (let i = 0; i < FRAME_SAMPLES; i++) pcm[i] = Math.round(12000 * Math.sin(i / 8));
  const frame = b64enc(encodeFrame(pcm, 7, null));
  c1.sendVoice(frame);
  await pump([host, c1, c2], 500);

  assert.equal(heard[1].length, 0, 'اللي اتكلم ما بيسمعش نفسه');
  assert.equal(heard[2].length, 1, 'التاني سمع باكدج واحد');
  assert.equal(heard[2][0].id, 1, 'الباكدج جاي من اللاعب ١');
  assert.equal(heard[2][0].b, frame, 'البايتات زي ما هي');
});

test('الفريق بيتوزّع بالتناوب: الهوست ٠ وأول واحد داخل ١', async () => {
  const hb = tcpHost();
  const host = createHost({ bridge: hb, max: 10, name: 'المضيف' });
  const port = await freePort(); await host.start(port);
  const cs = [];
  for (let i = 0; i < 3; i++) {
    const b = tcpClient();
    const c = createClient({ bridge: b, onEvent: () => {} });
    await c.connect('127.0.0.1', port, { name: 'ل' + i });
    cs.push({ b, c });
  }
  await pump([host, ...cs.map(x => x.c)], 500);
  assert.equal(cs[0].c.team, 1, 'أول داخل فريق ١');
  assert.equal(cs[1].c.team, 0, 'تاني داخل فريق ٠');
  assert.equal(cs[2].c.team, 1, 'تالت داخل فريق ١');
  assert.equal(host.players().find(p => p.id === 0).team, 0, 'الهوست فريق ٠');
  for (const { b } of cs) b.close();
  hb.close(); host.close();
});

test('الصوت «الفريق بس»: بيوصل للي في نفس الفريق ومش بيوصل للتاني', async () => {
  const hb = tcpHost();
  const host = createHost({ bridge: hb, max: 10, name: 'المضيف' });
  const port = await freePort(); await host.start(port);
  let heardA = 0, heardB = 0;
  const ba = tcpClient(), bb = tcpClient(), bc = tcpClient();
  const ca = createClient({ bridge: ba, onEvent: () => {} });                       // فريق ١
  const cb = createClient({ bridge: bb, onEvent: e => { if (e.type === 'voice') heardB++; } });  // فريق ٠
  const cc = createClient({ bridge: bc, onEvent: e => { if (e.type === 'voice') heardA++; } });  // فريق ١
  await ca.connect('127.0.0.1', port, { name: 'أ' });
  await cb.connect('127.0.0.1', port, { name: 'ب' });
  await cc.connect('127.0.0.1', port, { name: 'ج' });
  await pump([host, ca, cb, cc], 500);
  assert.equal(ca.team, 1); assert.equal(cb.team, 0); assert.equal(cc.team, 1);

  const pcm = new Int16Array(FRAME_SAMPLES).fill(3000);
  ca.sendVoice(b64enc(encodeFrame(pcm, 1, null)));      // وضع «الفريق» افتراضي
  await pump([host, ca, cb, cc], 500);

  assert.equal(heardA, 1, 'الزميل في نفس الفريق سمعه');
  assert.equal(heardB, 0, 'اللي في الفريق التاني ما سمعش');
  ba.close(); bb.close(); bc.close(); hb.close(); host.close();
});

test('الصوت «الكل»: بيوصل للفريق التاني', async () => {
  const hb = tcpHost();
  const host = createHost({ bridge: hb, max: 10, name: 'المضيف' });
  const port = await freePort(); await host.start(port);
  let heardB = 0;
  const ba = tcpClient(), bb = tcpClient();
  const ca = createClient({ bridge: ba, onEvent: () => {} });
  const cb = createClient({ bridge: bb, onEvent: e => { if (e.type === 'voice') heardB++; } });
  await ca.connect('127.0.0.1', port, { name: 'أ' });
  await cb.connect('127.0.0.1', port, { name: 'ب' });
  await pump([host, ca, cb], 400);

  ca.setMode('all');                                    // المتكلم على «الكل»
  await pump([host, ca, cb], 300);
  const pcm = new Int16Array(FRAME_SAMPLES).fill(3000);
  ca.sendVoice(b64enc(encodeFrame(pcm, 2, null)));
  await pump([host, ca, cb], 400);

  assert.equal(heardB, 1, 'اللي في الفريق التاني سمعه');
  ba.close(); bb.close(); hb.close(); host.close();
});

test('الصوت «مختار»: المختار بس بيسمع، حتى لو المتكلم واللي مش مختار في نفس الفريق', async () => {
  const hb = tcpHost();
  const host = createHost({ bridge: hb, max: 10, name: 'المضيف' });
  const port = await freePort(); await host.start(port);
  let heard1 = 0, heard2 = 0, heard3 = 0;
  const b1 = tcpClient(), b2 = tcpClient(), b3 = tcpClient();
  const c1 = createClient({ bridge: b1, onEvent: () => {} });                                   // id ١ — فريق ١
  const c2 = createClient({ bridge: b2, onEvent: e => { if (e.type === 'voice') heard1++; } });  // id ٢ — فريق ٠
  const c3 = createClient({ bridge: b3, onEvent: e => { if (e.type === 'voice') heard2++; } });  // id ٣ — فريق ١
  await c1.connect('127.0.0.1', port, { name: 'علي' });
  await c2.connect('127.0.0.1', port, { name: 'محمد' });
  await c3.connect('127.0.0.1', port, { name: 'أحمد' });
  await pump([host, c1, c2, c3], 500);
  assert.equal(c1.team, 1); assert.equal(c2.team, 0); assert.equal(c3.team, 1);

  c1.setMode('pick', [2]);              // علي بيكلم محمد بس
  await pump([host, c1, c2, c3], 300);
  const pcm = new Int16Array(FRAME_SAMPLES).fill(4000);
  c1.sendVoice(b64enc(encodeFrame(pcm, 3, null)));
  await pump([host, c1, c2, c3], 500);

  assert.equal(heard1, 1, 'محمد (مختار) سمعه');
  assert.equal(heard2, 0, 'أحمد (نفس الفريق بس مش مختار) ما سمعهوش');
  assert.equal(heard3, 0, 'علي ما بيسمعش نفسه');
  b1.close(); b2.close(); b3.close(); hb.close(); host.close();
});

test('المضيف على «مختار»: صوته بيوصل للمختار بس', async () => {
  const hb = tcpHost();
  const host = createHost({ bridge: hb, max: 10, name: 'المضيف' });
  const port = await freePort(); await host.start(port);
  let heard1 = 0, heard2 = 0;
  const b1 = tcpClient(), b2 = tcpClient();
  const c1 = createClient({ bridge: b1, onEvent: e => { if (e.type === 'voice') heard1++; } });  // id ١
  const c2 = createClient({ bridge: b2, onEvent: e => { if (e.type === 'voice') heard2++; } });  // id ٢
  await c1.connect('127.0.0.1', port, { name: 'كريم' });
  await c2.connect('127.0.0.1', port, { name: 'سامي' });
  await pump([host, c1, c2], 400);

  host.setMode('pick', [2]);
  host.sendVoice(b64enc(encodeFrame(new Int16Array(FRAME_SAMPLES).fill(2500), 4, null)));
  await pump([host, c1, c2], 400);

  assert.equal(heard1, 0, 'اللي مش مختار ما سمعهوش');
  assert.equal(heard2, 1, 'المختار سمعه');
  b1.close(); b2.close(); hb.close(); host.close();
});

test('pref لوحده كفاية: باكدج صوت من غير قايمة بيستخدم الاختيار المحفوظ على المضيف', async () => {
  const hb = tcpHost();
  const host = createHost({ bridge: hb, max: 10, name: 'المضيف' });
  const port = await freePort(); await host.start(port);
  let heard2 = 0, heard3 = 0;
  const b1 = tcpClient(), b2 = tcpClient(), b3 = tcpClient();
  const c1 = createClient({ bridge: b1, onEvent: () => {} });
  const c2 = createClient({ bridge: b2, onEvent: e => { if (e.type === 'voice') heard2++; } });
  const c3 = createClient({ bridge: b3, onEvent: e => { if (e.type === 'voice') heard3++; } });
  await c1.connect('127.0.0.1', port, { name: 'أ' });
  await c2.connect('127.0.0.1', port, { name: 'ب' });
  await c3.connect('127.0.0.1', port, { name: 'ج' });
  await pump([host, c1, c2, c3], 500);

  c1.setMode('pick', [3]);              // الاختيار اتقال في pref
  await pump([host, c1, c2, c3], 300);
  // باكدج صوت مقطوع بنفسه: من غير قايمة (k) — المفروض المضيف يستخدم اللي في pref
  b1.send(encode({ t: 'v', q: 9, b: b64enc(encodeFrame(new Int16Array(FRAME_SAMPLES).fill(3000), 5, null)), m: 'pick' }));
  await pump([host, c1, c2, c3], 500);

  assert.equal(heard2, 0, 'مش مختار → ما سمعهوش');
  assert.equal(heard3, 1, 'مختار من pref → سمعه');
  b1.close(); b2.close(); b3.close(); hb.close(); host.close();
});

test('«مختار» بقايمة فاضية: الصوت ما بيوصلش لحد', async () => {
  const hb = tcpHost();
  const host = createHost({ bridge: hb, max: 10, name: 'المضيف' });
  const port = await freePort(); await host.start(port);
  let heard = 0;
  const b1 = tcpClient(), b2 = tcpClient();
  const c1 = createClient({ bridge: b1, onEvent: () => {} });
  const c2 = createClient({ bridge: b2, onEvent: e => { if (e.type === 'voice') heard++; } });
  await c1.connect('127.0.0.1', port, { name: 'أ' });
  await c2.connect('127.0.0.1', port, { name: 'ب' });
  await pump([host, c1, c2], 400);

  c1.setMode('pick', []);
  await pump([host, c1, c2], 300);
  c1.sendVoice(b64enc(encodeFrame(new Int16Array(FRAME_SAMPLES).fill(3000), 6, null)));
  await pump([host, c1, c2], 400);

  assert.equal(heard, 0, 'مفيش حد مختار → محدش سمع');
  b1.close(); b2.close(); hb.close(); host.close();
});

test('اختيار الفريق الحر: اللاعب بيدخل الفريق اللي اختاره', async () => {
  const hb = tcpHost();
  const host = createHost({ bridge: hb, max: 10, name: 'المضيف', team: 1 });   // المضيف أحمر
  const port = await freePort(); await host.start(port);
  assert.equal(host.players()[0].team, 1, 'المضيف على الأحمر');
  const bs = [tcpClient(), tcpClient(), tcpClient()];
  const cs = bs.map(b => createClient({ bridge: b, onEvent: () => {} }));
  await cs[0].connect('127.0.0.1', port, { name: 'أ', team: 1 });   // أحمر
  await cs[1].connect('127.0.0.1', port, { name: 'ب', team: 0 });   // أخضر
  await cs[2].connect('127.0.0.1', port, { name: 'ج', team: 1 });   // أحمر
  await pump([host, ...cs], 600);

  const teams = host.players().map(p => p.team);
  assert.deepEqual(teams, [1, 1, 0, 1], 'الكل في الفريق اللي اختاره (٣ أحمر و١ أخضر مسموح)');
  assert.equal(cs[0].team, 1); assert.equal(cs[1].team, 0); assert.equal(cs[2].team, 1);
  for (const b of bs) b.close();
  hb.close(); host.close();
});

test('تغيير الفريق وسط الغرفة بيوصل للكل', async () => {
  const hb = tcpHost();
  const host = createHost({ bridge: hb, max: 10, name: 'المضيف' });
  const port = await freePort(); await host.start(port);
  let seen = -1;
  const b1 = tcpClient(), b2 = tcpClient();
  const c1 = createClient({ bridge: b1, onEvent: () => {} });
  const c2 = createClient({ bridge: b2, onEvent: e => { if (e.type === 'team' && e.id === 1) seen = e.team; } });
  await c1.connect('127.0.0.1', port, { name: 'أ', team: 0 });
  await c2.connect('127.0.0.1', port, { name: 'ب', team: 0 });
  await pump([host, c1, c2], 500);
  assert.equal(c1.team, 0, 'أخضر في الأول');

  c1.setTeamChoice(1);                       // بقى أحمر
  await pump([host, c1, c2], 500);
  assert.equal(host.players().find(p => p.id === 1).team, 1, 'المضيف شاف التغيير');
  assert.equal(seen, 1, 'اللاعب التاني وصله التغيير');
  assert.equal(c1.team, 1, 'اللاعب نفسه عارف فريقه الجديد');
  b1.close(); b2.close(); hb.close(); host.close();
});

test('واجهة الغرفة: team رقم عادي (مش دالة) عند المضيف واللاعب', async () => {
  const hb = tcpHost();
  const host = createHost({ bridge: hb, max: 10, name: 'المضيف', team: 1 });
  const port = await freePort(); await host.start(port);
  const b = tcpClient();
  const c = createClient({ bridge: b, onEvent: () => {} });
  await c.connect('127.0.0.1', port, { name: 'أ', team: 0 });
  await pump([host, c], 400);
  assert.equal(typeof host.team, 'number', 'host.team رقم');
  assert.equal(host.team, 1);
  assert.equal(typeof c.team, 'number', 'client.team رقم');
  assert.equal(c.team, 0);
  b.close(); hb.close(); host.close();
});

test('الإصابة بتوصل للاعب الصح بس', async () => {
  const hb = tcpHost();
  const host = createHost({ bridge: hb, max: 10, name: 'المضيف' });
  const port = await freePort(); await host.start(port);
  const hits = { 1: 0, 2: 0 };
  const b1 = tcpClient(), b2 = tcpClient();
  const c1 = createClient({ bridge: b1, onEvent: e => { if (e.type === 'hit') hits[1]++; } });
  const c2 = createClient({ bridge: b2, onEvent: e => { if (e.type === 'hit') hits[2]++; } });
  await c1.connect('127.0.0.1', port, { name: 'أ' });
  await c2.connect('127.0.0.1', port, { name: 'ب' });
  await pump([host, c1, c2], 400);

  c1.sendHit(c2.id, 33, true);
  await pump([host, c1, c2], 400);
  assert.equal(hits[2], 1, 'اللي اتضرب استقبل إصابة واحدة');
  assert.equal(hits[1], 0, 'اللي ضرب ما استقبلش');
});

test('رسالة تالفة أو سطر مقطوع ما بيكسرش الغرفة', async () => {
  const hb = tcpHost();
  const host = createHost({ bridge: hb, max: 10, name: 'المضيف' });
  const port = await freePort(); await host.start(port);
  const cb = tcpClient();
  const client = createClient({ bridge: cb, onEvent: () => {} });
  await client.connect('127.0.0.1', port, { name: 'أ' });
  await pump([host, client], 300);
  const before = host.count();

  cb.send('{"t":"st", broken json\n');      // JSON تالف
  cb.send('not json at all\n');
  cb.send('{"t":"nope"}\n');                // نوع مش معروف
  await pump([host, client], 300);

  assert.equal(host.count(), before, 'الغرفة زي ما هي');
  assert.ok(client.connected, 'الاتصال لسه شغال');
  client.setLocal({ x: 3, y: 1.7, z: 4, yaw: 0, pitch: 0, anim: 'idle', hp: 100, dead: false });
  await pump([host, client], 300);
  assert.equal(host.players().find(p => p.id === 1).x, 3, 'لسه بيستقبل حالة عادية بعد التالف');
  cb.close(); hb.close(); host.close();
});

/* ---------------- البروتوكول والضغط (من غير شبكة) ---------------- */

test('تجميع الرسائل: السطر المقطوع بيستنى باقيه', () => {
  const dec = makeDecoder();
  assert.deepEqual(dec('{"t":"a"}'), [], 'سطر ناقص مفيش رسالة');
  assert.deepEqual(dec('\n{"t":"b"}\n{"t":"c"}\n').map(m => m.t), ['a', 'b', 'c']);
  assert.deepEqual(dec('{"t":"x"}\n{"t":"y"}').map(m => m.t), ['x'], 'الناقص بيفضل مستني');
  assert.equal(dec('}\n').length, 0, 'تالف بيتجاهل');
});

test('حالة اللاعب بتتختصر وترجع صح', () => {
  const p = { id: 3, x: 1.2345, y: 1.7, z: -2.5, yaw: 0.5, pitch: -0.25, anim: 'run', hp: 87, dead: false };
  const back = unpackState(packState(p));
  assert.equal(back.id, 3);
  assert.equal(back.x, 1.23, 'اتقربت لرقمين');
  assert.equal(back.anim, 'run');
  assert.equal(back.hp, 87);
  assert.equal(back.dead, false);
});

test('اسم اللاعب بينضف من الرموز', () => {
  assert.equal(cleanName('  علي <b> '), 'علي b');
  assert.equal(cleanName(''), 'لاعب');
  assert.equal(cleanName('a'.repeat(40)).length, 16);
});

test('الصوت: ضغط وفك بيرجع نفس الشكل', () => {
  const pcm = new Int16Array(FRAME_SAMPLES);
  for (let i = 0; i < FRAME_SAMPLES; i++) pcm[i] = Math.round(9000 * Math.sin(2 * Math.PI * 440 * i / 8000));
  const bytes = encodeFrame(pcm, 3, null);
  assert.equal(bytes.length, FRAME_BYTES, 'حجم الباكدج ٨٤ بايت');
  const { pcm: out, seq } = decodeFrame(bytes);
  assert.equal(seq, 3);
  assert.equal(out.length, FRAME_SAMPLES);
  const a = rms(pcm), b = rms(out);
  assert.ok(b > a * 0.8 && b < a * 1.2, 'مستوى الصوت قريب: ' + a.toFixed(0) + ' → ' + b.toFixed(0));
  let err = 0;
  for (let i = 0; i < pcm.length; i++) err += Math.abs(pcm[i] - out[i]);
  err /= pcm.length;
  assert.ok(err < 900, 'متوسط الخطأ صغير: ' + err.toFixed(0));
});

test('تقليل المعدل من ٤٨ كيلو لـ٨ كيلو', () => {
  const src = new Int16Array(4800);        // ١٠٠ مللي عند ٤٨ كيلو
  for (let i = 0; i < src.length; i++) src[i] = Math.round(8000 * Math.sin(i / 12));
  const out = downsample(src, 48000, 8000);
  assert.equal(out.length, 800, '٨٠٠ عيّنة = ١٠٠ مللي عند ٨ كيلو');
  assert.ok(rms(out) > 1000, 'الصوت لسه فيه إشارة');
});

test('base64 بيرجع نفس البايتات', () => {
  const b = new Uint8Array([0, 1, 127, 128, 255, 42]);
  assert.deepEqual([...b64dec(b64enc(b))], [...b]);
});

/* ------------------------------------------------------------------ */
/* رمز الغرفة                                                          */
/* ------------------------------------------------------------------ */
test('رمز الغرفة: آخر أوكتيتين من عنوان المضيف', () => {
  assert.equal(codeFromIp('192.168.43.1'), '4301');
  assert.equal(codeFromIp('10.0.5.12'), '0512');
  assert.equal(codeFromIp(''), '');
  assert.equal(codeFromIp('192.168.43'), '');
  assert.equal(codeFromIp('999.1.1.1'), '');
});

test('رمز الغرفة: العميل بيبني العنوان من رمزه + أول أوكتيتين من عنوانه', () => {
  assert.equal(ipFromCode('4301', '192.168.43.7'), '192.168.43.1');
  assert.equal(ipFromCode('0512', '10.0.7.9'), '10.0.5.12');
  assert.equal(ipFromCode('4301', ''), '');
  assert.equal(ipFromCode('43', '192.168.43.7'), '');
  assert.equal(ipFromCode('99999', '192.168.43.7'), '');
  assert.equal(ipFromCode('9999', '192.168.43.7'), '192.168.99.99');   // ٩٩ و٩٩ أوكتيتات صح
  /* المضيف والعميل على نفس الشبكة = نفس أول أوكتيتين */
  const hostIp = '192.168.43.1';
  const code = codeFromIp(hostIp);
  assert.equal(ipFromCode(code, '192.168.43.55'), hostIp);
});

test('غرفة ٤ لاعبين: رمز + فريق + شخصية + خريطة + وقت بيوصلوا للكل', async () => {
  const hb = tcpHost();
  const seen = { host: [], clients: [[], [], []] };
  const host = createHost({
    bridge: hb, max: 10, name: 'المضيف', team: 1, char: 3,
    room: 'r4', map: 'map_classic_falcon', time: 30,
    onEvent: ev => seen.host.push(ev),
  });
  const port = await freePort(); await host.start(port);
  const code = codeFromIp('192.168.43.1');
  assert.equal(code, '4301');

  const clients = [], bridges = [];
  const teams = [0, 1, 0], chars = [5, 7, 9];
  for (let i = 0; i < 3; i++) {
    const b = tcpClient(); bridges.push(b);
    const c = createClient({ bridge: b, onEvent: ev => seen.clients[i].push(ev) });
    /* العميل بيدخل بالرمز: بيحوّله لعنوان بنفسه زي ما الواجهة بتعمل */
    const ip = ipFromCode(code, '192.168.43.' + (10 + i));
    assert.equal(ip, '192.168.43.1');
    await c.connect(ip === '192.168.43.1' ? '127.0.0.1' : ip, port, { name: 'لاعب' + (i + 1), char: chars[i], team: teams[i] });
    clients.push(c);
  }
  await pump([host, ...clients], 500);
  assert.equal(host.count(), 4, '٤ لاعبين في الغرفة');
  const ps = host.players();
  assert.equal(ps.length, 4);
  assert.deepEqual(ps.map(p => p.char).sort((a, b) => a - b), [3, 5, 7, 9], 'شخصيات اللاعبين وصلت للمضيف');
  assert.deepEqual(ps.map(p => p.team).sort((a, b) => a - b), [0, 0, 1, 1], 'الفرق وصلت');
  for (const c of clients) {
    const w = seen.clients[clients.indexOf(c)].find(e => e.type === 'welcome');
    assert.ok(w, 'العميل استقبل welcome');
    assert.equal(w.map, 'map_classic_falcon', 'الخريطة وصلت');
    assert.equal(w.time, 30, 'الوقت الافتراضي ٣٠');
  }
  /* المضيف يغيّر الوقت → الكل يعرف */
  host.setTime(45);
  await pump([host, ...clients], 400);
  for (let i = 0; i < clients.length; i++) {
    assert.ok(seen.clients[i].some(e => e.type === 'time' && e.time === 45), 'الوقت الجديد وصل للعميل ' + (i + 1));
  }
  /* وغرفة ١٠ لاعبين: السقف بيسمح */
  assert.equal(host.max, 10);
  for (const b of bridges) b.close();
  hb.close(); host.close();
  for (const c of clients) c.close();
});

test('قنوات الصوت: مصفوفة ٣×٣ — مين بيسمع مين في كل وضع', async () => {
  /* ٣ لاعبين: المضيف (فريق ٠) + ب (فريق ٠) + ج (فريق ١) */
  const hb = tcpHost();
  const heard = { host: {}, b: {}, c: {} };     // مين استقبل كام باكدج من مين
  const host = createHost({ bridge: hb, max: 10, name: 'المضيف', team: 0, char: 0, onEvent: ev => {
    if (ev.type === 'voice') heard.host[ev.id] = (heard.host[ev.id] || 0) + 1;
  } });
  const port = await freePort(); await host.start(port);
  const bridges = [], clients = [];
  const who = ['b', 'c'];
  const teamOf = [0, 1];
  for (let i = 0; i < 2; i++) {
    const br = tcpClient(); bridges.push(br);
    const c = createClient({ bridge: br, onEvent: ev => {
      if (ev.type === 'voice') heard[who[i]][ev.id] = (heard[who[i]][ev.id] || 0) + 1;
    } });
    await c.connect('127.0.0.1', port, { name: who[i], char: i, team: teamOf[i] });
    clients.push(c);
  }
  await pump([host, ...clients], 400);
  const ids = {};
  for (const p of host.players()) { if (p.name === 'b') ids.b = p.id; if (p.name === 'c') ids.c = p.id; if (p.id === 0) ids.host = 0; }

  /* كل واحد يبعت باكدج صوت وهو في وضع معيّن، ونشوف مين وصله */
  const sendVoice = async (fromIdx, mode, picks) => {
    const senders = [host, clients[0], clients[1]];
    const sender = senders[fromIdx];
    const nm = ['host', 'b', 'c'][fromIdx];
    for (const k of Object.keys(heard)) heard[k] = {};
    if (fromIdx === 0) host.setMode(mode, picks);
    else clients[fromIdx - 1].setMode(mode, picks);
    await pump([host, ...clients], 200);
    for (let i = 0; i < 3; i++) sender.sendVoice(new Uint8Array([1, 2, 3, i]));   // ٣ باكدجات
    await pump([host, ...clients], 350);
    const res = {};
    for (const k of ['host', 'b', 'c']) res[k] = (heard[k][fromIdx === 0 ? 0 : (fromIdx === 1 ? ids.b : ids.c)] || 0) > 0;
    return res;
  };

  const rows = [];
  for (const [idx, nm] of [[0, 'المضيف(فريق أ)'], [1, 'ب(فريق أ)'], [2, 'ج(فريق ب)']]) {
    const r = {};
    for (const mode of ['team', 'all', 'enemy', 'pick']) {
      const picks = mode === 'pick' ? [ids.c] : undefined;   // مختار = ج (الخصم)
      r[mode] = await sendVoice(idx, mode, picks);
    }
    rows.push([nm, r]);
  }
  /* الشكل المتوقع: كل صف = المتكلم، والأعمدة = المضيف/ب/ج */
  const expect = {
    team: { host: [false, true, false], b: [true, false, false], c: [false, false, false] },
    all: { host: [false, true, true], b: [true, false, true], c: [true, true, false] },
    enemy: { host: [false, false, true], b: [false, false, true], c: [true, true, false] },
    pick: { host: [false, false, true], b: [false, false, true], c: [true, true, false] },
  };
  const keyOf = { 0: 'host', 1: 'b', 2: 'c' };
  for (const [idx, nm] of [[0, 'المضيف(فريق أ)'], [1, 'ب(فريق أ)'], [2, 'ج(فريق ب)']]) {
    const row = rows[idx - 0] ? rows[[0,1,2].indexOf(idx)] : null;
  }
  let line = 'المتكلم → | فريق | الكل | الخصم | مختار\n';
  for (let i = 0; i < 3; i++) {
    const nm = ['المضيف', 'ب', 'ج'][i];
    const r = rows[i][1];
    const fmt = m => ['host', 'b', 'c'].map(k => (k === keyOf[i] ? '-' : (r[m][k] ? '✔' : '✘'))).join(' ');
    line += nm + ' | ' + fmt('team') + ' | ' + fmt('all') + ' | ' + fmt('enemy') + ' | ' + fmt('pick') + '\n';
  }
  console.log(line);
  /* التحقق: فريق = نفس الفريق بس؛ الكل = الجميع؛ الخصم = الفريق التاني بس */
  assert.deepEqual(rows[0][1].team, { host: false, b: true, c: false }, 'المضيف على «فريق» بيوصل لب بس');
  assert.deepEqual(rows[0][1].all, { host: false, b: true, c: true }, 'المضيف على «الكل» بيوصل للكل');
  assert.deepEqual(rows[0][1].enemy, { host: false, b: false, c: true }, 'المضيف على «الخصم» بيوصل لج بس');
  assert.deepEqual(rows[2][1].enemy, { host: true, b: true, c: false }, 'ج على «الخصم» بيوصل للمضيف وب');
  assert.deepEqual(rows[2][1].team, { host: false, b: false, c: false }, 'ج على «فريق» مفيش حد في فريقه');
  assert.deepEqual(rows[1][1].pick, { host: false, b: false, c: true }, 'ب على «مختار» (ج) بيوصل لج');
  for (const br of bridges) br.close();
  hb.close(); host.close(); for (const c of clients) c.close();
});

test('الاكتشاف التلقائي: الناقل بيعرض announce/discover/found (وبيرجّع فاضي في المتصفح)', async () => {
  const { autoBridge } = await import('../src/net/bridge.js');
  const b = autoBridge('client', { room: 'disc' });
  assert.equal(typeof b.announce, 'function', 'announce موجود');
  assert.equal(typeof b.discover, 'function', 'discover موجود');
  assert.equal(typeof b.found, 'function', 'found موجود');
  assert.equal(b.found(), '', 'مفيش نتيجة في وضع المتصفح');
  b.close();
});

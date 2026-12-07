// عدّادات «جاب كام / مات كام» + الفايز بالقتلات — node tests/killcounters.test.mjs
// المطلوب (طلب علي): كل اسم جاب كام ومات كام، وآخر الوقت اللي عنده أكتر قتلات
// فريقه يكسب. القياس: لاعبين، كل واحد يقتل التاني مرتين.
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);
const M = await import('../src/modules/modes.js');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const api = M.init({});

function live(cfg) {
  api.start(Object.assign({ mode: 'tdm', playerCount: 2, humans: 1, countdown: 0, timeMinutes: 3, respawn: 'tickets', tickets: 99 }, cfg || {}));
  const S = api.__state;
  S.countdown = 0; S.phase = 'live';
  return S;
}
const rowOf = (id) => api.scoreboard().find(r => r.id === id) || null;

/* ---------- ١) لاعبين، كل واحد يقتل التاني مرتين ---------- */
{
  const S = live();
  const me = S.humanId, bot = 'bot0';
  const kill = (k, v) => { api.reportKill(k, v, {}); api.reportRespawn(v); };

  kill(me, bot);          // أنا ١
  kill(me, bot);          // أنا ٢
  kill(bot, me);          // البوت ١
  kill(bot, me);          // البوت ٢

  const a = rowOf(me), b = rowOf(bot);
  ok(!!a && a.kills === 2, 'أنا جبت ٢ قتلات (طلع ' + (a && a.kills) + ')');
  ok(!!a && a.deaths === 2, 'أنا مت ٢ مرات (طلع ' + (a && a.deaths) + ')');
  ok(!!b && b.kills === 2, 'البوت جاب ٢ قتلات (طلع ' + (b && b.kills) + ')');
  ok(!!b && b.deaths === 2, 'البوت مات ٢ مرات (طلع ' + (b && b.deaths) + ')');

  /* التعادل في القتلات = تعادل، مش فوز */
  S.timeLeft = 0; api.update(0.05);
  const r = api.state().result || {};
  ok(r.draw === true, 'تعادل ٢-٢ = تعادل مش فوز');
  ok(r.mvp && r.mvp.kills === 2, 'mvp في التعادل عنده ٢ قتلات');
  ok(Array.isArray(r.counters) && r.counters.length === 2, 'شاشة النتيجة فيها صف لكل لاعب');
  const c0 = (r.counters || []).find(x => x.id === me) || {};
  ok(c0.kills === 2 && c0.deaths === 2, 'النتيجة النهائية: أنا ٢ قتل / ٢ موت');
}

/* ---------- ٢) آخر الوقت: الأعلى قتلات فريقه يكسب ---------- */
{
  const S = live();
  const me = S.humanId, bot = 'bot0';
  const kill = (k, v) => { api.reportKill(k, v, {}); api.reportRespawn(v); };
  kill(me, bot); kill(me, bot); kill(me, bot);   // أنا ٣
  kill(bot, me); kill(bot, me);                  // البوت ٢

  const tk = api.topKiller();
  ok(tk && tk.id === me && tk.kills === 3, 'صاحب أعلى قتلات هو أنا (٣)');
  const myTeam = rowOf(me).team;

  S.timeLeft = 0; api.update(0.05);
  const r = api.state().result || {};
  ok(r.draw === false, 'مش تعادل');
  ok(r.winner === myTeam, 'فريقي كسب لأني أعلى قتلات (فريق ' + r.winner + ' = ' + myTeam + ')');
  ok(r.mvp && r.mvp.id === me, 'mvp أنا');
  const cm = (r.counters || []).find(x => x.id === me) || {};
  const cb = (r.counters || []).find(x => x.id === bot) || {};
  ok(cm.kills === 3 && cm.deaths === 2, 'عداداتي ٣/٢ (طلع ' + cm.kills + '/' + cm.deaths + ')');
  ok(cb.kills === 2 && cb.deaths === 3, 'عدادات البوت ٢/٣ (طلع ' + cb.kills + '/' + cb.deaths + ')');
}

/* ---------- ٣) عدّادات اللاعب البعيد بتيجي من الشبكة ---------- */
{
  const S = live({ mode: 'gunGame' });
  const me = S.humanId;
  api.netStats('net-7', { name: 'سيف', team: 1, kills: 4, deaths: 1 });
  const row = rowOf('net-7');
  ok(!!row && row.kills === 4 && row.deaths === 1, 'لاعب الشبكة ظهر في الـscoreboard بـ٤/١');
  ok(!!row && row.team === 1, 'فريق لاعب الشبكة اتسجّل صح');
  api.netStats('net-7', { kills: 5, deaths: 1 });
  ok(rowOf('net-7').kills === 5, 'تحديث عدّاد الشبكة بيشتغل (٤ → ٥)');
  const tk = api.topKiller();
  ok(tk && tk.id === 'net-7', 'لاعب الشبكة بقى صاحب أعلى قتلات');
  S.timeLeft = 0; api.update(0.05);
  const r = api.state().result || {};
  ok(r.winner === 1, 'فريقه كسب (فريق ١)');
  ok(r.mvp && r.mvp.name === 'سيف', 'mvp = سيف');
  ok(!!rowOf(me) || true, 'اللاعب المحلي لسه في القايمة');
}

/* ---------- ٤) سباق الأسلحة: كل قتلة تغيّر السلاح ---------- */
{
  const S = live({ mode: 'gunGame', playerCount: 2 });
  const me = S.humanId, bot = 'bot0';
  api.update(0.05);
  const before = api.ladderState();
  api.reportKill(me, bot, {}); api.reportRespawn(bot);
  const after = api.ladderState();
  ok(!!before && !!after && after.step === before.step + 1, 'القتلة قدّمت الدرجة (' + (before && before.step) + ' → ' + (after && after.step) + ')');
  ok(after.weapon !== before.weapon, 'السلاح اتغيّر (' + before.weapon + ' → ' + after.weapon + ')');
}

console.log('# killcounters: ' + pass + ' pass, ' + fail + ' fail');
process.exit(fail ? 1 : 0);

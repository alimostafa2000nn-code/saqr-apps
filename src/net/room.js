/* =============================================================================
   room.js — غرفة اللعب: host بيربط الكل، واللاعبين بيبعتوا حالتهم

   الغرفة مبتعرفش حاجة عن Three.js ولا عن الواجهة. بتاخد ناقل (bridge) وبتطلع
   أحداث. الاختبارات بتشغّلها على سوكت TCP حقيقي (tests/net-room.test.mjs).

   القرارات المهمة:
   • الهوست سلطة واحدة على قايمة اللاعبين والأرقام. مفيش تصويت ومفيش تعارض.
   • مفيش إنترنت ومفيش DNS: العنوان IP محلي + بورت.
   • حالة اللاعب ١٥ مرة/ثانية (٦٦ مللي) — أخف من ٣٠ ومش محسوسة على موبايل.
   • الصوت بيتبعت على نفس الوصلة (base64) والهوست بيعيد بثّه للباقي.
   • أي رسالة تالفة أو جاية من غير hello بتتجاهل — الغرفة مبتقعش.
   ============================================================================= */

import { encode, makeDecoder, packState, unpackState, cleanName, PROTO } from './wire.js';

export const TICK_STATE = 1 / 15;

/* البريدجات بتسلّم السطر من غير '\n' (TCP بيفصل السطور بنفسه، والـloop بيبعته كامل).
   الفك محتاج نهاية سطر، فبنضيفها لو مش موجودة. */
function feed(d) {
  const s = String(d == null ? '' : d);
  return s.endsWith('\n') ? s : s + '\n';
}
export const TICK_SNAP = 1 / 15;
export const SERVER_VERSION = '1.0';

const noop = () => {};

/* قايمة المختارين: أرقام لاعبين صح، مفيش تكرار، ومفيش صاحب الصوت نفسه */
/* ------------------------------------------------------------------ */
/* رمز الغرفة                                                          */
/*   آخر أوكتيتين من عنوان المضيف = ٤ أرقام. العميل بيبني العنوان من     */
/*   الرمز + أول أوكتيتين من عنوانه هو (نفس الهوت سبوت = نفس الشبكة).    */
/* ------------------------------------------------------------------ */
export function codeFromIp(ip) {
  const p = String(ip || '').split('.').map(x => parseInt(x, 10));
  if (p.length !== 4 || p.some(n => !isFinite(n) || n < 0 || n > 255)) return '';
  return String(p[2]).padStart(2, '0') + String(p[3]).padStart(2, '0');
}

export function ipFromCode(code, myIp) {
  const d = String(code == null ? '' : code).replace(/\D/g, '');
  if (d.length !== 4) return '';
  const mp = String(myIp || '').split('.').map(x => parseInt(x, 10));
  if (mp.length !== 4 || mp.some(n => !isFinite(n) || n < 0 || n > 255)) return '';
  const a = parseInt(d.slice(0, 2), 10), b = parseInt(d.slice(2), 10);
  if (!isFinite(a) || !isFinite(b) || a > 255 || b > 255) return '';
  return mp[0] + '.' + mp[1] + '.' + a + '.' + b;
}

export function cleanPicks(k, self) {
  const out = [];
  const arr = Array.isArray(k) ? k : [];
  for (const v of arr) {
    const id = v | 0;
    if (id < 0 || id > 999) continue;
    if (id === (self | 0)) continue;
    if (out.indexOf(id) >= 0) continue;
    out.push(id);
    if (out.length >= 20) break;
  }
  return out;
}

const normMode = m => (m === 'all' ? 'all' : (m === 'pick' ? 'pick' : (m === 'enemy' ? 'enemy' : 'team')));

/* مين يسمع مين؟ الفلترة على المضيف — الرسالة ما بتتبعتش أصلاً للي مش مسموح له.
   • المتكلم على «الكل» → الكل بيسمعه.
   • المستقبل على «الكل» → بيسمع الكل.
   • المتكلم على «مختار» → اللي في قايمته بس.
   • غير كده → نفس الفريق. */
function canHear(from, to, toId) {
  if (!from || !to) return false;
  if (from.mode === 'all' || to.mode === 'all') return true;
  if (from.mode === 'pick') return (from.picks || []).indexOf(toId) >= 0;
  if (from.mode === 'enemy') return to.team !== from.team;      // المتكلم بيكلم الخصم بس
  if (to.mode === 'enemy') return from.team !== to.team;        // المستقبل عايز يسمع الخصم بس
  return to.team === from.team;
}

/* ------------------------------------------------------------------ */
/* HOST                                                                */
/* ------------------------------------------------------------------ */
export function createHost(opts) {
  const o = opts || {};
  const bridge = o.bridge;
  const max = Math.max(2, Math.min(20, o.max | 0 || 10));
  let time = Math.max(1, Math.min(120, o.time | 0 || 30));   // دقايق الماتش (٣٠ افتراضي)
  const map = String(o.map || 'map_classic_falcon');
  const gameMode = String(o.mode || 'classic');   // ٩٣٨: وضع اللعب (arena/classic) بيتبعت مع الغرفة زي الخريطة
  const onEvent = o.onEvent || noop;
  const players = new Map();          // id -> player
  const rx = Object.create(null);     // عدّاد الرسائل الواردة بنوعها (تشخيص)
  const decoders = new Map();         // connId -> decoder
  let port = 0, up = false, tSnap = 0, seq = 0;

  // الهوست نفسه لاعب رقم ٠
  players.set(0, {
    id: 0, name: cleanName(o.name || 'المضيف'), char: o.char | 0,
    team: (o.team === 1 ? 1 : 0), mode: 'team', picks: [],
    x: 0, y: 0, z: 0, yaw: 0, pitch: 0, anim: 'idle', hp: 100, dead: false,
  });

  const wirePlayers = () => [...players.values()].map(p => ({
    id: p.id, n: p.name, c: p.char, tm: p.team, v: p.mode || 'team',
  }));

  function broadcast(msg) {
    const line = encode(msg);
    for (const id of players.keys()) { try { bridge.sendTo(id, line); } catch (e) {} }
  }

  function sendWelcome(id) {
    bridge.sendTo(id, encode({
      t: 'welcome', id, room: String(o.room || ''), max, map, mode: gameMode, time, srv: SERVER_VERSION,
      pl: wirePlayers(),
    }));
  }

  /* تغيير فريق لاعب وبثّ التغيير للكل (عشان اللون يتغيّر عند الجميع) */
  function setTeamOf(id, team) {
    const p = players.get(id);
    if (!p) return;
    p.team = team === 1 ? 1 : 0;
    if (id === 0) { onEvent({ type: 'team', id, team: p.team }); return; }
    bridge.send(encode({ t: 'tm', id, tm: p.team }));
    onEvent({ type: 'team', id, team: p.team });     // المضيف نفسه لازم يعرف عشان يغيّر اللون
  }

  function drop(id) {
    if (!players.has(id)) return;
    const p = players.get(id);
    players.delete(id);
    decoders.delete(id);
    bridge.send(encode({ t: 'leave', id }));
    onEvent({ type: 'leave', id, name: p.name, count: players.size });
  }

  bridge.onEvent(ev => {
    if (!ev) return;
    if (ev.ev === 'open') {
      decoders.set(ev.id, makeDecoder());
      onEvent({ type: 'open', id: ev.id });
      return;
    }
    if (ev.ev === 'close') { drop(ev.id); return; }
    if (ev.ev === 'err') { onEvent({ type: 'err', code: String(ev.m || ev.err || 'net') }); return; }
    if (ev.ev !== 'msg') return;
    const dec = decoders.get(ev.id);
    if (!dec) return;
    const msgs = dec(feed(ev.data));
    for (const m of msgs) handle(ev.id, m);
  });

  function handle(conn, m) {
    rx[m.t] = (rx[m.t] || 0) + 1;
    switch (m.t) {
      case 'time': {                         // المضيف غيّر وقت الماتش
        time = Math.max(1, Math.min(120, m.m | 0 || 30));
        broadcast({ t: 'time', m: time });
        onEvent({ type: 'time', time });
        break;
      }
      case 'hello': {
        if (players.size >= max) {
          bridge.sendTo(conn, encode({ t: 'err', c: 'full' }));
          return;
        }
        // الفريق: اللاعب بيختار (tq)، ولو مختارش بيتوزّع بالتناوب (الهوست فريق ٠)
        const req = (m.tq === 0 || m.tq === 1) ? (m.tq | 0) : -1;
        const team = req >= 0 ? req : (players.size % 2);
        const p = {
          id: conn, name: cleanName(m.n), char: Math.max(0, Math.min(63, m.c | 0)),
          team, mode: normMode(m.v), picks: cleanPicks(m.k, conn),
          x: 0, y: 0, z: 0, yaw: 0, pitch: 0, anim: 'idle', hp: 100, dead: false,
          kills: 0, deaths: 0, by: -1,        // عدّادات القتل/الموت (بتوصل من رسالة 'ks')
        };
        players.set(conn, p);
        sendWelcome(conn);
        bridge.send(encode({ t: 'join', p: { id: p.id, n: p.name, c: p.char, tm: p.team, v: p.mode } }));
        onEvent({ type: 'join', id: conn, name: p.name, count: players.size });
        break;
      }
      case 'st': {
        const p = players.get(conn);
        if (!p) return;
        p.x = +m.x || 0; p.y = +m.y || 0; p.z = +m.z || 0;
        p.yaw = +m.yw || 0; p.pitch = +m.pt || 0;
        p.anim = String(m.a || 'idle').slice(0, 12);
        p.hp = Math.max(0, Math.min(1000, +m.hp || 0));
        p.dead = !!m.dd;
        break;
      }
      case 'fire': {
        if (!players.has(conn)) return;
        bridge.send(encode({ t: 'fire', id: conn, w: String(m.w || '').slice(0, 24), o: m.o, d: m.d }));
        onEvent({ type: 'fire', id: conn, w: m.w, o: m.o, d: m.d });
        break;
      }
      case 'hit': {
        const to = m.to | 0;
        if (to === 0) onEvent({ type: 'hit', from: conn, dm: +m.dm || 0, hd: !!m.hd });
        else if (players.has(to)) bridge.sendTo(to, encode({ t: 'hit', from: conn, dm: +m.dm || 0, hd: !!m.hd }));
        break;
      }
      /* عدّادات اللاعب: قتلات/موت — الهوست بيحتفظ بيها ويوزّعها على الكل.
         consumed by: netplay.js (onEvent type 'stats') → modes.netStats */
      case 'ks': {
        const p = players.get(conn);
        if (!p) return;
        p.kills = Math.max(0, Math.min(9999, m.k | 0));
        p.deaths = Math.max(0, Math.min(9999, m.d | 0));
        if (m.by != null) p.by = m.by | 0;
        const msg = encode({ t: 'ks', id: conn, k: p.kills, d: p.deaths, by: p.by, n: p.name, tm: p.team });
        for (const [id] of players) { if (id === 0) continue; bridge.sendTo(id, msg); }
        onEvent({ type: 'stats', id: conn, kills: p.kills, deaths: p.deaths, by: p.by, name: p.name, team: p.team });
        break;
      }
      case 'pref': {
        const p = players.get(conn);
        if (p) {
          if (m.tm === 0 || m.tm === 1) setTeamOf(conn, m.tm | 0);
          p.mode = normMode(m.v);
          // القايمة بتتغيّر بس لما تيجي فعلاً — pref من غير k مش معناها «امسح الاختيار»
          if (p.mode === 'pick' && Array.isArray(m.k)) p.picks = cleanPicks(m.k, conn);
          onEvent({ type: 'pref', id: conn, mode: p.mode, picks: p.picks.slice() });
        }
        break;
      }
      case 'v': {
        const from = players.get(conn);
        if (!from) return;
        // المتكلم بيقول وضعه مع كل باكدج: «الفريق بس» أو «الكل» أو «مختار»
        if (m.m === 'all' || m.m === 'team' || m.m === 'pick' || m.m === 'enemy') {
          from.mode = m.m;
          if (m.m === 'pick' && Array.isArray(m.k)) from.picks = cleanPicks(m.k, conn);
        }
        const q = m.q | 0, b = String(m.b || '');
        const msg = encode({ t: 'v', id: conn, q, b, tm: from.team });
        const host = players.get(0);
        for (const [id, p] of players) {
          if (id === conn) continue;                       // صاحب الصوت ما بيسمعش نفسه
          const allowed = canHear(from, p, id);
          if (!allowed) continue;
          if (id === 0) onEvent({ type: 'voice', id: conn, q, b, tm: from.team });
          else bridge.sendTo(id, msg);
        }
        break;
      }
      case 'chat': {
        if (!players.has(conn)) return;
        const text = String(m.m || '').slice(0, 120);
        bridge.send(encode({ t: 'chat', id: conn, m: text }));
        onEvent({ type: 'chat', id: conn, m: text });
        break;
      }
      case 'bye': drop(conn); break;
      case 'ping': bridge.sendTo(conn, encode({ t: 'pong' })); break;
      default: break;
    }
  }

  return {
    role: 'host',
    max,
    get gameMode() { return gameMode; },
    get time() { return time; },
    setTime(m) {
      time = Math.max(1, Math.min(120, m | 0 || 30));
      try { broadcast({ t: 'time', m: time }); } catch (e) {}
      onEvent({ type: 'time', time });
      return time;
    },
    get port() { return port; },
    get up() { return up; },
    players: () => [...players.values()].map(p => ({ ...p })),
    stats: () => ({ rx: { ...rx }, players: players.size }),
    count: () => players.size,
    async start(p) {
      const r = await bridge.startHost(p | 0 || 7777);
      if (r && r.port) { port = r.port; up = true; }
      return r;
    },
    setLocal(st) {
      const me = players.get(0);
      if (!me || !st) return;
      me.x = +st.x || 0; me.y = +st.y || 0; me.z = +st.z || 0;
      me.yaw = +st.yaw || 0; me.pitch = +st.pitch || 0;
      me.anim = String(st.anim || 'idle').slice(0, 12);
      me.hp = +st.hp || 0; me.dead = !!st.dead;
    },
    update(dt) {
      if (!up) return;
      tSnap += dt;
      if (tSnap < TICK_SNAP) return;
      tSnap = 0;
      const arr = [...players.values()].map(packState);
      bridge.send(encode({ t: 'snap', p: arr }));
    },
    /* صوت الهوست نفسه — بيتوزّع حسب وضع الصوت (فريق / الكل) */
    sendVoice(bytes) {
      if (!up || !bytes) return;
      const me = players.get(0);
      const msg = encode({ t: 'v', id: 0, q: seq++ & 0xff, b: bytes, tm: me.team });
      for (const [id, p] of players) {
        if (id === 0) continue;
        if (canHear(me, p, id)) bridge.sendTo(id, msg);
      }
    },
    setTeam(t) { setTeamOf(0, t === 1 ? 1 : 0); return players.get(0).team; },
    get team() { const me = players.get(0); return me ? me.team : 0; },
    setMode(m, picks) {
      const me = players.get(0);
      if (!me) return 'team';
      me.mode = normMode(m);
      if (me.mode === 'pick') me.picks = cleanPicks(picks, 0);
      return me.mode;
    },
    mode() { const me = players.get(0); return (me && me.mode) || 'team'; },
    picks() { const me = players.get(0); return (me && me.picks) ? me.picks.slice() : []; },
    /* هيت من الهوست على لاعب */
    sendHit(to, dmg, head) {
      if (!up) return;
      bridge.sendTo(to | 0, encode({ t: 'hit', from: 0, dm: Math.max(0, dmg | 0), hd: !!head }));
    },
    sendFire(w, o, d) {
      if (!up) return;
      bridge.send(encode({ t: 'fire', id: 0, w: w, o: o, d: d }));
    },
    /* عدّادات الهوست نفسه — consumed by: netplay.js (modees.netStats) */
    sendStats(kills, deaths, by) {
      if (!up) return;
      const me = players.get(0);
      if (!me) return;
      me.kills = Math.max(0, Math.min(9999, kills | 0));
      me.deaths = Math.max(0, Math.min(9999, deaths | 0));
      if (by != null && by >= 0) me.by = by | 0;
      const msg = encode({ t: 'ks', id: 0, k: me.kills, d: me.deaths, by: me.by, n: me.name, tm: me.team });
      for (const [id] of players) { if (id === 0) continue; bridge.sendTo(id, msg); }
      onEvent({ type: 'stats', id: 0, kills: me.kills, deaths: me.deaths, by: me.by, name: me.name, team: me.team });
    },
    close() { up = false; try { bridge.close(); } catch (e) {} },
  };
}

/* ------------------------------------------------------------------ */
/* CLIENT                                                              */
/* ------------------------------------------------------------------ */
export function createClient(opts) {
  const o = opts || {};
  const bridge = o.bridge;
  const onEvent = o.onEvent || noop;
  const players = new Map();
  const dec = makeDecoder();
  let myId = -1, tState = 0, joined = false, local = null, seq = 0, helloT = 0, hellos = 0, profile = null;
  let myTeam = 0, myMode = 'team', myPicks = [];
  let hostGameMode = 'classic';   // ٩٣٨: وضع اللعب اللي الهوست بعته في welcome

  bridge.onEvent(ev => {
    if (!ev) return;
    if (ev.ev === 'open') { joined = true; return; }
    if (ev.ev === 'close') { joined = false; onEvent({ type: 'closed' }); return; }
    if (ev.ev === 'err') { onEvent({ type: 'err', code: String(ev.m || ev.err || 'net') }); return; }
    if (ev.ev !== 'msg') return;
    for (const m of dec(feed(ev.data))) handle(m);
  });

  function hello() {
    helloT = 0; hellos++;
    bridge.send(encode({
      t: 'hello', n: cleanName(profile && profile.name), c: (profile && profile.char) | 0,
      tm: (profile && profile.team) | 0,
      tq: (profile && (profile.team === 0 || profile.team === 1)) ? profile.team : undefined,
      v: myMode, k: myMode === 'pick' ? myPicks : undefined,
    }));
  }

  function handle(m) {
    switch (m.t) {
      case 'welcome': {
        myId = m.id | 0; hellos = 99;
        players.clear();
        for (const p of (m.pl || [])) players.set(p.id | 0, { id: p.id | 0, name: cleanName(p.n), char: p.c | 0, team: p.tm | 0, mode: normMode(p.v), x: 0, y: 0, z: 0, yaw: 0, pitch: 0, anim: 'idle', hp: 100, dead: false });
        { const me = players.get(myId); myTeam = me ? me.team : 0; if (me) myMode = me.mode || myMode; }
        hostGameMode = String(m.mode || 'classic');
        onEvent({ type: 'welcome', id: myId, max: m.max | 0, map: m.map, mode: hostGameMode, room: m.room, time: m.time | 0 || 30, count: players.size });
        break;
      }
      case 'time': {                       // المضيف غيّر وقت الماتش
        onEvent({ type: 'time', time: m.m | 0 || 30 });
        break;
      }
      case 'join': {
        const p = m.p || {};
        players.set(p.id | 0, { id: p.id | 0, name: cleanName(p.n), char: p.c | 0, team: p.tm | 0, mode: normMode(p.v), x: 0, y: 0, z: 0, yaw: 0, pitch: 0, anim: 'idle', hp: 100, dead: false });
        onEvent({ type: 'join', id: p.id | 0, name: cleanName(p.n), count: players.size });
        break;
      }
      case 'leave': {
        const id = m.id | 0;
        players.delete(id);
        onEvent({ type: 'leave', id, count: players.size });
        break;
      }
      case 'snap': {
        for (const a of (m.p || [])) {
          const s = unpackState(a);
          const p = players.get(s.id);
          if (!p) { players.set(s.id, { name: 'لاعب', char: 0, team: 0, ...s }); continue; }
          p.x = s.x; p.y = s.y; p.z = s.z; p.yaw = s.yaw; p.pitch = s.pitch;
          p.anim = s.anim; p.hp = s.hp; p.dead = s.dead;
        }
        onEvent({ type: 'snap', count: players.size });
        break;
      }
      case 'fire': onEvent({ type: 'fire', id: m.id | 0, w: m.w, o: m.o, d: m.d }); break;
      case 'hit': onEvent({ type: 'hit', from: m.from | 0, dm: +m.dm || 0, hd: !!m.hd }); break;
      case 'v': onEvent({ type: 'voice', id: m.id | 0, q: m.q | 0, b: String(m.b || '') }); break;
      case 'tm': {
        const id = m.id | 0;
        const p = players.get(id);
        if (p) p.team = (m.tm | 0) === 1 ? 1 : 0;
        if (id === myId) myTeam = p ? p.team : myTeam;
        onEvent({ type: 'team', id, team: p ? p.team : 0 });
        break;
      }
      case 'ks': onEvent({ type: 'stats', id: m.id | 0, kills: m.k | 0, deaths: m.d | 0,
        by: (m.by == null ? -1 : m.by | 0), name: String(m.n || ''), team: (m.tm | 0) === 1 ? 1 : 0 }); break;
      case 'chat': onEvent({ type: 'chat', id: m.id | 0, m: String(m.m || '') }); break;
      case 'err': onEvent({ type: 'err', code: String(m.c || 'net') }); break;
      case 'pong': onEvent({ type: 'pong' }); break;
      default: break;
    }
  }

  return {
    role: 'client',
    get id() { return myId; },
    get gameMode() { return hostGameMode; },
    get team() { return myTeam; },
    mode() { return myMode; },
    picks() { return myPicks.slice(); },
    setTeamChoice(t) {
      const tm = (t === 1 || t === 'red') ? 1 : 0;
      myTeam = tm;
      if (joined) bridge.send(encode({ t: 'pref', tm }));
      return tm;
    },
    setMode(m, picks) {
      myMode = normMode(m);
      if (myMode === 'pick') myPicks = cleanPicks(picks, myId);
      if (joined) bridge.send(encode({ t: 'pref', v: myMode, k: myMode === 'pick' ? myPicks : undefined }));
      return myMode;
    },
    get connected() { return joined; },
    get seq() { return seq; },          // رقم آخر باكدج صوت (للتشخيص والقياس)
    players: () => [...players.values()].map(p => ({ ...p })),
    count: () => players.size,
    async connect(ip, port, prof) {
      profile = prof || {};
      const r = await bridge.join(ip, port | 0);
      if (!r || r.err) return r || { err: 'connect' };
      hello();
      if (myMode !== 'team') bridge.send(encode({ t: 'pref', v: myMode, k: myMode === 'pick' ? myPicks : undefined }));
      return { ok: true };
    },
    setLocal(st) { local = st; },
    update(dt) {
      // hello كل نص ثانية لحد ما الهوست يرد (لو دخلت قبل ما الغرفة تفتح)
      if (joined && myId < 0) { helloT += dt; if (helloT > 0.5 && hellos < 40) hello(); }
      if (!joined || !local) return;
      tState += dt;
      if (tState < TICK_STATE) return;
      tState = 0;
      bridge.send(encode({
        t: 'st', x: local.x, y: local.y, z: local.z, yw: local.yaw, pt: local.pitch,
        a: local.anim, hp: local.hp, dd: local.dead ? 1 : 0,
      }));
    },
    sendVoice(bytes) {
      if (!joined || !bytes) return;
      bridge.send(encode({ t: 'v', q: seq++ & 0xff, b: bytes, m: myMode, k: myMode === 'pick' ? myPicks : undefined }));
    },
    sendHit(to, dmg, head) {
      if (!joined) return;
      bridge.send(encode({ t: 'hit', to: to | 0, dm: Math.max(0, dmg | 0), hd: !!head }));
    },
    sendFire(w, o, d) {
      if (!joined) return;
      bridge.send(encode({ t: 'fire', w: w, o: o, d: d }));
    },
    sendChat(text) { if (joined) bridge.send(encode({ t: 'chat', m: String(text || '').slice(0, 120) })); },
    /* عدّاداتي — consumed by: netplay.js (modes.netStats) */
    sendStats(kills, deaths, by) {
      if (!joined) return;
      bridge.send(encode({ t: 'ks', k: Math.max(0, Math.min(9999, kills | 0)),
        d: Math.max(0, Math.min(9999, deaths | 0)), by: (by == null || by < 0) ? undefined : (by | 0) }));
    },
    close() { joined = false; try { bridge.send(encode({ t: 'bye' })); } catch (e) {} try { bridge.close(); } catch (e) {} },
  };
}

export { PROTO };

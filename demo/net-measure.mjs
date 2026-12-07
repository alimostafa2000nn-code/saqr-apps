/* قياسات على سوكت TCP حقيقي (Node loopback) — مش موبايل ومش هوت سبوت.
   node demo/net-measure.mjs [N,N,N]  */
import { createHost, createClient } from '../src/net/room.js';
import { tcpHost, tcpClient } from '../tests/helpers/tcp-bridge.mjs';
import { encodeFrame, FRAME_SAMPLES } from '../src/net/adpcm.js';
import { b64enc } from '../src/net/wire.js';

const wait = ms => new Promise(r => setTimeout(r, ms));
const SIZES = (process.argv[2] || '2,4,6,10').split(',').map(x => x | 0).filter(Boolean);
const out = { sizes: {}, solo: null, leaveMidMatch: null, netCut: null };
async function freePort() { const hb = tcpHost(); const p = await hb.listen(0); hb.close(); return p; }
function pct(a, p) { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.min(s.length - 1, Math.floor(s.length * p))] : -1; }

/* غرفة بـ N لاعبين (الهوست + N-1 داخلين) */
async function room(n) {
  const hb = tcpHost();
  const hostHeard = { voice: 0 };
  const host = createHost({ bridge: hb, max: 20, name: 'المضيف', onEvent: e => { if (e.type === 'voice') hostHeard.voice++; } });
  const cnt = { bytes: 0, msgs: 0 };
  const oTo = hb.sendTo.bind(hb), oAll = hb.send.bind(hb);
  hb.sendTo = (id, l) => { cnt.bytes += l.length + 1; cnt.msgs++; oTo(id, l); };
  hb.send = l => { cnt.bytes += l.length + 1; cnt.msgs++; oAll(l); };
  const port = await freePort(); await host.start(port);
  const cs = [];
  for (let i = 1; i < n; i++) {
    const b = tcpClient();
    const x = { b, id: i, snaps: [], voice: 0, closed: 0, got: [], sent: 0 };
    const c = createClient({ bridge: b, onEvent: e => {
      if (e.type === 'snap') x.snaps.push(Date.now());
      if (e.type === 'voice') { x.voice++; x.got.push({ from: e.id, q: e.q, at: Date.now() }); }
      if (e.type === 'closed') x.closed++;
    } });
    await c.connect('127.0.0.1', port, { name: 'لاعب' + i });
    x.c = c;
    cs.push(x);
  }
  const pump = setInterval(() => { host.update(0.02); for (const x of cs) x.c.update(0.02); }, 20);
  return { hb, host, cnt, hostHeard, cs, port, pump, stop: () => { clearInterval(pump); for (const x of cs) x.b.close(); hb.close(); host.close(); } };
}

/* ---------------- ١) السعات: ٢ / ٤ / ٦ / ١٠ ---------------- */
for (const n of SIZES) {
  const R = await room(n);
  await wait(2500);
  const seen = R.cs.map(x => (R.host.players().length));
  const snapBefore = R.cs.map(x => x.snaps.length);
  for (const x of R.cs) { x.snaps.length = 0; x.voice = 0; x.got.length = 0; }
  R.cnt.bytes = 0;
  const t0 = Date.now();

  /* الكل بيتكلم في نفس الوقت: ٥٠ باكدج/ث زي المايك الحقيقي */
  const frame = b64enc(encodeFrame(new Int16Array(FRAME_SAMPLES).fill(2000), 9, null));
  for (const x of R.cs) x.c.setMode('all');
  const lat = new Map();     // q بتاع أول لاعب -> وقت الإرسال
  const first = R.cs[0];
  const talk = setInterval(() => {
    for (const x of R.cs) {
      if (x === first) lat.set(x.c.seq + 1, Date.now());
      x.c.sendVoice(frame); x.sent++;
    }
  }, 20);
  await wait(3000);
  clearInterval(talk);
  const dur = (Date.now() - t0) / 1000;

  const gaps = [];
  for (const x of R.cs) for (let i = 1; i < x.snaps.length; i++) gaps.push(x.snaps[i] - x.snaps[i - 1]);
  const lats = [];
  for (const x of R.cs) if (x !== first) for (const g of x.got) { if (g.from === first.id && lat.has(g.q)) lats.push(g.at - lat.get(g.q)); }

  out.sizes[n] = {
    playersInRoom: R.host.count(),
    everyoneSeesEveryone: seen.every(v => v === n),
    snapRatePerSec: Math.round(R.cs[0].snaps.length / dur),
    snapGapMs: { avg: gaps.length ? Math.round(gaps.reduce((a, b) => a + b, 0) / gaps.length) : -1, p95: pct(gaps, 0.95), max: Math.max(...gaps) },
    voiceSentPerPlayer: Math.round(R.cs[0].sent / dur),
    voiceReceivedPerListener: R.cs.map(x => x.voice),
    voiceExpected: R.cs.map(x => x.sent * (R.cs.length - 1)),
    voiceLossPct: R.cs.map(x => Math.round((1 - x.voice / (x.sent * (R.cs.length - 1))) * 1000) / 10),
    voiceLatencyMs: { avg: lats.length ? Math.round(lats.reduce((a, b) => a + b, 0) / lats.length) : -1, max: lats.length ? Math.max(...lats) : -1, samples: lats.length },
    hostVoiceReceived: R.hostHeard.voice,
    bandwidth: { totalKBs: Math.round(R.cnt.bytes / dur / 1024 * 10) / 10, perPlayerKBs: Math.round(R.cnt.bytes / dur / 1024 / n * 10) / 10 },
    errors: 0,
  };
  R.stop();
  await wait(200);
}

/* ---------------- ١ب) حالة واقعية: ١٠ في الغرفة واتنين بس بيتكلموا ---------------- */
{
  const R = await room(10);
  await wait(1500);
  for (const x of R.cs) x.c.setMode('all');
  R.cnt.bytes = 0;
  const frame = b64enc(encodeFrame(new Int16Array(FRAME_SAMPLES).fill(2000), 9, null));
  const t0 = Date.now();
  const talk = setInterval(() => { R.cs[0].c.sendVoice(frame); R.cs[1].c.sendVoice(frame); }, 20);
  await wait(3000);
  clearInterval(talk);
  const dur = (Date.now() - t0) / 1000;
  out.voice10TwoSpeakers = {
    players: R.host.count(),
    bandwidth: { totalKBs: Math.round(R.cnt.bytes / dur / 1024 * 10) / 10, perPlayerKBs: Math.round(R.cnt.bytes / dur / 1024 / 10 * 10) / 10 },
    receivedPerListener: R.cs.slice(2).map(x => x.voice),
  };
  R.stop();
  await wait(200);
}

/* ---------------- ٢) الهوست لوحده ---------------- */
{
  const hb = tcpHost();
  const host = createHost({ bridge: hb, max: 20, name: 'المضيف' });
  const port = await freePort(); await host.start(port);
  let ticks = 0, errs = 0;
  const t0 = Date.now();
  while (Date.now() - t0 < 2000) {
    try { host.setLocal({ x: ticks, y: 0, z: 0, yaw: 0, pitch: 0, anim: 'idle', hp: 100, dead: false }); host.update(0.05); ticks++; } catch (e) { errs++; }
    await wait(20);
  }
  out.solo = { ticks2s: ticks, errors: errs, players: host.count(), up: host.up, localXAdvanced: host.players()[0].x === ticks - 1 };
  hb.close(); host.close();
}

/* ---------------- ٣) لاعب بيخرج وسط الماتش ---------------- */
{
  const R = await room(4);
  await wait(2000);
  const before = R.cs.map(x => x.snaps.length);
  const dropped = R.cs[2];
  dropped.gone = true;
  const t0 = Date.now();
  dropped.b.drop();
  let ms = -1;
  for (let k = 0; k < 300; k++) { if (R.host.count() < 4) { ms = Date.now() - t0; break; } await wait(10); }
  for (const x of R.cs) x.snaps.length = 0;
  await wait(3000);
  const gaps = [];
  for (const x of R.cs) { if (x === dropped) continue; for (let i = 1; i < x.snaps.length; i++) gaps.push(x.snaps[i] - x.snaps[i - 1]); }
  out.leaveMidMatch = {
    playersBefore: R.host.count() + 1, detectedInMs: ms, playersAfter: R.host.count(),
    snapsPerClientBefore: before,
    snapsPerSurvivor3s: R.cs.filter(x => x !== dropped).map(x => x.snaps.length),
    maxGapMs: gaps.length ? Math.max(...gaps) : -1,
    avgGapMs: gaps.length ? Math.round(gaps.reduce((a, b) => a + b, 0) / gaps.length) : -1,
  };
  R.stop();
}

/* ---------------- ٤) قطع الشبكة على لاعب واحد ---------------- */
{
  const R = await room(4);
  await wait(1500);
  const frame = b64enc(encodeFrame(new Int16Array(FRAME_SAMPLES).fill(2000), 3, null));
  const talk = setInterval(() => { for (const x of R.cs) { try { x.c.sendVoice(frame); } catch (e) {} } }, 20);
  await wait(1000);
  const victim = R.cs[1];
  R.hb.kill(victim.id);                       // الشبكة قطعت من ناحية اللاعب
  const t0 = Date.now();
  let closedMs = -1, dropMs = -1;
  for (let k = 0; k < 300; k++) {
    if (closedMs < 0 && victim.closed > 0) closedMs = Date.now() - t0;
    if (dropMs < 0 && R.host.count() < 4) dropMs = Date.now() - t0;
    if (closedMs >= 0 && dropMs >= 0) break;
    await wait(10);
  }
  for (const x of R.cs) x.snaps.length = 0;
  await wait(3000);
  clearInterval(talk);
  const gaps = [];
  const survivor = R.cs[0];
  for (let i = 1; i < survivor.snaps.length; i++) gaps.push(survivor.snaps[i] - survivor.snaps[i - 1]);
  out.netCut = {
    clientSawClosedInMs: closedMs, hostDroppedInMs: dropMs,
    playersAfter: R.host.count(), hostStillUp: R.host.up,
    survivorSnapsAfter3s: survivor.snaps.length,
    maxGapMs: gaps.length ? Math.max(...gaps) : -1,
    avgGapMs: gaps.length ? Math.round(gaps.reduce((a, b) => a + b, 0) / gaps.length) : -1,
  };
  R.stop();
}

/* ---------------- ٥) المضيف اتجمّد (شاشة مقفولة) ورجع ---------------- */
{
  const R = await room(4);
  await wait(1500);
  for (const x of R.cs) x.snaps.length = 0;
  const tFreeze = Date.now();
  clearInterval(R.pump);                     // الهوست وقف يحدّث = الشاشة اتقفلت
  await wait(8000);
  const duringFreeze = R.cs.map(x => x.snaps.length);
  const freezeEnd = Date.now();
  R.pump = setInterval(() => { R.host.update(0.02); for (const x of R.cs) x.c.update(0.02); }, 20);
  const tResume = Date.now();
  for (const x of R.cs) x.snaps.length = 0;
  await wait(2000);
  const afterResume = R.cs.map(x => x.snaps.length);
  out.hostFrozen = {
    freezeMs: freezeEnd - tFreeze,
    snapsDuringFreeze: duringFreeze,
    playersStillInRoom: R.host.count(),
    snapsIn2sAfterResume: afterResume,
    firstSnapAfterResumeMs: R.cs[0].snaps.length ? R.cs[0].snaps[0] - tResume : -1,
    hostStillUp: R.host.up,
  };
  R.stop();
}

console.log(JSON.stringify(out, null, 2));
process.exit(0);

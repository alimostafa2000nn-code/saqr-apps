/* =============================================================================
   wire.js — بروتوكول الغرفة: رسالة JSON واحدة في كل سطر (NDJSON)

   كل الاتصال (سيرفر Java أو أي ناقل تاني) بيشتغل بنفس الشكل:
     • كل رسالة = JSON + '\n'
     • مفيش بايتات باينري على السلك — الصوت بيتعمله base64 جوّه الرسالة
       (باكدج الصوت ٨٤ بايت → ١١٢ حرف، الفرق مش مستاهل بروتوكول باينري معقّد)
     • الرسائل اللي مش معروفة بتتجاهل (توافق للأمام)

   الرسائل (client → host):
     hello  {t:'hello', n:name, c:charIndex, tm:team}
     st     {t:'st', x,y,z,yw,pt,a:anim, hp, dd:dead}     ١٥ مرة/ثانية
     fire   {t:'fire', w:weapon, o:[x,y,z], d:[x,y,z]}
     hit    {t:'hit', to:playerId, dm:damage, hd:head}
     v      {t:'v', q:seq, b:base64}
     chat   {t:'chat', m:text}
     bye    {t:'bye'}

   الرسائل (host → client):
     welcome {t:'welcome', id, room, max, map, pl:[player...], srv:version}
     join    {t:'join', p:player}
     leave   {t:'leave', id}
     snap    {t:'snap', p:[[id,x,y,z,yw,pt,a,hp,dd]...]}
     fire    {t:'fire', id, w, o, d}
     hit     {t:'hit', from, dm, hd}
     v       {t:'v', id, q, b}
     chat    {t:'chat', id, m}
     err     {t:'err', c:'full'|'bad'|'closed'}
     pong    {t:'pong'}
   ============================================================================= */

export const PROTO = 3;
export const MAX_LINE = 8192;          // أطول سطر مقبول (الصوت ١١٢ حرف، فده واسع)
export const DEFAULT_PORT = 7777;

export function encode(msg) { return JSON.stringify(msg) + '\n'; }

/* decoder بيستقبل نص ويرجّع مصفوفة رسائل كاملة */
export function makeDecoder() {
  let buf = '';
  return function feed(chunk) {
    const out = [];
    if (typeof chunk !== 'string' || !chunk) return out;
    buf += chunk;
    let i;
    while ((i = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, i);
      buf = buf.slice(i + 1);
      if (!line) continue;
      try {
        const m = JSON.parse(line);
        if (m && typeof m === 'object' && typeof m.t === 'string') out.push(m);
      } catch (e) { /* سطر مش JSON: يتجاهل، مش بيكسر الغرفة */ }
    }
    if (buf.length > MAX_LINE) buf = '';   // سطر تالف بلا نهاية: نبدأ من جديد
    return out;
  };
}

const NUM = v => (typeof v === 'number' && isFinite(v) ? v : 0);
export const r2 = v => Math.round(NUM(v) * 100) / 100;

/* حالة لاعب مختصرة للسلك — نفس الترتيب اللي الغرفة بتقراه */
export function packState(p) {
  return [p.id | 0, r2(p.x), r2(p.y), r2(p.z), r2(p.yaw), r2(p.pitch),
    (p.anim || 'idle').slice(0, 12), Math.round(NUM(p.hp)), p.dead ? 1 : 0];
}

export function unpackState(a) {
  return {
    id: a[0] | 0, x: NUM(a[1]), y: NUM(a[2]), z: NUM(a[3]),
    yaw: NUM(a[4]), pitch: NUM(a[5]), anim: String(a[6] || 'idle'),
    hp: NUM(a[7]), dead: !!a[8],
  };
}

/* أسماء اللاعبين: نص عربي عادي، بس بنشيل أي حاجة تبوّظ الواجهة */
export function cleanName(s) {
  const v = String(s == null ? '' : s).replace(/[\u0000-\u001f<>]/g, '').trim();
  return v.slice(0, 16) || 'لاعب';
}

export function b64enc(bytes) {
  let s = '';
  for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
  return typeof btoa === 'function' ? btoa(s) : Buffer.from(bytes).toString('base64');
}

export function b64dec(str) {
  if (typeof atob === 'function') {
    const s = atob(str);
    const out = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
    return out;
  }
  return new Uint8Array(Buffer.from(str, 'base64'));
}

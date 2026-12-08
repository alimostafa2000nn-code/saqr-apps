/* ٩٥١ (طلب علي): تجميع أصوات اللعبة في ٤ حزم.
   المشكلة اللي بيحلها: ١٢٨ ملف صغير = ١٢٨ رحلة شبكة (~١٠ كيلو للملف، ١٧٠ms للرحلة).
   الحل: كل مجموعة في ملف واحد + فهرس أوفست/طول. المتصفح بيعمل طلب واحد لكل حزمة،
   وبعدها بنقطّع البايتات محليًا ونفك كل ملف لوحده — مفيش تغيير في جودة الصوت ولا حجمه.
   التوليد بيحصل في البناء (build.sh) فالفهرس جزء من الباندل، مش طلب زيادة. */
import { readdirSync, statSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const AUDIO = join(ROOT, 'www/assets/audio');
const OUT_JS = join(ROOT, 'src/audio-packs.js');

const GROUPS = {
  fire: ['weapons/', 'suppressed/', 'handling/', 'explosions/'],
  steps: ['footsteps/'],
  impact: ['impacts/', 'hitmarkers/'],
  ui: ['ui/', 'loot/'],
  free: ['__FREE__'],
};

function walk(dir, out = []) {
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, out);
    else if (/\.(ogg|mp3|wav)$/i.test(e)) out.push(p);
  }
  return out;
}

const all = walk(AUDIO);
// أبواب free: مستخدمة في WARM_UI — بتتحط في حزمة الواجهة بمفتاح free:<اسم>
const FREE = join(ROOT, 'www/assets/free/audio');
const freeAll = walk(FREE);
const freeDoors = ['door_open.ogg', 'door_close.ogg'].map(n => join(FREE, n)).filter(p => { try { return statSync(p).isFile(); } catch (e) { return false; } });
const packs = {};
for (const [g, prefixes] of Object.entries(GROUPS)) {
  const files = prefixes[0] === '__FREE__'
    ? freeAll
    : all.filter(p => {
    const rel = p.startsWith(FREE) ? 'free:' + p.slice(FREE.length + 1) : relative(AUDIO, p).split('\\').join('/');
    return prefixes.some(pre => rel.startsWith(pre));
  }).concat(g === 'ui' ? freeDoors : []);
  const chunks = [];
  const index = {};
  let off = 0;
  for (const p of files.sort()) {
    const rel = p.startsWith(FREE) ? 'free:' + p.slice(FREE.length + 1) : relative(AUDIO, p).split('\\').join('/');
    const b = readFileSync(p);
    index[rel] = [off, b.length];
    chunks.push(b);
    off += b.length;
  }
  const out = join(AUDIO, `pack-${g}.bin`);
  writeFileSync(out, Buffer.concat(chunks));
  packs[g] = { url: `assets/audio/pack-${g}.bin`, bytes: off, files: index };
  console.log(`pack-${g}: ${files.length} ملف · ${(off / 1024).toFixed(0)} كيلو`);
}

const js = `/* ٩٥١: فهرس حزم الصوت — مولّد آليًا بـscripts/pack-audio.mjs. متعدّلش بالإيد. */
export const PACKS = ${JSON.stringify(packs)};
const OWNER = {};
for (const g in PACKS) for (const k in PACKS[g].files) OWNER[k] = g;
export function packOf(key) { return OWNER[key] || null; }
export const PACK_TOTAL = ${Object.keys(packs).reduce((n, g) => n + packs[g].bytes, 0)};
`;
writeFileSync(OUT_JS, js);
console.log('src/audio-packs.js اتعمل');

// ٩٥١: الساحة بس — ambient ينزل والشمس تطلع (الإضاءة كانت مسطحة: amb 1.978 ≈ ضعف الشمس)
// ٩٥٢: الاختبار ده بينفّذ applyTOD فعلاً في sandbox، مش بس بيقرا نص الكود —
//       النسخة القديمة كانت بتقرا regex وتعدّي، والموديول كان بيرمي
//       ReferenceError: _ambK is not defined كل فريم (التعريف جوّه if (S.sun)، الاستخدام برّه).
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const SRC_PATH = process.argv[2] || new URL('../src/modules/lighting.js', import.meta.url).pathname;
const L = readFileSync(SRC_PATH, 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

/* ---------- فحص بنيوي ---------- */
ok(/export function litKFor\(mapId\)/.test(L), 'في دالة litKFor(معرّف الخريطة) للتفريع');
ok(/ambK: saha \? 0\.34 : 1/.test(L), 'معامل المحيط ٠٫٣٤ للساحة و١ لغيرها');
ok(/hemiK: saha \? 0\.60 : 1/.test(L), 'الهيمي معامل مستقل ٠٫٦٠ للساحة');
ok(/fillK: saha \? 4\.2 : 1/.test(L), 'الفيل الاتجاهي ×٤٫٢ للساحة');
ok(/_skySaha \? clamp\(\(sd\.y - 0\.08\) \/ 0\.20, 0, 1\)/.test(L), 'قبة الأزرق في الساحة من ~٥° مش من ٢٠°');
ok(/_skySaha \? \(0\.30 \+ 0\.30 \* warmK\)/.test(L), 'أفق الساحة دافي دايماً (٠٫٣+)');
// ٩٥٧: أرضية الصحرا ٢٤٠٠م ممنوعة على الساحة (ساحة ٦٤×٦٤ وسط رمل لا نهائي)
ok(/function buildFloor\(\) \{\s*\n\s*if \(S\.floor \|\| !S\.scene\) return;\s*\n[\s\S]{0,700}?if \(litKFor\(mapIdFromGlobals[\s\S]{0,120}?\.saha\) \{ S\.floorSkipped = true; return; \}/.test(L), 'buildFloor بتتخطى الساحة');
ok(/if \(litKFor\(_mid\)\.saha && S\.floor\)/.test(L), 'update بتشيل أرضية الصحرا لو الخريطة ساحة');
ok(/sunK: saha \? 1\.15 : 1/.test(L), 'الشمس ×١٫١٥ للساحة و١ لغيرها');
// ٩٥٣: applyTOD بيتنده قبل تحميل الخريطة، فلازم update يعيد النداء لما الـmap id يتغيّر
// ٩٦٦: الـnormalBias محسوب من مقاس ماب الظل الفعلي مش من الـpreset — الماب كانت ١٠٢٤ والـbias على ٢٠٤٨
ok(/const _msz = \(sun\.shadow\.mapSize && sun\.shadow\.mapSize\.x\) \|\| S\.preset\.shadowSize;/.test(L), 'الـtexel من مقاس الماب الفعلي');
ok(/const texel = \(2 \* S\.shadowExt\) \/ _msz;/.test(L), 'texel مقسوم على المقاس الفعلي');
ok(/S\.shadowPassLen = _wm\.length;/.test(L), 'أعلام الظل مربوطة بعدد ميشات العالم (حدث)، مش بعدّاد فريمات');
ok(/if \(want && S\.sun\.shadow\.mapSize\.x !== want\)/.test(L), 'مقاس ماب الظل بيترجع للـpreset لو حد غيّره');
// 966: blob contact shadow + shadow camera extent from arena size
ok(/function ensureBlobShadow\(\)/.test(L), 'blob shadow under player');
ok(/_blob\.position\.set\(P\.x, 0\.03, P\.z\)/.test(L), 'blob follows player');
// ٩٨٠ (قرار المالك): مدى كاميرا الظل ثابت ٤٥ متر حوالين اللاعب — قرار أداء مش قرار جودة.
// الظل كان بيترسم على مدى الساحة × معامل زاوية الشمس (١٣٥م) فكل هندسة المشهد كانت بتترسم مرتين.
ok(/const SHADOW_EXT = 45;/.test(L), 'shadow ext ثابتة ٤٥ متر (قرار أداء)');
ok(/S\.shadowExt = SHADOW_EXT;/.test(L) && !/2\.34 \/ tanEl/.test(L), 'shadow ext مش بتتمدد مع زاوية الشمس');
ok(/S\.sun\.shadow\.normalBias = \+\(\(\(2 \* S\.shadowExt\) \/ ms\) \* 1\.5\)\.toFixed\(3\)/.test(L), 'normalBias recomputed after ext change');
// 966c: casters = big meshes only (draw call budget)
ok(/const big = rad >= 2\.0 && tri >= 3000;/.test(L), 'casters = الميشات الكبيرة بس (العتبة ٣٠٠٠ مثلث — قرار أداء)');
// 970-972: shadow floor + textured assets keep their color + no olive band in the sky
ok(/function _shadowFloor\(m\)/.test(L), 'shadow floor for meshes lighting does not upgrade');
ok(/if \(mat\.color && mat\.color\.isColor && !mat\.map\) mat\.color\.lerp\(_ASSET_WHITE, ASSET_LIFT\);/.test(L), 'textured asset keeps its own color');
ok(/mat\.emissive\.setScalar\(ASSET_EMIT \* 0\.6\)/.test(L), 'textured asset gets a flat emissive floor only');
ok(/c\.g = min\(c\.g, max\(c\.r, c\.b\) \* 0\.99\);/.test(L), 'no olive/teal band in the sky gradient');
// 973-975: faded containers, emissive floor by luminance, warm desert haze without an olive band
ok(/if \(lum > 0\.55\) emit = 0\.05;/.test(L), 'emissive floor scales down for bright materials');
ok(/mat\.color\.clone\(\)\.lerp\(grey, 0\.45\)/.test(L), 'dark map-less materials desaturate toward grey (used steel)');
ok(/atmU\.uBase\.value\.setHex\(_skySaha \? 0x8FB8E8 : 0xA6D6F6\)/.test(L), 'saha sky base is less cyan');
ok(/atmU\.uHazeK\.value = \(_skySaha \? 40 : 26\)/.test(L), 'saha haze hugs the horizon');
ok(/if \(_skySaha\) atmU\.uHaze\.value\.setHex\(0xe8c08a\)/.test(L), 'saha haze starts from warm sand, not blue');
ok(/if \(_mid && _mid !== S\.litMapId\) \{\s*\n\s*S\.litMapId = _mid;\s*\n\s*applyTOD\(S\.hour\);/.test(L), 'update بيعيد applyTOD أول ما الـmap id يتغيّر');
ok(/S\.amb\.intensity = 1\.10 \* \(p\.hemiI \|\| 1\) \* _ambK;/.test(L), 'S.amb مضروب في _ambK');
ok(/S\.hemi\.intensity = p\.hemiI \* 0\.60 \* _hemiK;/.test(L), 'S.hemi مضروب في _hemiK');
ok(/S\.fill\.intensity = \(0\.06 \+ p\.hemiI \* 0\.05\) \* _fillK;/.test(L), 'S.fill مضروب في _fillK');
ok(/S\.sun\.intensity = p\.sunI \* 3\.40 \* sunF \* _sunK;/.test(L), 'الشمس مضروبة في _sunK');

/* ---------- تنفيذ applyTOD فعلياً ---------- */
function extractFn(src, name) {
  const i = src.indexOf('function ' + name + '(');
  if (i < 0) throw new Error('الدالة ' + name + ' مش موجودة');
  let depth = 0, k = src.indexOf('{', i);
  for (; k < src.length; k++) {
    const c = src[k];
    if (c === '{') depth++;
    else if (c === '}') { depth--; if (depth === 0) { k++; break; } }
  }
  const body = src.slice(i, k);
  if (!body.trimEnd().endsWith('}')) throw new Error('استخراج ' + name + ' وقع في نص الدالة');
  return body;
}

function mkColor() {
  return { hex: 0, setHex(h) { this.hex = h; return this; }, copy() { return this; }, lerp() { return this; }, clone() { return mkColor(); } };
}
function mkVec(y = 0.8) {
  return { x: 0.4, y, z: 0.3, set(x, yy, z) { this.x = x; this.y = yy; this.z = z; return this; }, copy() { return this; } };
}
const mkLight = () => ({ intensity: 0, color: mkColor(), groundColor: mkColor(), castShadow: false });

// القيم الأساسية مقاسة من __LIGHTS() على البيلد قبل التعديل:
//   sun 5.212 = p.sunI × 3.40  →  p.sunI = 1.53294
//   amb 1.228 = 1.10 × hemiI   →  hemiI  = 1.11636
//   hemi 0.67 = hemiI × 0.60
const SUN_I = 5.212 / 3.40, HEMI_I = 0.67 / 0.60;
const FILL = 0.08;   // FILL_AMBIENT من main.js:1575 — مش بتاعي، بيتجمع في __LIGHTS

function litKOf(mapId) {
  const base = { mapIdFromGlobals: () => mapId, String, Math, JSON, Number, Object, Array, Boolean, Error };
  const sandbox = new Proxy(base, { has: () => true, get: (t, k) => (k in t ? t[k] : undefined) });
  vm.createContext(sandbox);
  return vm.runInContext(extractFn(L, 'litKFor') + '\n;litKFor(' + JSON.stringify(mapId) + ');', sandbox);
}
function runApplyTOD(mapId) {
  const S = { sun: mkLight(), amb: mkLight(), hemi: mkLight(), fill: null, scene: null, renderer: null,
    preset: { exposure: 0.997, shadow: true, shadowSize: 2048 }, sunDir: mkVec() };
  const p = { zen: mkColor(), hor: mkColor(), gnd: mkColor(), sun: mkColor(), sunI: SUN_I, hemiI: HEMI_I,
    hemiSky: mkColor(), hemiGnd: mkColor(), shadow: true, exp: 1 };
  const base = {
    S, p, todAt: () => p,
    THREE: { Color: mkColor, Vector3: mkVec },
    clamp: (x, a, b) => Math.min(b, Math.max(a, x)),
    sunDir: (h, out) => out.set(0.4, 0.8, 0.3),
    skyUniforms: { uTop: { value: mkColor() }, uHor: { value: mkColor() }, uGnd: { value: mkColor() },
      uSunCol: { value: mkColor() }, uHazeCol: { value: mkColor() }, uHaze: { value: 0 }, uSunDir: { value: mkVec() } },
    desat: () => {}, summarizeLights: () => ({}), applyAtmos: () => {}, hazeLock: () => {},
    EXPO_K: 1, expoK: () => 1, _cA: mkColor(),
    mapIdFromGlobals: () => mapId, window: {}, console: { warn() {}, log() {} },
    Math, JSON, Number, Object, Array, String, Boolean, Error, isFinite,
  };
  // has() بيعترف بالمفاتيح المعروفة بس — أي معرّف مش معرّف بيرمي ReferenceError
  // زي ما المتصفح بيعمل بالظبط (الـProxy المفتوح كان بيحوّل الغلطة لـNaN ويداريها).
  const sandbox = new Proxy(base, {
    has: () => true,
    get: (t, k) => {
      if (typeof k === 'symbol' || k === 'globalThis') return t[k];
      if (k in t) return t[k];
      throw new ReferenceError(k + ' is not defined');
    },
  });
  vm.createContext(sandbox);
  const src = extractFn(L, 'litKFor') + '\n' + extractFn(L, 'applyTOD') + '\n;applyTOD(10.5);';
  vm.runInContext(src, sandbox, { timeout: 5000 });
  return { sun: S.sun.intensity, amb: S.amb.intensity, hemi: S.hemi.intensity };
}

const sahaK = litKOf('map_arena_saha'), townK = litKOf('map_classic_falcon');
ok(townK.ambK === 1 && townK.hemiK === 1 && townK.sunK === 1 && townK.fillK === 1, 'البلدة كل معاملاتها ١');
ok(sahaK.sky === true && townK.sky === false, 'علم سما الساحة true والبلدة false');
let saha = null, town = null, threw = null;
try { saha = runApplyTOD('map_arena_saha'); } catch (e) { threw = String(e && e.message || e); }
ok(threw === null, 'applyTOD بتشتغل على الساحة من غير استثناء' + (threw ? ' — رمى: ' + threw : ''));
try { town = runApplyTOD('map_classic_falcon'); } catch (e) { threw = String(e && e.message || e); }
ok(threw === null, 'applyTOD بتشتغل على البلدة من غير استثناء' + (threw ? ' — رمى: ' + threw : ''));

/* ٩٥٩: ضباب/قبة تحت الأفق للساحة لازم يبقى هوا ترابي أحمر مش رملي باهت */
{
  const src = readFileSync(SRC_PATH, 'utf8');
  ok(/const _sahaHazeC = new THREE\.Color\(0x9a7351\)/.test(src), 'هوا الساحة 0x9a7351 معرّف في lighting.js');
  ok(/litKFor\(_mid\)\.saha \? _sahaHazeC : _sandHaze/.test(src), 'الضباب بيختار هوا الساحة للساحة والرملي لغيره');
  const ch = h => [((h >> 16) & 255) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255];
  const rb = h => { const r = ch(h)[0], b = ch(h)[2]; return r / Math.max(1e-6, b); };
  const lum = h => { const c = ch(h); return 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]; };
  const RED = 0x9a7351, SAND = 0xc9b08a;
  ok(rb(RED) > 1.7 && rb(RED) > rb(SAND), 'هوا الساحة أدفأ من الرملي (R/B: ' + rb(RED).toFixed(2) + ' مقابل ' + rb(SAND).toFixed(2) + ')');
  ok(lum(RED) < lum(SAND), 'هوا الساحة أغمق من الرملي (L: ' + lum(RED).toFixed(3) + ' مقابل ' + lum(SAND).toFixed(3) + ')');
  ok(/if \(litKFor\(mapIdFromGlobals\(window\)\)\.saha\) \{/.test(src), 'الخلط بيحصل في applyAtmos (آخر كاتب للون الضباب) مش في applyTOD');
  ok(/atmU\.uGndCol\.value\.copy\(S\.scene\.fog\.color\)/.test(src), 'قبة ما تحت الأفق بتاخد نفس لون الضباب بعد الخلط');
}

/* 964: suqaf/hitat el-dakhel fel saha mesh aswad
   البوابة بقت بتتقيس بمعرّف الماب كمان مش بـ wallTex لوحده: البوابة القديمة كانت
   بتفلت على الساحة لما wallTex يبقى فاضي. الاختبار بيقرا شرط البوابة واللون من
   الملف، وبعدين **بينفّذ** تعبير البوابة في sandbox على حالات مختلفة — مش نص بس. */
{
  const ins = readFileSync(new URL("../src/modules/interiors.js", import.meta.url), "utf8");
  ok(ins.indexOf("const _sahaInt = !!((S.ctx && S.ctx.wallTex) || /saha/.test(_mid))") >= 0, "gate el saha fe interiors.js: wallTex aw mapId feh saha");
  const n = ins.split("emissive: _sahaInt ? 0x5f5749").length - 1;
  ok(n >= 9, "9 mawad dakheleya 3ala el a2al wakhda emissive lel saha bas: " + n);
  ok(!/emissive: _sahaInt \? 0x2a2520/.test(ins), 'اللون القديم 0x2a2520 اتشال من كل المواضع');
  const gate = ins.match(/const _mid = String\(\(S && S\.mapId\)[\s\S]{0,300}?const _sahaInt = [^\n]*\n/);
  ok(!!gate, 'لقيت تعبير البوابة (_mid + _sahaInt) في interiors.js');
  if (gate) {
    const evalGate = (S) => new Function('S', gate[0] + '\nreturn _sahaInt;')(S);
    const cases = [
      [{ mapId: 'map_arena_saha' }, true, 'الساحة بمعرّف الماب'],
      [{ mapId: 'map_classic_falcon' }, false, 'البلدة بمعرّف الماب'],
      [{ mapId: 'map_desert_night' }, false, 'ماب تاني مش ساحة'],
      [{}, false, 'من غير معرّف خريطة ولا wallTex'],
      [{ mapId: 'map_classic_falcon', ctx: { wallTex: {} } }, true, 'wallTex موجود = داخلي حتى على البلدة'],
      [{ ctx: { json: { meta: { map_id: 'map_arena_saha' } } } }, true, 'المعرّف جاي من ctx.json.meta.map_id'],
    ];
    for (const [S, want, label] of cases) {
      let got, err = null;
      try { got = evalGate(S); } catch (e) { err = String(e && e.message || e); }
      ok(err === null && got === want, 'بوابة الساحة سلوكياً: ' + label + ' → ' + (err ? 'رمى ' + err : got));
    }
  }
}
if (saha && town) {
  console.log('  saha', JSON.stringify(saha), 'town', JSON.stringify(town));
  const near = (a, b, t = 1e-6) => Math.abs(a - b) <= t;
  ok(Number.isFinite(saha.sun) && Number.isFinite(saha.amb) && Number.isFinite(saha.hemi), 'أرقام الساحة كلها أرقام حقيقية (مش NaN)');
  ok(near(saha.sun, 5.212 * sahaK.sunK, 1e-6), 'شمس الساحة = ٥٫٢١٢ × ١٫١٥ = ٥٫٩٩٤ → ' + saha.sun.toFixed(4));
  ok(near(saha.amb, 1.2283 * sahaK.ambK, 1e-3), 'محيط الساحة = ١٫٢٢٨ × ' + sahaK.ambK + ' → ' + saha.amb.toFixed(4));
  ok(near(saha.hemi, 0.67 * sahaK.hemiK, 1e-6), 'هيمي الساحة = ٠٫٦٧ × ' + sahaK.hemiK + ' → ' + saha.hemi.toFixed(4));
  const total = saha.amb + saha.hemi + FILL;
  ok(total >= 0.85 && total <= 1.20, 'إجمالي محيط الساحة مع المالئ في المدى ٠٫٨٥–١٫٢٠ (تفاصيل في الظل، مش فلات ١٫٩٧٨): ' + total.toFixed(3));
  // البلدة: نفس أرقام ما قبل التعديل بالحرف
  ok(near(town.sun, 5.212, 1e-6), 'شمس البلدة ما اتغيرتش: ' + town.sun.toFixed(4));
  ok(near(town.amb, 1.2283, 1e-3), 'محيط البلدة ما اتغيرش: ' + town.amb.toFixed(4));
  ok(near(town.hemi, 0.67, 1e-6), 'هيمي البلدة ما اتغيرش: ' + town.hemi.toFixed(4));
  ok(near(town.amb + town.hemi + FILL, 1.9783, 1e-3), 'إجمالي محيط البلدة ١٫٩٧٨ زي ما كان');
}
console.log(fail ? 'FAILED ' + fail : 'ALL OK ' + pass);
process.exit(fail ? 1 : 0);

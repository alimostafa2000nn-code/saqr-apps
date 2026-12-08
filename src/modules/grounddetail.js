// src/modules/grounddetail.js — تفاصيل أرضية الصحرا: حبيبات قريبة، تباين لوني على مسافات
// عشرات الأمتار، وتموّجات (ريبل) في النرمال. الوحدة مستقلة تماماً: بتحمّل صورها بنفسها
// من assets/env/ground/ وبترجّع مادة MeshStandardMaterial جاهزة، مفيش أي اعتماد على موديول تاني.
//
// الحيلة اللي بتقتل التكرار: نفس التكستشر بتتقرا بمقاسين (٤م و٢٦٫٤٧م) وبتتخلط — التكرار
// بيبان في مقاس واحد، لكن خلط مقاسين + ماكرو ٢٤٠م بيكسر الشبكة. النسبة بينهم ٦٫٦١٨ (الذهبية)
// مش عدد صحيح: لو كانت ٦٫٥ (٤ و٢٦) الطبقتين بيتطابقوا كل ٥٢ متر والخلط ميكسرش حاجة هناك. التفاصيل الصغيرة
// بتخف بالمسافة (smoothstep) عشان مفيش شيمر في الأفق.
//
// الاستخدام: sandGround({ sizeM }) — sizeM = طول ضلع المستوى بالمتر (بيحدد عدد التكرارات).

import * as THREE from 'three';

const BASE = 'assets/env/ground/';
const TL = new THREE.TextureLoader();

let colorTex = null, normTex = null, macroTex = null;
const made = [];

function onePixel(v) {
  const t = new THREE.DataTexture(new Uint8Array([v, v, v, 255]), 1, 1);
  t.needsUpdate = true;
  return t;
}
const PH_COLOR = onePixel(214), PH_NORM = onePixel(128), PH_MACRO = onePixel(128);

function patch() {
  if (!colorTex || !normTex || !macroTex) return;
  for (const m of made) {
    m.map = colorTex;
    m.normalMap = normTex;
    m.needsUpdate = true;
    const sh = m.userData.gdShader;
    if (sh) sh.uniforms.uMacroMap.value = macroTex;
  }
}

function load(url, cs, set) {
  TL.load(url, (t) => {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.colorSpace = cs;
    t.anisotropy = 8;
    t.generateMipmaps = true;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.needsUpdate = true;
    set(t);
    patch();
  }, undefined, () => { /* لو الصورة مش موجودة: المادة بتفضل على البكسل الواحد */ });
}

load(BASE + 'ground_sand_color.jpg', THREE.SRGBColorSpace, (t) => { colorTex = t; });
load(BASE + 'ground_sand_normal.jpg', THREE.NoColorSpace, (t) => { normTex = t; });
load(BASE + 'ground_macro.jpg', THREE.NoColorSpace, (t) => { macroTex = t; });

const HEAD = [
  'uniform sampler2D uMacroMap;',
  'uniform float uNear, uFar, uMacro, uFade0, uFade1, uShadeLo, uShadeHi;',
  // ٨٥٧: تشبّع + تلوين للخريطة. صورة الرمل (ground_sand_color.jpg) متوسطها (172,151,107)
  // أي B−R −65: بنّي مشبع، فأي لون باهت بيتحط على المادة بيتضرب فيها ويطلع بنّي تاني.
  // uSat=0 بيحوّل الخريطة للومينانس بس، وuTint بيرجّعها للهدف الفاتح — التفاصيل (الحبيبات)
  // بتفضل، التشبّع البني بيروح.
  'uniform vec3 uTint;',
  'uniform float uGrass;',
  'uniform vec3 uGreenLo, uGreenHi;',
  'uniform float uSat;',
  'varying float vGD;',
  '',
].join('\n');

const MAP_CHUNK = [
  '#ifdef USE_MAP',
  '  vec3 gNear = texture2D( map, vMapUv * uNear ).rgb;',
  '  vec3 gFar = texture2D( map, vMapUv * uFar ).rgb;',
  '  float gFade = smoothstep( uFade0, uFade1, vGD );',
  // ٨٧٢: البعيد بياخد ١٠٠٪ من الوزن عند gFade=1. الصيغة القديمة كانت mix(gNear, mix(gNear,gFar,0.55), gFade)
  // أي الـ٤م كان بيفضل شايل ٤٥٪ من الوزن على ١٧٠م — طبقة تفاصيل قريبة مش المفروض تفضل للآخر.
  '  vec3 gCol = mix( gNear, gFar, gFade );',
  '  float gMacro = texture2D( uMacroMap, vMapUv * uMacro ).r;',
  '  gCol *= mix( uShadeLo, uShadeHi, gMacro );',
  '  gCol.r *= mix( 1.03, 0.96, gMacro );',
  '  float gL = dot( gCol, vec3( 0.2126, 0.7152, 0.0722 ) );',
  '  gCol = mix( vec3( gL ), gCol, uSat ) * uTint;',
  '  vec3 gGrass = mix( uGreenLo, uGreenHi, clamp( gL * 1.7, 0.0, 1.0 ) );',
  '  gCol = mix( gCol, gGrass, uGrass );',
  '  diffuseColor.rgb *= gCol;',
  '#else',
  '  #include <map_fragment>',
  '#endif',
].join('\n');

const NORMAL_CHUNK = [
  '#ifdef USE_NORMALMAP_TANGENTSPACE',
  '  vec3 gN = texture2D( normalMap, vNormalMapUv * uNear ).xyz * 2.0 - 1.0;',
  '  gN.xy *= normalScale;',
  '  gN = mix( vec3( 0.0, 0.0, 1.0 ), gN, 1.0 - smoothstep( uFade0, uFade1 * 1.35, vGD ) );',
  '  normal = normalize( tbn * gN );',
  '#else',
  '  #include <normal_fragment_maps>',
  '#endif',
].join('\n');

// مادة أرضية رملية. opts: { sizeM, nearTile=4, farTile=26.47, macroTile=240, fade0=45, fade1=170,
//   color, roughness, normalScale, shadeLo, shadeHi, sat, tint:[r,g,b] }
export function sandGround(opts) {
  const o = opts || {};
  const sizeM = Math.max(4, o.sizeM || 100);
  const uni = {
    uNear: { value: sizeM / (o.nearTile || 4.0) },
    uFar: { value: sizeM / (o.farTile || 26.47) },
    uMacro: { value: sizeM / (o.macroTile || 240.0) },
    uFade0: { value: o.fade0 === undefined ? 45 : o.fade0 },
    uFade1: { value: o.fade1 === undefined ? 170 : o.fade1 },
    uShadeLo: { value: o.shadeLo === undefined ? 0.80 : o.shadeLo },
    uShadeHi: { value: o.shadeHi === undefined ? 1.16 : o.shadeHi },
    uMacroMap: { value: macroTex || PH_MACRO },
    uSat: { value: o.sat === undefined ? 1.0 : o.sat },
    /* ٩٤٠: نجيلة = قناع لومينانس + تدرّج أخضر. ضرب الخريطة الرملية في tint بيدّي زيتي
       (الأصفر في الرمل بيقفل الأخضر)، فبنقرا luminance بس ونركّب الأخضر منه. */
    uGrass: { value: o.grass ? 1 : 0 },
    uGreenLo: { value: new THREE.Color(0x16260b) },
    uGreenHi: { value: new THREE.Color(0x4d7024) },
    uTint: { value: new THREE.Vector3(
      o.tint ? o.tint[0] : 1, o.tint ? o.tint[1] : 1, o.tint ? o.tint[2] : 1) },
  };
  const mat = new THREE.MeshStandardMaterial({
    color: o.color === undefined ? 0xffffff : o.color,
    roughness: o.roughness === undefined ? 0.97 : o.roughness,
    metalness: 0,
    map: colorTex || PH_COLOR,
    normalMap: normTex || PH_NORM,
    normalScale: new THREE.Vector2(o.normalScale === undefined ? 1.0 : o.normalScale,
      o.normalScale === undefined ? 1.0 : o.normalScale),
  });
  mat.userData.gd = { sizeM: sizeM, uni: uni };
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uNear = uni.uNear;
    sh.uniforms.uFar = uni.uFar;
    sh.uniforms.uMacro = uni.uMacro;
    sh.uniforms.uFade0 = uni.uFade0;
    sh.uniforms.uFade1 = uni.uFade1;
    sh.uniforms.uShadeLo = uni.uShadeLo;
    sh.uniforms.uShadeHi = uni.uShadeHi;
    sh.uniforms.uMacroMap = uni.uMacroMap;
    sh.uniforms.uSat = uni.uSat;
    sh.uniforms.uGrass = uni.uGrass;
    sh.uniforms.uGreenLo = uni.uGreenLo;
    sh.uniforms.uGreenHi = uni.uGreenHi;
    sh.uniforms.uTint = uni.uTint;
    sh.vertexShader = 'varying float vGD;\n' + sh.vertexShader.replace(
      '#include <project_vertex>',
      '#include <project_vertex>\n\tvGD = - mvPosition.z;');
    sh.fragmentShader = HEAD + '\n' + sh.fragmentShader
      .replace('#include <map_fragment>', MAP_CHUNK)
      .replace('#include <normal_fragment_maps>', NORMAL_CHUNK);
    mat.userData.gdShader = sh;
  };
  mat.customProgramCacheKey = () => 'grounddetail-v2';
  made.push(mat);
  return mat;
}

export function groundStats() {
  return { ready: !!(colorTex && normTex && macroTex), materials: made.length,
    sizeM: made.length ? made[0].userData.gd.sizeM : 0 };
}

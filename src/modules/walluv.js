// ٩٣٦: مقياس تكستشر الحيطة على مقاس الوش الحقيقي.
// المشكلة: حيطة المخزن الكبيرة بتتبني من بوكس وحدة (١×١×١) وبتتكبر بمصفوفة المثيل،
// والـUV ٠..١ على كل وش، والتكرار ١×١ → بلاطة خرسانة واحدة ممدودة على ٣٠م.
// الحل: بنضرب الـUV في مقاس الوش بالمتر (من مقياس المثيل في الشيدر) ونقسم على TILE.
export const WALL_TILE_M = 3.0;

/* نفس القاعدة اللي في الشيدر بالظبط، بس في JS عشان تتختبر:
   الوش اللي عموده ±x بيمد u على z، واللي عموده ±y بيمد u على x وv على z،
   وغير كده (وشوش ±z) u على x وv على y. */
export function boxUvSpan(sx, sy, sz, nx, ny, nz, tile) {
  const ax = Math.abs(nx), ay = Math.abs(ny), az = Math.abs(nz);
  const su = ax > 0.5 ? sz : sx;
  const sv = ay > 0.5 ? sz : sy;
  return [su / tile, sv / tile];
}

/* GLSL بيتحط بعد uv_vertex: بيقرا مقياس المثيل (instanceMatrix) بدل ما يبني بوكس لكل مقاس. */
export const BOX_UV_GLSL = `
#if defined( USE_UV ) && defined( USE_INSTANCING )
  vec3 _ws = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
  vec3 _wn = abs(normal);
  float _wu = _wn.x > 0.5 ? _ws.z : _ws.x;
  float _wv = _wn.y > 0.5 ? _ws.z : _ws.y;
  vUv = uv * vec2(_wu, _wv) / uWallTile;
#endif
`;

export function applyBoxUvScale(mat, tile) {
  const T = tile || WALL_TILE_M;
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uWallTile = { value: T };
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uWallTile;')
      .replace('#include <uv_vertex>', '#include <uv_vertex>' + BOX_UV_GLSL);
  };
  mat.customProgramCacheKey = () => 'walluv' + T;
  return mat;
}

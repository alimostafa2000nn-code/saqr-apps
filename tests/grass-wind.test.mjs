// ٩٩٣: الريح على العشب الطويل — حارس إن الإزاحة موجودة ومربّعة في الارتفاع (القاعدة ثابتة).
import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';

const src = fs.readFileSync(new URL('../src/modules/worldart.js', import.meta.url), 'utf8');

test('993: tallGrass material injects wind in the vertex shader', () => {
  assert.match(src, /if \(s\.name === 'tallGrass'\) \{\s*\n\s*mat\.onBeforeCompile/);
  assert.match(src, /uniform float uTime/);
  assert.match(src, /transformed\.x \+= _ws \* _wy \* _wy/);
  assert.match(src, /customProgramCacheKey = \(\) => 'tallgrass-wind'/);
});

test('993: one shared time uniform, started once', () => {
  assert.match(src, /const _windU = \{ value: 0 \}/);
  assert.match(src, /if \(_windOn \|\| typeof requestAnimationFrame !== 'function'\) return/);
});

test('994: grass stays off the road lane and under knee height', () => {
  assert.match(src, /function laneHit\(x, z, pad\)/);
  assert.match(src, /!laneHit\(cx, cz, 4\.8\) && !blocked\(cx, cz, 4\.8\)/);
  assert.match(src, /laneHit\(x, zz, 3\.6\)/);
  assert.match(src, /const h = 0\.38 \+ rnd\(\) \* 0\.22/);
});

// الإيدين الإجرائية كانت ٢٦ ميش منفصلين (كل واحد draw call) — بقت ميش واحد مدموج
// بخامة واحدة. التيست ده بيحمي إن العدد مايرجعش يتفرّع تاني.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { attachHands } from '../src/modules/wpnmesh.js';

test('attachHands بيركّب ميشين بس على الـviewmodel', () => {
  const parent = new THREE.Group();
  attachHands(parent, null, {});
  assert.equal(parent.children.length, 2, 'ميشين: كف + كم');
  const m = parent.children[0];
  assert.ok(m.isMesh, 'لازم يكون Mesh');
  assert.equal(m.name, 'fp_hands');
});

test('الإيدين المدموجين بخامة واحدة اسمها wpn_glove', () => {
  const parent = new THREE.Group();
  attachHands(parent, null, {});
  const m = parent.children[0];
  assert.ok(!Array.isArray(m.material), 'خامة واحدة مش مصفوفة');
  assert.equal(m.material.name, 'wpn_glove');
  const g = m.geometry;
  assert.ok(g.attributes.position && g.attributes.position.count > 1000, 'هندسة مدموجة حقيقية');
  assert.ok(g.attributes.normal, 'فيه نورمالز');
  assert.ok(g.attributes.color, 'فيه تظليل لكل جزء');
  assert.equal(m.material.vertexColors, true, 'الفيرتكس كولور مفعّل عشان الصوابع تبان');
});

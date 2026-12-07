import test from 'node:test';
import assert from 'node:assert/strict';
import * as mm from '../src/modules/modelmap.js';

test('أسماء اللعبة بتقبل نفسها (no-op)', () => {
  for (const b of mm.BONE_NAMES) assert.equal(mm.boneName(b), b, b);
  for (const c of mm.CLIP_NAMES) assert.equal(mm.clipName(c), c, c);
});

test('أسماء ميكسامو بتتحول لأسماء اللعبة', () => {
  assert.equal(mm.boneName('mixamorig:Hips'), 'hips');
  assert.equal(mm.boneName('mixamorigLeftArm'), 'upperarm_l');
  assert.equal(mm.boneName('mixamorigRightForeArm'), 'forearm_r');
  assert.equal(mm.boneName('mixamorigLeftUpLeg'), 'thigh_l');
  assert.equal(mm.boneName('mixamorigRightLeg'), 'shin_r');
  assert.equal(mm.boneName('mixamorigLeftToeBase'), 'toe_l');
});

test('أسماء بلندر بنقطة بتتحول', () => {
  assert.equal(mm.boneName('UpperArm.L'), 'upperarm_l');
  assert.equal(mm.boneName('Thigh.R'), 'thigh_r');
  assert.equal(mm.boneName('Spine1'), 'spine1');
});

test('أسماء الكليبات بالمسافات والحروف الكبيرة', () => {
  assert.equal(mm.clipName('Rifle Idle'), 'idle');
  assert.equal(mm.clipName('Crouch Walk'), 'crouch_walk');
  assert.equal(mm.clipName('ProneIdle'), 'prone_idle');
  assert.equal(mm.clipName('death'), 'death');
});

test('اسم غريب بيرجع null مش تخمين', () => {
  assert.equal(mm.boneName('Tail_01'), null);
  assert.equal(mm.clipName('Macarena'), null);
});

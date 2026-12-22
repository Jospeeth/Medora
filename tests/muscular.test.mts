import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { elbowFrame, elbowMeshMotion, maxElbowAngle } from '../src/features/muscles/elbow-motion.ts';

test('the elbow keeps the humerus fixed and switches the active muscle group', () => {
  const flexion = elbowFrame(200, 'flexion');
  const extension = elbowFrame(45, 'extension');
  assert.equal(flexion.angle, maxElbowAngle);
  assert.deepEqual(elbowMeshMotion('humerus', flexion), [0, 0, 0]);
  assert.deepEqual(elbowMeshMotion('radius', flexion), elbowMeshMotion('ulna', flexion));
  assert.ok(elbowMeshMotion('radius', flexion)[0] < 0);
  assert.ok(elbowMeshMotion('biceps', flexion)[2] > 0 && elbowMeshMotion('brachialis', flexion)[2] > 0);
  assert.equal(elbowMeshMotion('triceps', flexion)[2], 0);
  assert.ok(elbowMeshMotion('triceps', extension)[2] > 0);
  assert.equal(elbowMeshMotion('biceps', extension)[2], 0);
  assert.equal(elbowFrame(-1, 'extension').angle, 0);
});

test('the local models contain every catalog group and carry the atlas attribution', () => {
  const catalog = JSON.parse(readFileSync(new URL('../src/content/muscle-model.json', import.meta.url), 'utf8'));
  for (const variant of ['atlas', 'elbow'] as const) {
    const bytes = readFileSync(new URL(`../assets/muscular-${variant}.glb`, import.meta.url));
    const model = JSON.parse(bytes.subarray(20, 20 + bytes.readUInt32LE(12)).toString());
    assert.match(model.asset.copyright, /Z-Anatomy.*CC-BY-SA 4.0/);
    assert.deepEqual(model.nodes.map((node: { name: string }) => node.name),
      catalog[variant].map((item: { id: string }) => item.id));
  }
});

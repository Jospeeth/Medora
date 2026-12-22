import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { impulseAt, impulseStarts } from '../src/features/nervous/impulse.ts';

test('the impulse depolarizes, recovers, conducts and triggers synaptic release in order', () => {
  assert.deepEqual(impulseStarts.map(time => impulseAt(time, true).phase), [0, 1, 2, 3, 4]);
  assert.equal(impulseAt(0, true).voltage, -70);
  assert.equal(impulseAt(.13, true).voltage, -55);
  assert.equal(impulseAt(.27, true).voltage, 34);
  assert.equal(impulseAt(.39, true).voltage, -79);
  assert.equal(impulseAt(.43, true).voltage, -70);
  assert.equal(impulseAt(.70, true).synapse, 0);
  assert.ok(impulseAt(.90, true).synapse > 0);
  assert.equal(impulseAt(1, false).synapse, 1);
});

test('myelin activates successive nodes and changes transit speed', () => {
  const frames = Array.from({ length: 36 }, (_, index) => impulseAt(.43 + index / 100, true));
  assert.deepEqual([...new Set(frames.map(frame => frame.node))], [0, 1, 2, 3, 4]);
  assert.ok(impulseAt(.62, true).conduction > impulseAt(.62, false).conduction);
  assert.equal(impulseAt(.79, false).conduction, 1);
});

test('the local model covers both hemispheres, the brainstem, cerebellum and the entire source cord', () => {
  const bytes = readFileSync(new URL('../assets/nervous.glb', import.meta.url));
  const model = JSON.parse(bytes.subarray(20, 20 + bytes.readUInt32LE(12)).toString());
  assert.match(model.asset.copyright, /BodyParts3D.*Human Reference Atlas/);
  assert.deepEqual(model.nodes.map((node: { name: string }) => node.name), [
    'left-hemisphere', 'right-hemisphere', 'diencephalon', 'cerebellum', 'midbrain', 'pons',
    'medulla', 'ventricles', 'cord-cervical', 'cord-thoracic', 'cord-lumbar', 'cord-sacral'
  ]);
  const bounds = (index: number) => model.accessors[model.meshes[index].primitives[0].attributes.POSITION];
  const cord = [8, 9, 10, 11].map(bounds);
  assert.ok(cord[0].max[1] - cord[3].min[1] > .45);
  assert.ok(Math.abs(bounds(6).min[1] - cord[0].max[1]) < .005);
  for (let index = 1; index < cord.length; index++) {
    assert.ok(Math.abs(cord[index - 1].min[1] - cord[index].max[1]) < .005);
  }
});

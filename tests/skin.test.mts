import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { skinResponse } from '../src/features/skin/thermoregulation.ts';
import { skinStructures } from '../src/content/skin.ts';

test('cold reduces cutaneous flow and humidity limits evaporative cooling during heat', () => {
  const cold = skinResponse('cold', false);
  const neutral = skinResponse('neutral', false);
  const heat = skinResponse('heat', false);
  const humid = skinResponse('heat', true);
  assert.ok(cold.bloodFlow < neutral.bloodFlow && neutral.bloodFlow < heat.bloodFlow);
  assert.ok(heat.sweat > cold.sweat);
  assert.equal(humid.sweat, heat.sweat);
  assert.ok(humid.evaporation < heat.evaporation);
});

test('the bundled teaching cutaway has a mesh for each selectable structure', () => {
  const bytes = readFileSync(new URL('../assets/skin.glb', import.meta.url));
  const model = JSON.parse(bytes.subarray(20, 20 + bytes.readUInt32LE(12)).toString());
  assert.deepEqual(model.nodes.map((node: { name: string }) => node.name), skinStructures.map(item => item.id));
});

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { lymphAt, lymphEnd, lymphRoute, lymphStages } from '../src/features/lymphatic/lymph-flow.ts';

test('the marker follows the registered path from inguinal nodes to the left venous angle', () => {
  assert.deepEqual(lymphStages.map(step => lymphAt(step).phase), [0, 1, 2, 3, 4, 5]);
  for (let index = 0; index <= lymphEnd; index++) {
    assert.deepEqual(Array.from(new Float32Array(lymphAt(index).point)), Array.from(lymphRoute.slice(index * 3, index * 3 + 3)));
  }
  assert.ok(lymphAt(lymphEnd).point[0] > 0);
  assert.ok(lymphAt(lymphEnd).point[1] > lymphAt(0).point[1]);
  assert.deepEqual(lymphAt(100), lymphAt(lymphEnd));
});

test('the bundled atlas contains the nodes, venous references and lymphoid organs with attribution', () => {
  const bytes = readFileSync(new URL('../assets/lymphatic.glb', import.meta.url));
  const model = JSON.parse(bytes.subarray(20, 20 + bytes.readUInt32LE(12)).toString());
  assert.match(model.asset.copyright, /Z-Anatomy.*CC-BY-SA 4.0/);
  assert.deepEqual(model.nodes.map((node: { name: string }) => node.name),
    ['inguinal', 'iliac', 'lumbar', 'venous-angle', 'thymus', 'spleen']);
});

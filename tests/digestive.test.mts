import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { transitAt, transitPhaseStarts } from '../src/features/digestive/transit.ts';

test('the transit crosses the gut in order with a synchronized wave behind the marker', () => {
  assert.deepEqual(transitPhaseStarts.map(position => transitAt(position).phase), [0, 1, 2, 3, 4]);
  const sections = new Set<string>();
  let previous = transitAt(0);
  for (let sample = 1; sample <= 1000; sample++) {
    const frame = transitAt(sample / 1000);
    sections.add(frame.id);
    assert.ok(Math.hypot(...frame.bolus.map((value, index) => value - previous.bolus[index])) < .007);
    for (const point of [frame.bolus, frame.contraction]) assert.ok(point.every(Number.isFinite));
    assert.ok(frame.strength >= 0 && frame.strength <= 1);
    previous = frame;
  }
  assert.deepEqual([...sections], [
    'esophagus', 'stomach', 'duodenum', 'jejunum', 'ileum', 'cecum', 'ascending-colon', 'transverse-colon', 'descending-colon', 'rectum'
  ]);
  const first = transitAt(.03);
  const later = transitAt(.06);
  assert.ok(first.bolus[1] < first.contraction[1]);
  assert.ok(later.bolus[1] < first.bolus[1] && later.contraction[1] < first.contraction[1]);
  assert.ok(later.strength > 0);
  assert.equal(transitAt(1).strength, 0);
});

test('the bundled digestive model includes the full stomach and bowel segments with attributed geometry', () => {
  const bytes = readFileSync(new URL('../assets/digestive.glb', import.meta.url));
  const model = JSON.parse(bytes.subarray(20, 20 + bytes.readUInt32LE(12)).toString());
  const catalog = JSON.parse(readFileSync(new URL('../src/content/digestive-model.json', import.meta.url), 'utf8')) as
    { id: string; parts: string[] }[];
  assert.match(model.asset.copyright, /BodyParts3D.*4.0/);
  assert.deepEqual(model.nodes.map((node: { name: string }) => node.name), catalog.map(item => item.id));
  assert.equal(new Set(catalog.flatMap(item => item.parts)).size, catalog.flatMap(item => item.parts).length);
  for (let sample = 0; sample <= 1000; sample++) {
    const frame = transitAt(sample / 1000);
    const node = model.nodes.find((item: { name: string }) => item.name === frame.id);
    const bounds = model.accessors[model.meshes[node.mesh].primitives[0].attributes.POSITION];
    assert.ok(frame.bolus.every((value, index) => value >= bounds.min[index] - .03 && value <= bounds.max[index] + .03),
      `Landmark beyond the bounds of ${frame.id} at sample ${sample}`);
  }
});

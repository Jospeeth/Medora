import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { urineAt, urinePhaseStarts } from '../src/features/urinary/urine-flow.ts';

test('filtrate becomes urine in both kidneys and drains before voiding', () => {
  assert.deepEqual(urinePhaseStarts.map(start => urineAt(start).phase), [0, 1, 2, 3, 4, 5]);
  assert.deepEqual(urineAt(.1).markers.map(marker => [marker.id, marker.kind]),
    [['right-kidney', 'filtrate'], ['left-kidney', 'filtrate']]);
  assert.deepEqual(urineAt(.45).markers.map(marker => [marker.id, marker.kind]),
    [['right-ureter', 'urine'], ['left-ureter', 'urine']]);
  for (const [index, { point }] of urineAt(.54).markers.entries()) {
    assert.ok(urineAt(.74).markers[index].point[1] < point[1]);
  }
  assert.ok(urineAt(.87).markers.every(marker => marker.id === 'bladder'));
  assert.equal(urineAt(.9).markers[0].id, 'urethra');
  assert.ok(urineAt(1).markers[0].point[1] < urineAt(.9).markers[0].point[1]);
  for (const boundary of [2, 3, 4]) {
    const time = urinePhaseStarts[boundary];
    for (const [index, { point }] of urineAt(time).markers.entries()) {
      const before = urineAt(time - .000001).markers[index].point;
      assert.ok(Math.hypot(...point.map((value, axis) => value - before[axis])) < .001);
    }
  }
});

test('the attributed offline urinary model preserves both kidneys and drainage structures', () => {
  const bytes = readFileSync(new URL('../assets/urinary.glb', import.meta.url));
  const model = JSON.parse(bytes.subarray(20, 20 + bytes.readUInt32LE(12)).toString());
  assert.match(model.asset.copyright, /BodyParts3D.*4.0/);
  assert.deepEqual(model.nodes.map((node: { name: string }) => node.name),
    ['right-kidney', 'left-kidney', 'right-ureter', 'left-ureter', 'bladder', 'urethra']);
  for (let sample = 0; sample <= 1000; sample++) {
    const frame = urineAt(sample / 1000);
    for (const marker of frame.markers) {
      const { mesh } = model.nodes.find((node: { name: string }) => node.name === marker.id);
      const bounds = model.accessors[model.meshes[mesh].primitives[0].attributes.POSITION];
      assert.ok(marker.point.every((value, axis) => value >= bounds.min[axis] - .008 && value <= bounds.max[axis] + .008),
        `${marker.id} at sample ${sample} leaves registered mesh bounds`);
    }
  }
});

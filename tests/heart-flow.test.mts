import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { cardiacCycle } from '../src/features/cardiac/cycle.ts';
import { flowPoints, heartFlow, valveIds } from '../src/features/cardiac/heart-flow.ts';

test('each phase opens the corresponding valves on both sides at every supported rate', () => {
  const expected = [[], ['pulmonary', 'aortic'], [], ['tricuspid', 'mitral'], ['tricuspid', 'mitral']];
  for (const rate of [60, 75, 120]) {
    const cycle = cardiacCycle(rate, 120);
    for (const [index, start] of cycle.events.entries()) {
      const frame = heartFlow(cycle, start);
      assert.deepEqual(valveIds.filter(id => frame.valves[id]), expected[index]);
      assert.equal(frame.openness === 0, expected[index].length === 0);
    }
  }
});

test('the path advances while valves are open and all points stay finite', () => {
  const cycle = cardiacCycle(75, 120);
  const frame = heartFlow(cycle, (cycle.events[1] + cycle.events[2]) / 2);
  assert.equal(frame.phase, 'ejection');
  assert.equal(frame.openness, 1);
  for (const valve of valveIds) {
    const start = flowPoints(valve, 0), later = flowPoints(valve, .55);
    assert.ok(later.every(Number.isFinite));
    assert.notDeepEqual(start, later);
  }
});

test('the bundled anatomy has four chambers, eleven individual leaflets and the great vessels', () => {
  const bytes = readFileSync(new URL('../assets/heart-complete.glb', import.meta.url));
  assert.equal(bytes.readUInt32LE(0), 0x46546c67);
  const model = JSON.parse(bytes.subarray(20, 20 + bytes.readUInt32LE(12)).toString());
  const names = model.nodes.map((node: { name: string }) => node.name);
  assert.equal(names.length, new Set(names).size);
  for (const name of ['left-atrium', 'right-atrium', 'left-ventricle', 'right-ventricle', 'aorta',
    'pulmonary-trunk', 'pulmonary-veins', 'superior-vena-cava', 'inferior-vena-cava', 'coronary-sinus']) {
    assert.ok(names.includes(name));
  }
  assert.deepEqual(valveIds.map(id => names.filter((name: string) => name.startsWith(`${id}-`) && /^\d$/.test(name.slice(id.length + 1))).length), [3, 2, 3, 3]);
});

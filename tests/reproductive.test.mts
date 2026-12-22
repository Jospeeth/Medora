import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { cycleAt, cycleStages } from '../src/features/reproductive/cycle.ts';

test('ovarian and uterine phases advance together with distinct hormone peaks', () => {
  assert.deepEqual(cycleStages.map(day => [cycleAt(day).ovarian, cycleAt(day).uterine]), [
    ['follicular','menstrual'], ['follicular','proliferative'],
    ['ovulation','proliferative'], ['luteal','secretory']
  ]);
  assert.ok(cycleAt(14).lh > cycleAt(10).lh && cycleAt(14).lh > cycleAt(18).lh);
  assert.ok(cycleAt(22).progesterone > cycleAt(14).progesterone && cycleAt(22).progesterone > cycleAt(28).progesterone);
  assert.equal(cycleAt(40).day, 28);
});

test('both local atlases preserve their structure catalog and female laterality', () => {
  const catalog = JSON.parse(readFileSync(new URL('../src/content/reproductive-model.json', import.meta.url), 'utf8'));
  for (const sex of ['female', 'male'] as const) {
    const bytes = readFileSync(new URL(`../assets/reproductive-${sex}.glb`, import.meta.url));
    const model = JSON.parse(bytes.subarray(20, 20 + bytes.readUInt32LE(12)).toString());
    assert.deepEqual(model.nodes.map((node: { name: string }) => node.name), catalog[sex].map((item: { id: string }) => item.id));
    assert.match(model.asset.copyright, sex === 'female' ? /Human Reference Atlas.*CC BY 4.0/ : /Z-Anatomy.*CC-BY-SA 4.0/);
    if (sex === 'female') {
      const accessor = (name: string) => {
        const node = model.nodes.find((item: { name: string }) => item.name === name);
        const position = model.meshes[node.mesh].primitives[0].attributes.POSITION;
        return model.accessors[position];
      };
      assert.ok(accessor('left-ovary').min[0] > accessor('right-ovary').max[0]);
      assert.ok(accessor('left-tube').max[0] > accessor('right-tube').max[0]);
    }
  }
});

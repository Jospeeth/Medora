import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { lastStep, thyroidFeedback } from '../src/features/endocrine/feedback.ts';

test('thyroid feedback reverses an initial perturbation with the expected TRH and TSH response', () => {
  assert.deepEqual(thyroidFeedback('baseline', lastStep), { trh: 1, tsh: 1, thyroid: 1 });
  const low = thyroidFeedback('low', 10);
  const high = thyroidFeedback('high', 10);
  assert.ok(low.trh > 1 && low.tsh > 1 && low.thyroid > .52);
  assert.ok(high.trh < 1 && high.tsh < 1 && high.thyroid < 1.48);
  for (const scenario of ['low', 'high'] as const) {
    assert.ok(Math.abs(thyroidFeedback(scenario, lastStep).thyroid - 1) < .03);
  }
});

test('the offline GLB includes all three structures and carries the thyroid license', () => {
  const bytes = readFileSync(new URL('../assets/endocrine.glb', import.meta.url));
  const model = JSON.parse(bytes.subarray(20, 20 + bytes.readUInt32LE(12)).toString());
  assert.deepEqual(model.nodes.map((node: { name: string }) => node.name), ['hypothalamus', 'pituitary', 'thyroid']);
  assert.match(model.asset.copyright, /Marianna Jakab and Ron Kikinis/);
  assert.match(model.asset.copyright, /PART B\. DOWNLOADING AGREEMENT/);
});

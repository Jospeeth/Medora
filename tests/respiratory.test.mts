import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { breathAt, inspirationEnd } from '../src/features/respiratory/breath.ts';

test('lung expansion and diaphragm descent start, peak and return together', () => {
  const rest = breathAt(0), inhale = breathAt(.2), peak = breathAt(inspirationEnd), exhale = breathAt(.7);
  assert.deepEqual(breathAt(1), rest);
  assert.equal(rest.relativeVolume, 1);
  assert.equal(rest.diaphragmDescent, 0);
  assert.equal(inhale.phase, 'inspiration');
  assert.equal(exhale.phase, 'expiration');
  assert.equal(peak.phase, 'end-inspiration');
  assert.ok(peak.relativeVolume > inhale.relativeVolume && inhale.relativeVolume > rest.relativeVolume);
  assert.ok(peak.diaphragmDescent > exhale.diaphragmDescent && exhale.diaphragmDescent > 0);
  assert.equal(breathAt(inspirationEnd, 0).relativeVolume, 1);
});

test('the offline model has five distinct lobes, central airway and diaphragm', () => {
  const bytes = readFileSync(new URL('../assets/respiratory.glb', import.meta.url));
  const model = JSON.parse(bytes.subarray(20, 20 + bytes.readUInt32LE(12)).toString());
  assert.match(model.asset.copyright, /Z-Anatomy.*CC-BY-SA/);
  assert.deepEqual(model.nodes.map((node: { name: string }) => node.name), [
    'right-upper', 'right-middle', 'right-lower', 'left-upper', 'left-lower',
    'trachea', 'right-bronchus', 'left-bronchus', 'diaphragm'
  ]);
});

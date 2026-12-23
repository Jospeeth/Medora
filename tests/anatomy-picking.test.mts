import assert from 'node:assert/strict';
import test from 'node:test';
import { nearestPick } from '../src/features/study/model/picking.ts';

test('picking prefers the exact hit and tolerates only a nearby unambiguous miss', () => {
  const image = new Uint8Array(5 * 5 * 4);
  const set = (x: number, y: number, id: number) => {
    image.set([id & 255, (id >> 8) & 255, 0, 255], (y * 5 + x) * 4);
  };
  assert.equal(nearestPick(image, 5), -1);
  set(2, 3, 2);
  set(1, 2, 3);
  assert.equal(nearestPick(image, 5), -1);
  set(2, 2, 257);
  assert.equal(nearestPick(image, 5), 256);
  set(2, 2, 0);
  set(1, 2, 2);
  set(2, 0, 11);
  assert.equal(nearestPick(image, 5), 1);
  image.fill(0);
  set(0, 0, 1);
  assert.equal(nearestPick(image, 5), -1);
});

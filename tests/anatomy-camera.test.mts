import assert from 'node:assert/strict';
import test from 'node:test';
import { cameraZoom, fitModel, interpolateCamera, orientCamera, panAndZoom, placeAnatomyLabel, projectModelPoint } from '../src/features/study/model/camera.ts';

test('camera fits a small structure independently of the full atlas and bounds manual zoom', () => {
  const full = fitModel([{ position: new Float32Array([-1, -1, -1, 1, 1, 1]) }]);
  const detail = fitModel([{ position: new Float32Array([0.50, 0.25, 0, 0.625, 0.375, 0.125]) }]);
  assert.deepEqual(detail.center, [0.5625, 0.3125, 0.0625]);
  assert.equal(detail.scale / full.scale, 16);
  assert.equal(cameraZoom(.01), .55);
  assert.equal(cameraZoom(80), 5);
});

test('focusing a structure preserves orientation and smoothly interpolates scale', () => {
  const from = { yaw: 1, pitch: .25, zoom: 1, frame: { center: [0, 0, 0], scale: 1 } };
  const to = { ...from, frame: { center: [2, 4, 6], scale: 16 } };
  const halfway = interpolateCamera(from, to, .5);
  assert.equal(halfway.yaw, from.yaw);
  assert.equal(halfway.pitch, from.pitch);
  assert.deepEqual(halfway.frame?.center?.map(value => Number(value.toFixed(2))), [1.6, 3.2, 4.8]);
  assert.equal(halfway.frame?.scale, 4);
});

test('pinching holds the point under the fingers and translating moves it with the centroid', () => {
  const frame = { center: [0, 0, 0], scale: 1 };
  const pose = { yaw: 0, pitch: 0, zoom: 1, frame };
  const point = [0.5, 0.2, 0];
  const before = projectModelPoint(point, pose, frame, 400, 300);
  const anchor = [2 * before[0] - 1, 1 - 2 * before[1]] as const;
  const zoomed = { ...pose, ...panAndZoom(pose, anchor, [0, 0], 2) };
  projectModelPoint(point, zoomed, frame, 400, 300).forEach((axis, i) => assert.ok(Math.abs(axis - before[i]) < 1e-9));
  const panned = { ...pose, ...panAndZoom(pose, anchor, [.3, .2], 2) };
  const after = projectModelPoint(point, panned, frame, 400, 300);
  assert.ok(Math.abs(after[0] - before[0] - .15) < 1e-9);
  assert.ok(Math.abs(after[1] - before[1] + .1) < 1e-9);
});

test('the projection keeps scale undistorted across viewports and the label stays inside in either corner', () => {
  const frame = { center: [0, 0, 0], scale: 1 };
  const pose = { yaw: 0, pitch: 0, zoom: 1 };
  const a = projectModelPoint([.5, .5, 0], pose, frame, 200, 400);
  assert.equal((a[0] - .5) * 200, (.5 - a[1]) * 400);
  for (const anchor of [[-4, -4], [4, 4]] as const) {
    const label = placeAnatomyLabel(anchor, [320, 600], [190, 44]);
    assert.ok(label.left >= 8 && label.left + 190 <= 312);
    assert.ok(label.top >= 8 && label.top + 44 <= 592);
    assert.ok(label.pin[0] >= 8 && label.pin[0] <= 312);
    assert.ok(label.pin[1] >= 8 && label.pin[1] <= 592);
  }
});

test('anatomical views keep the focus and zoom and turn by the shortest angle', () => {
  const frame = { center: [0, 0, 0], scale: 1 };
  const from = { yaw: 4 * Math.PI + 0.1, pitch: .4, zoom: 2, frame, offset: [.1, .2] as const };
  const next = orientCamera(from, 'left');
  assert.ok(Math.abs(next.yaw - from.yaw) < Math.PI);
  assert.equal(next.pitch, 0);
  assert.equal(next.zoom, from.zoom);
  assert.equal(next.frame, frame);
  assert.equal(next.offset, from.offset);
  const center = projectModelPoint([0, 0, 0], next, frame, 300, 500);
  const projected = projectModelPoint([1, 0, 0], next, frame, 300, 500);
  assert.ok(Math.hypot(projected[0] - center[0], projected[1] - center[1]) < 1e-9);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { cardiacCycle, phaseIds } from '../src/features/cardiac/cycle.ts';

test('a beat at 75 bpm lasts 0.8 seconds and runs through all five phases', () => {
  const cycle = cardiacCycle(75, 120);
  assert.equal(cycle.duration, 0.8);
  assert.deepEqual(cycle.events.map(time => cycle.at(time).phase), phaseIds);
  assert.equal(cycle.at(0).volume, cycle.at(cycle.duration).volume);
  assert.equal(cycle.strokeVolume, 70);
});

test('valve transitions and volume agree throughout the supported settings', () => {
  for (const rate of [60, 75, 120]) for (const volume of [95, 120, 145]) {
    const cycle = cardiacCycle(rate, volume);
    const states = cycle.events.map((time, index) => cycle.at((time + (cycle.events[index + 1] ?? cycle.duration)) / 2));
    assert.deepEqual(states.map(state => [state.mitralOpen, state.aorticOpen]),
      [[false, false], [false, true], [false, false], [true, false], [true, false]]);
    assert.equal(states[0].volume, volume);
    assert.equal(states[2].volume, cycle.esv);
    assert.ok(states[1].ventricular > states[1].aortic);
    assert.ok(states[4].volume > states[3].volume);
  }
});

test('rate shortens mostly diastole and the volume control changes stroke volume', () => {
  const slow = cardiacCycle(60, 120);
  const fast = cardiacCycle(120, 120);
  assert.ok((slow.duration - slow.systole) - (fast.duration - fast.systole) > slow.systole - fast.systole);
  assert.equal(slow.strokeVolume, fast.strokeVolume);
  const fuller = cardiacCycle(75, 140);
  assert.equal(fuller.strokeVolume, 90);
  assert.deepEqual(fuller.aortic, cardiacCycle(75, 120).aortic);
});

test('the outflow model isolates the ejection pressure difference', () => {
  const reference = cardiacCycle(75, 120);
  const obstruction = cardiacCycle(75, 120, 'outflow-obstruction');
  assert.deepEqual(obstruction.events, reference.events);
  assert.deepEqual(obstruction.volume, reference.volume);
  assert.deepEqual(obstruction.aortic, reference.aortic);
  assert.deepEqual(obstruction.at(reference.events[3]), reference.at(reference.events[3]));
  const normal = reference.at(reference.peakEjectionTime);
  const narrow = obstruction.at(obstruction.peakEjectionTime);
  assert.equal(narrow.phase, 'ejection');
  assert.equal(narrow.aorticOpen, true);
  assert.equal(normal.ventricular - normal.aortic, 3);
  assert.equal(narrow.ventricular - narrow.aortic, 53);
});

test('varying the end-systolic volume preserves timing and lowers stroke volume at fixed filling', () => {
  const reference = cardiacCycle(75, 140);
  const reduced = cardiacCycle(75, 140, 'reference', 90);
  assert.deepEqual(reduced.events, reference.events);
  assert.equal(reduced.at(0).volume, 140);
  assert.equal(reduced.at(reduced.systole).volume, 90);
  assert.equal(reference.at(reference.systole).volume, 50);
  assert.equal(reduced.strokeVolume, 50);
  assert.equal(Math.round(100 * reduced.strokeVolume / reduced.edv), 36);
  const limited = cardiacCycle(75, 95, 'reference', 90);
  assert.ok(limited.volume.every(([, volume]) => volume >= limited.esv && volume <= limited.edv));
  assert.ok(limited.volume.filter(([time]) => time >= limited.systole)
    .every(([, volume], index, points) => index === 0 || volume >= points[index - 1][1]));
});

test('the case output comparison doubles ejections while maintaining stroke volume', () => {
  const observed = cardiacCycle(60, 120);
  const hypothetical = cardiacCycle(120, 120);
  assert.equal(observed.strokeVolume, hypothetical.strokeVolume);
  assert.equal(60 * observed.strokeVolume / 1_000, 4.2);
  assert.equal(120 * hypothetical.strokeVolume / 1_000, 8.4);
});

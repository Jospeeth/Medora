import test from 'node:test';
import assert from 'node:assert/strict';
import { inferiorStPoints, inferiorStWindow, calciumBeatMs, calciumQtPoints, calciumQtWindows, bundleBranchPoints, bundleQrs, bundleTerminal, peakedTPoints, peakedTWindow, beatMs, avAtrialRate, avVentricularRate, avRatioPoints, avStripMs, longPrPoints, longPrWindows, fastSinusPoints, fastSinusRate, fastSinusRR, fastSinusRPeaks, fastSinusStripMs, ecgMarks, ecgOptionIds, ecgPoints, stripMs, voltageAt } from '../src/content/ecg.ts';

test('the two-beat ECG repeats at 75 bpm without resetting the timeline', () => {
  assert.equal(60000 / beatMs, 75);
  assert.equal(stripMs, 1600);
  assert.ok(ecgPoints.every(([time], index) => index === 0 || time > ecgPoints[index - 1][0]));
  assert.equal(voltageAt(271), 1.12);
  assert.equal(voltageAt(1071), voltageAt(271));
  assert.equal(voltageAt(stripMs + 40), 0);
});

test('PR measures P onset to QRS onset and ST bridges QRS and T', () => {
  const [p, pr, qrs, st, t] = ecgMarks;
  assert.equal(pr.start, p.start);
  assert.equal(pr.end, qrs.start);
  assert.equal(pr.end - pr.start, 160);
  assert.equal(qrs.end - qrs.start, 80);
  assert.equal(st.start, qrs.end);
  assert.equal(st.end, t.start);
});

test('each ECG exercise includes its correct answer among four choices', () => {
  for (const mark of ecgMarks) {
    const options = ecgOptionIds(mark.id);
    assert.equal(options.length, 4);
    assert.ok(options.includes(mark.id));
  }
});

test('the fast sinus strip has three equally spaced peaks at the rate used by the simulator', () => {
  assert.ok(fastSinusPoints.every(([time], index) => index === 0 || time > fastSinusPoints[index - 1][0]));
  assert.equal(fastSinusPoints.at(-1)?.[0], fastSinusStripMs);
  assert.deepEqual(fastSinusPoints.filter(([, voltage]) => voltage === 1.12).map(([time]) => time), fastSinusRPeaks);
  assert.deepEqual(fastSinusRPeaks.slice(1).map((peak, index) => peak - fastSinusRPeaks[index]), [500, 500]);
  assert.equal(60_000 / fastSinusRR, fastSinusRate);
});

test('the long PR strip shows two 240 ms PR intervals, regular R peaks and no missing QRS', () => {
  assert.deepEqual(longPrWindows.map(window => window.end - window.start), [240, 240]);
  assert.deepEqual(longPrPoints.filter(([, voltage]) => voltage === 1.12).map(([time]) => time), [351, 1151]);
  assert.ok(longPrPoints.every(([time], index) => index === 0 || time > longPrPoints[index - 1][0]));
  assert.equal(longPrPoints.at(-1)?.[0], stripMs);
});

test('the 2:1 strip encodes four regular P waves and two equally spaced QRS complexes', () => {
  const pTimes = avRatioPoints.filter(([, voltage]) => voltage === 0.13).map(([time]) => time);
  const rTimes = avRatioPoints.filter(([, voltage]) => voltage === 1.12).map(([time]) => time);
  assert.deepEqual(pTimes, [95, 595, 1095, 1595]);
  assert.deepEqual(rTimes, [251, 1251]);
  assert.equal(60_000 / (pTimes[1] - pTimes[0]), avAtrialRate);
  assert.equal(60_000 / (rTimes[1] - rTimes[0]), avVentricularRate);
  assert.ok(avRatioPoints.every(([time], index) => index === 0 || time > avRatioPoints[index - 1][0]));
  assert.equal(avRatioPoints.at(-1)?.[0], avStripMs);
});

test('the peaked T strip preserves QRS and repeats its narrow T wave across both beats', () => {
  assert.ok(peakedTPoints.every(([ms], index) => index === 0 || ms > peakedTPoints[index - 1][0]));
  assert.equal(peakedTPoints.at(-1)?.[0], stripMs);
  assert.equal(voltageAt(271, peakedTPoints), voltageAt(271));
  assert.equal(voltageAt(520, peakedTPoints), voltageAt(520 + beatMs, peakedTPoints));
  assert.ok(voltageAt(520, peakedTPoints) > 2 * voltageAt(520));
  assert.equal(voltageAt(peakedTWindow.start, peakedTPoints), 0);
  assert.equal(voltageAt(peakedTWindow.end, peakedTPoints), 0);
});

test('the synthetic V1 and V6 share QRS timing and have opposite terminal deflections', () => {
  assert.equal(bundleQrs.end - bundleQrs.start, 136);
  assert.ok(bundleTerminal.end - bundleTerminal.start > 40);
  for (const points of Object.values(bundleBranchPoints)) {
    assert.ok(points.every(([time], index) => index === 0 || time > points[index - 1][0]));
    assert.equal(points.at(-1)?.[0], beatMs);
    assert.equal(voltageAt(bundleQrs.start, points), 0);
    assert.equal(voltageAt(bundleQrs.end, points), 0);
  }
  assert.ok(voltageAt(343, bundleBranchPoints.V1) > 0);
  assert.ok(voltageAt(343, bundleBranchPoints.V6) < 0);
});

test('the calcium comparison holds rate and QRS constant while extending ST by 140 ms', () => {
  const [,, qrs,, t] = ecgMarks;
  const { reference, prolonged } = calciumQtPoints;
  assert.deepEqual(reference.filter(([time]) => time <= qrs.end), prolonged.filter(([time]) => time <= qrs.end));
  assert.equal(calciumQtWindows.reference.end - calciumQtWindows.reference.start, 360);
  assert.equal(calciumQtWindows.prolonged.end - calciumQtWindows.prolonged.start, 500);
  assert.equal(voltageAt(t.start + 140, prolonged), voltageAt(t.start, reference));
  for (const points of Object.values(calciumQtPoints)) {
    assert.ok(points.every(([time], i) => i === 0 || time > points[i - 1][0]));
    assert.equal(points.at(-1)?.[0], calciumBeatMs);
  }
});

test('the inferior ECG leads share timing and show reciprocal ST shifts against baseline', () => {
  const { III, aVL } = inferiorStPoints;
  assert.deepEqual(III.map(([time]) => time), aVL.map(([time]) => time));
  assert.equal(III.at(-1)?.[0], beatMs);
  for (const points of Object.values(inferiorStPoints)) {
    assert.ok(points.every(([time], i) => i === 0 || time > points[i - 1][0]));
    assert.equal(Math.abs(voltageAt(40, points)), 0);
  }
  for (const time of [inferiorStWindow.start, inferiorStWindow.end]) {
    assert.ok(voltageAt(time, III) > 0);
    assert.ok(voltageAt(time, aVL) < 0);
  }
});

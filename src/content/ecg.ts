export const ecgReference = 'https://www.ncbi.nlm.nih.gov/books/NBK594493/';
export const beatMs = 800;
export const stripMs = beatMs * 2;

export const ecgMarks = [
  { id: 'ecg-p', start: 80, end: 160, label: { en: 'P wave', es: 'Onda P' },
    explanation: { en: 'The P wave represents atrial depolarization.', es: 'La onda P representa la despolarización auricular.' },
    clue: { en: 'The small rounded deflection before ventricular activation.', es: 'La deflexión pequeña y redondeada antes de la activación ventricular.' } },
  { id: 'ecg-pr', start: 80, end: 240, label: { en: 'PR interval', es: 'Intervalo PR' },
    explanation: { en: 'Measure from the beginning of P to the beginning of QRS. In this example, the interval is 160 ms.', es: 'Se mide desde el inicio de P hasta el inicio de QRS. En este ejemplo dura 160 ms.' },
    clue: { en: 'From the beginning of atrial depolarization to the beginning of ventricular depolarization.', es: 'Desde el inicio de la despolarización auricular hasta el inicio de la ventricular.' } },
  { id: 'ecg-qrs', start: 240, end: 320, label: { en: 'QRS complex', es: 'Complejo QRS' },
    explanation: { en: 'QRS represents ventricular depolarization. It lasts 80 ms in this trace.', es: 'El QRS representa la despolarización ventricular. Dura 80 ms en este trazado.' },
    clue: { en: 'The narrow complex that includes the tallest deflection.', es: 'El complejo estrecho que incluye la deflexión más alta.' } },
  { id: 'ecg-st', start: 320, end: 440, label: { en: 'ST segment', es: 'Segmento ST' },
    explanation: { en: 'The ST segment extends from the end of QRS to the beginning of T.', es: 'El segmento ST va desde el final de QRS hasta el inicio de T.' },
    clue: { en: 'The near-flat segment after ventricular depolarization and before the T wave.', es: 'El tramo casi plano después de la despolarización ventricular y antes de la onda T.' } },
  { id: 'ecg-t', start: 440, end: 600, label: { en: 'T wave', es: 'Onda T' },
    explanation: { en: 'The T wave represents ventricular repolarization.', es: 'La onda T representa la repolarización ventricular.' },
    clue: { en: 'The broad rounded deflection that follows the ST segment.', es: 'La deflexión ancha y redondeada después del segmento ST.' } }
] as const;

export type EcgMark = (typeof ecgMarks)[number];

// Original schematic coordinates [milliseconds, millivolts], equivalent to 75 bpm.
const beat = [
  [0, 0], [80, 0], [96, 0.055], [115, 0.13], [135, 0.11], [150, 0.045], [160, 0],
  [240, 0], [251, -0.12], [271, 1.12], [293, -0.24], [308, -0.08], [320, 0],
  [440, 0], [467, 0.09], [493, 0.23], [525, 0.31], [551, 0.22], [574, 0.08],
  [600, 0], [800, 0]
] as const;

export const ecgPoints = [0, beatMs].flatMap(offset => beat
  .filter(([time]) => offset === 0 || time > 0)
  .map(([time, value]) => [offset + time, value] as const));

export function voltageAt(time: number, points: readonly (readonly [number, number])[] = ecgPoints) {
  const target = Math.max(0, Math.min(time, points[points.length - 1][0]));
  const index = points.findIndex(([ms]) => ms >= target);
  if (index === 0) return points[0][1];
  const [a, va] = points[index - 1];
  const [b, vb] = points[index];
  return va + (vb - va) * (target - a) / (b - a);
}

export function ecgOptionIds(questionId: string) {
  const index = ecgMarks.findIndex(mark => mark.id === questionId);
  const omitted = (index + 2) % ecgMarks.length;
  return ecgMarks.filter((_, position) => position !== omitted).map(mark => mark.id);
}

// Original schematic lead II excerpt with explicit R-peak times for measurement.
export const irregularStripMs = 3200;
export const irregularRPeaks = [240, 720, 1480, 2100, 2640] as const;
export const irregularRR = irregularRPeaks.slice(1).map((time, index) => time - irregularRPeaks[index]);
const irregularBeat = [
  [-40, 0], [-19, -0.13], [0, 1.05], [21, -0.23], [40, 0],
  [106, 0.015], [148, 0.13], [186, 0.24], [226, 0.12], [267, 0]
] as const;
const baseline = Array.from({ length: irregularStripMs / 31 }, (_, i) => (i + 1) * 31)
  .filter(time => irregularRPeaks.every(peak => time < peak - 40 || time > peak + 267))
  .map(time => [time, 0.035 * Math.sin(time / 17) + 0.023 * Math.sin(time / 31)] as const);
export const irregularPoints = [
  [0, 0] as const,
  ...baseline,
  ...irregularRPeaks.flatMap(peak => irregularBeat.map(([time, voltage]) => [peak + time, voltage] as const)),
  [irregularStripMs, 0] as const
].sort(([a], [b]) => a - b);

// Lead II teaching strip at 120 bpm. PR and QRS duration are preserved.
export const fastSinusRate = 120;
export const fastSinusRR = 60_000 / fastSinusRate;
export const fastSinusStripMs = 3 * fastSinusRR;
export const fastSinusP = { start: 30, end: 110 };
export const fastSinusRPeaks = [221, 221 + fastSinusRR, 221 + 2 * fastSinusRR];
const fastSinusBeat = beat.map(([time, value]) => {
  if (time === 0) return [0, value] as const;
  if (time <= 320) return [time - 50, value] as const;
  if (time <= 600) return [270 + Math.round((time - 320) * 175 / 280), value] as const;
  return [fastSinusRR, value] as const;
});
export const fastSinusPoints = [0, fastSinusRR, 2 * fastSinusRR].flatMap(offset => fastSinusBeat
  .filter(([time]) => offset === 0 || time > 0)
  .map(([time, value]) => [offset + time, value] as const));

// Two beats at 75 bpm with delayed AV conduction and a conducted QRS for each P wave.
const avDelayMs = 80;
export const longPrWindows = [
  { start: ecgMarks[1].start, end: ecgMarks[1].end + avDelayMs },
  { start: ecgMarks[1].start + beatMs, end: ecgMarks[1].end + avDelayMs + beatMs }
] as const;
export const longPrPoints = ecgPoints.map(([time, voltage]) => {
  const withinBeat = time % beatMs;
  return [withinBeat >= ecgMarks[2].start ? time + avDelayMs : time, voltage] as const;
});

// Schematic 2:1 conduction at an atrial rate of 120 and a ventricular rate of 60 bpm.
export const avAtrialRate = 120;
export const avVentricularRate = 60;
const avBeatMs = 60_000 / avVentricularRate;
export const avStripMs = avBeatMs * 2;
export const avConducted = { start: 60, end: 300 };
const blockedOffset = 60_000 / avAtrialRate;
export const avNonconducted = { start: 60 + blockedOffset, end: 140 + blockedOffset };
const avBeat = [
  [0, 0] as const,
  ...beat.filter(([time]) => time > 0 && time <= 320).map(([time, value]) => [time - 20, value] as const),
  ...beat.filter(([time]) => time >= 440 && time <= 600)
    .map(([time, value]) => [350 + Math.round((time - 440) * 135 / 160), value] as const),
  ...beat.filter(([time]) => time >= 80 && time <= 160)
    .map(([time, value]) => [time - 20 + blockedOffset, value] as const),
  [avBeatMs, 0] as const
];
export const avRatioPoints = [0, avBeatMs].flatMap(offset => avBeat
  .filter(([time]) => offset === 0 || time > 0)
  .map(([time, value]) => [offset + time, value] as const));

// Synthetic repolarization pattern. P, QRS and the beat duration match the reference strip.
export const peakedTWindow = { start: 467, end: 574 };
const peakedWave = [[467, 0], [489, 0.28], [508, 0.71], [520, 0.97],
  [532, 0.71], [551, 0.28], [574, 0]] as const;
const peakedBeat = [...beat.filter(([time]) => time <= 440), ...peakedWave, [800, 0] as const];
export const peakedTPoints = [0, beatMs].flatMap(offset => peakedBeat
  .filter(([time]) => offset === 0 || time > 0)
  .map(([time, value]) => [offset + time, value] as const));

// Synthetic simultaneous views of one beat with a 136 ms QRS.
export const bundleQrs = { start: 240, end: 376 };
export const bundleTerminal = { start: 320, end: bundleQrs.end };
export const bundleBranchPoints = {
  V1: [
    [0, 0], [80, 0], [120, 0.12], [160, 0], [240, 0],
    [261, 0.24], [299, -0.36], [320, 0], [343, 0.94], [361, 0.33], [376, 0],
    [422, -0.04], [510, -0.18], [590, 0], [800, 0]
  ],
  V6: [
    [0, 0], [80, 0], [120, 0.12], [160, 0], [240, 0],
    [256, -0.11], [281, 1.03], [320, 0], [335, -0.35], [354, -0.20], [376, 0],
    [430, 0], [505, 0.23], [590, 0], [800, 0]
  ]
} as const;

// Same rate and morphology in both teaching strips. Only ST is lengthened.
export const calciumBeatMs = 1_000;
const referenceQtBeat = [...beat.filter(([time]) => time < beatMs), [calciumBeatMs, 0] as const];
const stExtension = 140;
export const calciumQtPoints = {
  reference: referenceQtBeat,
  prolonged: referenceQtBeat.map(([time, voltage]) =>
    [time >= ecgMarks[4].start && time < calciumBeatMs ? time + stExtension : time, voltage] as const)
};
export const calciumQtWindows = {
  reference: { start: ecgMarks[2].start, end: ecgMarks[4].end },
  prolonged: { start: ecgMarks[2].start, end: ecgMarks[4].end + stExtension }
};

// Synthetic limb leads from the same beat. The ST segment is shifted relative to the TP baseline.
const inferiorStBeat = [
  [0, 0], [80, 0], [118, 0.12], [160, 0], [240, 0], [252, -0.07],
  [272, 1], [297, -0.16], [320, 0.24], [370, 0.25], [440, 0.27],
  [520, 0.42], [565, 0.22], [600, 0], [800, 0]
] as const;

export const inferiorStWindow = { start: 320, end: 440 };
export const inferiorStPoints = {
  III: inferiorStBeat,
  aVL: inferiorStBeat.map(([time, voltage]) => [time, voltage * -0.44] as const)
};

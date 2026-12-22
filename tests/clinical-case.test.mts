import test from 'node:test';
import assert from 'node:assert/strict';
import { clinicalCase, clinicalScore, findClinicalCase } from '../src/content/clinical-case.ts';
import { irregularPoints, irregularRPeaks, irregularRR, irregularStripMs, voltageAt } from '../src/content/ecg.ts';

test('the clinical case has distinct answer IDs and bilingual feedback for each decision', () => {
  const ids = clinicalCase.stages.flatMap(stage => stage.options.map(option => option.id));
  assert.equal(new Set(ids).size, ids.length);
  for (const stage of clinicalCase.stages) {
    assert.equal(stage.options.filter(option => option.id === stage.correct).length, 1);
    assert.ok(stage.finding.en && stage.finding.es && stage.question.en && stage.question.es);
    assert.ok(stage.options.every(option => option.feedback.en && option.feedback.es));
  }
});

test('the case scores decisions in order, including partial or restored work', () => {
  assert.equal(clinicalScore(['cbc', 'ferritin', 'iron-deficiency']), 3);
  assert.equal(clinicalScore(['ecg-first', 'ferritin', 'iron-deficiency']), 2);
  assert.equal(clinicalScore(['cbc']), 1);
  assert.equal(clinicalScore(['ferritin', 'cbc', 'iron-deficiency']), 1);
});

test('later diagnostic evidence is absent from the initial stages', () => {
  assert.equal(clinicalCase.stages[0].finding.es.includes('9,8'), false);
  assert.equal(clinicalCase.stages[1].finding.es.includes('7 ng/mL'), false);
  assert.match(clinicalCase.stages[2].finding.es, /7 ng\/mL/);
});

test('the palpitations case has independent scoring and stages the trace after the initial decision', () => {
  const item = findClinicalCase('clinical-irregular-palpitations');
  assert.ok(item);
  assert.notEqual(item.id, clinicalCase.id);
  assert.equal(item.stages[0].interactive, undefined);
  assert.equal(item.stages[1].interactive, 'irregular-rhythm');
  assert.equal(item.stages[2].interactive, 'irregular-rhythm');
  assert.equal(new Set(item.stages.flatMap(stage => stage.options.map(option => option.id))).size, 9);
  assert.equal(clinicalScore(['rhythm-ecg', 'rr-irregular', 'atrial-fibrillation'], item), 3);
  assert.equal(clinicalScore(['rhythm-ecg', 'rr-regular'], item), 1);
});

test('the interactive R–R measurements match the peaks of the synthetic waveform', () => {
  assert.deepEqual(irregularRR, [480, 760, 620, 540]);
  assert.ok(irregularRPeaks.every(peak => Math.abs(voltageAt(peak, irregularPoints) - 1.05) < 1e-9));
  assert.ok(irregularPoints.every(([time], index) => index === 0 || time > irregularPoints[index - 1][0]));
  assert.equal(voltageAt(irregularStripMs, irregularPoints), 0);
});

test('the outflow case reveals its simulator before the independent Doppler findings', () => {
  const item = findClinicalCase('clinical-exertional-dyspnea');
  assert.ok(item);
  assert.deepEqual(item.stages.map(stage => stage.interactive), [undefined, 'outflow-obstruction', undefined]);
  assert.ok(item.stages.slice(0, 2).every(stage => !stage.finding.en.includes('46 mmHg')));
  assert.match(item.stages[2].finding.en, /46 mmHg/);
  assert.equal(clinicalScore(['outflow-doppler', 'outflow-equal', 'outflow-severe-as'], item), 2);
});

test('the newborn case separates repeat biochemistry, structural reasoning and genetic confirmation', () => {
  const item = findClinicalCase('clinical-newborn-amino-acids');
  assert.ok(item);
  assert.deepEqual(item.stages.map(stage => stage.interactive), [undefined, 'phe-tyr', undefined]);
  assert.equal(new Set(item.stages.flatMap(stage => stage.options.map(option => option.id))).size, 9);
  assert.ok(item.stages.slice(0, 2).every(stage => !stage.finding.en.includes('pathogenic')));
  assert.match(item.stages[2].finding.en, /opposite copies/);
  for (const stage of item.stages) {
    assert.equal(stage.options.filter(option => option.id === stage.correct).length, 1);
    assert.ok(stage.options.every(option => option.feedback.en && option.feedback.es));
  }
  assert.equal(clinicalScore(['pah-plasma', 'pah-dehydroxylation', 'pah-deficiency'], item), 2);
});

test('the continuous murmur case separates 3D orientation from the diagnostic Doppler report', () => {
  const item = findClinicalCase('clinical-continuous-murmur');
  assert.ok(item);
  assert.deepEqual(item.stages.map(stage => stage.interactive), [undefined, 'great-vessels-3d', undefined]);
  assert.ok(item.stages.slice(0, 2).every(stage => !stage.finding.en.includes('proximal descending')));
  assert.match(item.stages[2].finding.en, /proximal descending aorta and the left pulmonary artery/);
  assert.equal(new Set(item.stages.flatMap(stage => stage.options.map(option => option.id))).size, 9);
  assert.ok(item.stages.every(stage => stage.options.filter(option => option.id === stage.correct).length === 1));
  assert.equal(clinicalScore(['duct-echo', 'duct-aorta', 'duct-pda'], item), 2);
});

test('the hip case presents osteology before the radiographic localization', () => {
  const item = findClinicalCase('clinical-hip-fall');
  assert.ok(item);
  assert.deepEqual(item.stages.map(stage => stage.interactive), [undefined, 'hip-osteology', undefined]);
  assert.ok(item.stages.slice(0, 2).every(stage => !stage.finding.en.includes('fracture line')));
  assert.match(item.stages[2].finding.en, /femoral neck immediately below the head/);
  assert.equal(new Set(item.stages.flatMap(stage => stage.options.map(option => option.id))).size, 9);
  assert.ok(item.stages.every(stage => stage.options.filter(option => option.id === stage.correct).length === 1));
  assert.equal(clinicalScore(['hip-radiographs', 'hip-coxal', 'hip-subcapital'], item), 2);
});

test('macrocytic anemia decisions and bilingual review cards have stable independent IDs', () => {
  const item = findClinicalCase('clinical-macrocytosis');
  assert.ok(item?.reviewCards);
  assert.deepEqual(item.reviewCards.map(card => card.id), ['mcv', 'mma', 'neurologic']);
  assert.ok(item.reviewCards.every(card => card.prompt.en && card.prompt.es && card.answer.en && card.answer.es &&
    card.explanation.en && card.explanation.es));
  assert.ok(item.stages.every(stage => stage.options.filter(option => option.id === stage.correct).length === 1));
  assert.ok(item.stages.slice(0, 2).every(stage => !stage.finding.en.includes('0.72')));
  assert.equal(clinicalScore(['macro-cbc', 'macro-mcv', 'macro-b12'], item), 2);
});

test('the fast pulse case presents diagnostic ECG before the cardiac cycle comparison', () => {
  const item = findClinicalCase('clinical-fast-pulse');
  assert.ok(item);
  assert.deepEqual(item.stages.map(stage => stage.interactive), [undefined, 'fast-sinus-ecg', 'rate-and-diastole']);
  assert.equal(new Set(item.stages.flatMap(stage => stage.options.map(option => option.id))).size, 9);
  assert.ok(item.stages.every(stage => stage.options.filter(option => option.id === stage.correct).length === 1));
  assert.equal(clinicalScore(['fast-pulse-ecg', 'fast-pulse-normal', 'fast-pulse-volume'], item), 2);
});

test('the chest impact case connects osteology with 3D anatomy before radiographic confirmation', () => {
  const item = findClinicalCase('clinical-chest-impact');
  assert.ok(item);
  assert.deepEqual(item.stages.map(stage => stage.interactive), ['thorax-osteology', 'retrosternal-heart', undefined]);
  assert.ok(item.stages.slice(0, 2).every(stage => !stage.finding.en.includes('cortical break')));
  assert.match(item.stages[2].finding.en, /cortical break in the sternal body/);
  assert.equal(new Set(item.stages.flatMap(stage => stage.options.map(option => option.id))).size, 9);
  assert.ok(item.stages.every(stage => stage.options.filter(option => option.id === stage.correct).length === 1));
  assert.equal(clinicalScore(['chest-sternum', 'chest-lv', 'chest-fracture'], item), 2);
});

test('the branched-chain case connects visual identification with its own review deck', () => {
  const item = findClinicalCase('clinical-branched-chain');
  assert.ok(item?.reviewCards);
  assert.deepEqual(item.stages.map(stage => stage.interactive), [undefined, 'branched-chain-amino-acids', undefined]);
  assert.deepEqual(item.reviewCards.map(card => card.id), ['valine-structure', 'alloisoleucine', 'bckd']);
  assert.equal(item.reviewCards[0].moleculeId, 'amino-val');
  assert.ok(item.reviewCards.every(card => card.prompt.en && card.prompt.es && card.explanation.en && card.explanation.es));
  assert.ok(item.stages.every(stage => stage.options.filter(option => option.id === stage.correct).length === 1));
  assert.equal(clinicalScore(['branched-plasma', 'branched-aromatic', 'branched-msud'], item), 2);
});

test('the AV conduction case links its measured trace to a dedicated visual review card', () => {
  const item = findClinicalCase('clinical-delayed-conduction');
  assert.ok(item?.reviewCards);
  assert.deepEqual(item.stages.map(stage => stage.interactive), [undefined, 'long-pr-ecg', undefined]);
  assert.deepEqual(item.reviewCards.map(card => card.id), ['long-pr-pattern', 'pr-endpoints', 'conducted-beats']);
  assert.equal(item.reviewCards[0].ecgId, 'long-pr');
  assert.ok(item.reviewCards.every(card => card.prompt.en && card.prompt.es && card.explanation.en && card.explanation.es));
  assert.ok(item.stages.every(stage => stage.options.filter(option => option.id === stage.correct).length === 1));
  assert.equal(clinicalScore(['conduction-ecg', 'conduction-short', 'conduction-first-degree'], item), 2);
});

test('the ventricular ejection case links the volume curve to a dedicated review deck', () => {
  const item = findClinicalCase('clinical-ventricular-ejection');
  assert.ok(item?.reviewCards);
  assert.deepEqual(item.stages.map(stage => stage.interactive), [undefined, 'ventricular-ejection', undefined]);
  assert.deepEqual(item.reviewCards.map(card => card.id), ['ejection-curve', 'residual-volume', 'reduced-ef']);
  assert.equal(item.reviewCards[0].cycleId, 'reduced-ejection');
  assert.ok(item.reviewCards.every(card => card.prompt.en && card.prompt.es && card.explanation.en && card.explanation.es));
  assert.ok(item.stages.every(stage => stage.options.filter(option => option.id === stage.correct).length === 1));
  assert.equal(clinicalScore(['ejection-echo', 'ejection-90', 'ejection-hfref'], item), 2);
});

test('the atrial-shunt case connects chamber orientation to Doppler and a 3D review card', () => {
  const item = findClinicalCase('clinical-atrial-shunt');
  assert.ok(item?.reviewCards);
  assert.deepEqual(item.stages.map(stage => stage.interactive), [undefined, 'atrial-chambers', undefined]);
  assert.ok(item.stages.slice(0, 2).every(stage => !stage.finding.en.includes('fossa ovalis')));
  assert.match(item.stages[2].finding.en, /fossa ovalis/);
  assert.deepEqual(item.reviewCards.map(card => card.id), ['right-atrium-model', 'secundum-location', 'right-volume']);
  assert.equal(item.reviewCards[0].heartTarget, 'right-atrium');
  assert.ok(item.stages.every(stage => stage.options.filter(option => option.id === stage.correct).length === 1));
  assert.equal(clinicalScore(['atrial-echo', 'atrial-rv', 'atrial-secundum'], item), 2);
});

test('the shoulder case pairs localized radiographic reasoning with a visual bone card', () => {
  const item = findClinicalCase('clinical-shoulder-fall');
  assert.ok(item?.reviewCards);
  assert.deepEqual(item.stages.map(stage => stage.interactive), [undefined, 'shoulder-osteology', undefined]);
  assert.match(item.stages[2].finding.en, /distal to the tubercles/);
  assert.deepEqual(item.reviewCards.map(card => card.id), ['humerus-plate', 'surgical-neck', 'alignment']);
  assert.equal(item.reviewCards[0].boneTarget, 'proximal-humerus');
  assert.ok(item.stages.every(stage => stage.options.filter(option => option.id === stage.correct).length === 1));
  assert.equal(clinicalScore(['shoulder-radiographs', 'shoulder-scapula', 'shoulder-neck-fracture'], item), 2);
});

test('the AV ratio case links both stages of evidence to the review deck', () => {
  const item = findClinicalCase('clinical-av-ratio');
  assert.ok(item?.reviewCards);
  assert.deepEqual(item.stages.map(stage => stage.interactive), [undefined, 'av-ratio-ecg', 'av-output']);
  assert.deepEqual(item.reviewCards.map(card => card.id), ['av-ratio-strip', 'ventricular-output', 'two-to-one-subtype']);
  assert.equal(item.reviewCards[0].ecgId, 'av-ratio');
  assert.equal(item.reviewCards[1].cycleId, 'av-output');
  assert.ok(item.stages.every(stage => stage.options.filter(option => option.id === stage.correct).length === 1));
  assert.equal(clinicalScore(['ratio-ecg', 'ratio-mobitz', 'ratio-fewer-ejections'], item), 2);
});

test('the arm–leg pressure case preserves the evidence sequence and both visual cards', () => {
  const item = findClinicalCase('clinical-arm-leg-pressure');
  assert.ok(item?.reviewCards);
  assert.deepEqual(item.stages.map(stage => stage.interactive), ['thorax-osteology', 'aortic-arch-reference', undefined]);
  assert.match(item.stages[2].finding.en, /aortic isthmus/);
  assert.deepEqual(item.reviewCards.map(card => card.id), ['rib-marker', 'aorta-model', 'pressure-pattern']);
  assert.equal(item.reviewCards[0].boneTarget, 'thorax-rib');
  assert.equal(item.reviewCards[1].heartTarget, 'aorta');
  assert.ok(item.stages.every(stage => stage.options.filter(option => option.id === stage.correct).length === 1));
  assert.equal(clinicalScore(['coarct-collaterals', 'coarct-pulmonary', 'coarct-diagnosis'], item), 2);
});

test('the renal case links both evidence tools and seeds independent visual and text reviews', () => {
  const item = findClinicalCase('clinical-renal-potassium');
  assert.ok(item?.reviewCards);
  assert.deepEqual(item.stages.map(stage => stage.interactive), ['peaked-t-ecg', 'renal-amino-acids', undefined]);
  assert.deepEqual(item.reviewCards.map(card => [card.id, card.ecgId, card.moleculeId]), [
    ['peaked-t', 'peaked-t', undefined], ['glutamine-amide', undefined, 'amino-gln'], ['renal-pattern', undefined, undefined]
  ]);
  assert.equal(clinicalScore(['renal-peaked', 'renal-glutamate', 'renal-type4'], item), 2);
  for (const stage of item.stages) {
    assert.equal(stage.options.filter(option => option.id === stage.correct).length, 1);
    assert.ok(stage.options.every(option => option.feedback.en && option.feedback.es));
  }
});

test('the thyroid case connects its two interactive stages, diagnostic feedback and three review cards', () => {
  const item = findClinicalCase('clinical-thyroid-output');
  assert.ok(item?.reviewCards);
  assert.deepEqual(item.stages.map(stage => stage.interactive), ['phe-tyr', 'thyroid-output', undefined]);
  assert.deepEqual(item.reviewCards.map(card => [card.id, card.moleculeId, card.cycleId]), [
    ['tyrosine-ring', 'amino-tyr', undefined], ['output-curve', undefined, 'thyroid-output'], ['graves-pattern', undefined, undefined]
  ]);
  assert.equal(clinicalScore(['thyroid-tyrosine', 'thyroid-rate-only', 'thyroid-graves'], item), 2);
  assert.ok(item.stages.every(stage => stage.options.filter(option => option.id === stage.correct).length === 1 &&
    stage.options.every(option => option.feedback.en && option.feedback.es)));
});

test('the homocystinuria case links pulmonary and sulfur evidence with independent FSRS cards', () => {
  const item = findClinicalCase('clinical-homocystinuria');
  assert.ok(item?.reviewCards);
  assert.deepEqual(item.stages.map(stage => stage.interactive), ['pulmonary-route-3d', 'sulfur-amino-acids', undefined]);
  assert.deepEqual(item.reviewCards.map(card => [card.id, card.heartTarget, card.moleculeId]), [
    ['pulmonary-trunk-model', 'pulmonary-trunk', undefined],
    ['methionine-thioether', undefined, 'amino-met'],
    ['cbs-lab-pattern', undefined, undefined]
  ]);
  assert.equal(clinicalScore(['hcu-pulmonary', 'hcu-cysteine', 'hcu-cbs'], item), 2);
  assert.ok(item.stages.every(stage => stage.options.filter(option => option.id === stage.correct).length === 1 &&
    stage.options.every(option => option.feedback.en && option.feedback.es)));
});

test('the bone-fragility case links the femur and glycine to independent visual review cards', () => {
  const item = findClinicalCase('clinical-bone-fragility');
  assert.ok(item?.reviewCards);
  assert.deepEqual(item.stages.map(stage => stage.interactive), ['hip-osteology', 'collagen-amino-acids', undefined]);
  assert.deepEqual(item.reviewCards.map(card => [card.id, card.boneTarget, card.moleculeId]), [
    ['femur-plate', 'femur', undefined], ['glycine-size', undefined, 'amino-gly'], ['collagen-type-one', undefined, undefined]
  ]);
  assert.equal(clinicalScore(['oi-femur', 'oi-thiol', 'oi-diagnosis'], item), 2);
  assert.ok(item.stages.every(stage => stage.options.filter(option => option.id === stage.correct).length === 1 &&
    stage.options.every(option => option.feedback.en && option.feedback.es)));
});

test('the right bundle case connects both evidence stages to visual review cards', () => {
  const item = findClinicalCase('clinical-right-bundle');
  assert.ok(item?.reviewCards);
  assert.deepEqual(item.stages.map(stage => stage.interactive), ['bundle-branch-ecg', 'ventricular-cavities-3d', undefined]);
  assert.deepEqual(item.reviewCards.map(card => [card.id, card.ecgId, card.heartTarget]), [
    ['terminal-r-prime', 'bundle-v1', undefined], ['right-ventricle-cavity', undefined, 'right-ventricle'], ['complete-rbbb-pattern', undefined, undefined]
  ]);
  assert.equal(clinicalScore(['bundle-terminal-pair', 'bundle-left', 'bundle-rbbb'], item), 2);
  assert.ok(item.stages.every(stage => stage.options.filter(option => option.id === stage.correct).length === 1 &&
    stage.options.every(option => option.feedback.en && option.feedback.es)));
});

test('the osteomalacia case links QT and pelvic evidence to separate review cards', () => {
  const item = findClinicalCase('clinical-osteomalacia-qt');
  assert.ok(item?.reviewCards);
  assert.deepEqual(item.stages.map(stage => stage.interactive), ['calcium-qt-ecg', 'hip-osteology', undefined]);
  assert.deepEqual(item.reviewCards.map(card => [card.id, card.ecgId, card.boneTarget]), [
    ['qt-st-segment', 'calcium-qt', undefined], ['pelvis-plate', undefined, 'hip-bone'], ['mineralization-pattern', undefined, undefined]
  ]);
  assert.equal(clinicalScore(['calcium-st', 'calcium-femur', 'calcium-osteomalacia'], item), 2);
  assert.ok(item.stages.every(stage => stage.options.filter(option => option.id === stage.correct).length === 1 &&
    stage.options.every(option => option.feedback.en && option.feedback.es)));
});

test('the tamponade case links filling and ventricular evidence to separate review cards', () => {
  const item = findClinicalCase('clinical-pericardial-tamponade');
  assert.ok(item?.reviewCards);
  assert.deepEqual(item.stages.map(stage => stage.interactive), ['tamponade-filling', 'tamponade-ventricles', undefined]);
  assert.deepEqual(item.reviewCards.map(card => [card.id, card.cycleId, card.heartTarget]), [
    ['restricted-filling-curve', 'restricted-filling', undefined],
    ['tamponade-right-ventricle', undefined, 'right-ventricle'],
    ['tamponade-hemodynamics', undefined, undefined]
  ]);
  assert.equal(clinicalScore(['tamponade-volume-45', 'tamponade-lv', 'tamponade-diagnosis'], item), 2);
  assert.ok(item.stages.every(stage => stage.options.filter(option => option.id === stage.correct).length === 1 &&
    stage.options.every(option => option.feedback.en && option.feedback.es)));
});

test('the pelvic hemorrhage case uses the symphysis and the output comparison in its review deck', () => {
  const item = findClinicalCase('clinical-pelvic-hemorrhage');
  assert.ok(item?.reviewCards);
  assert.deepEqual(item.stages.map(stage => stage.interactive), ['pelvic-ring-osteology', 'pelvic-output-cycle', undefined]);
  assert.deepEqual(item.reviewCards.map(card => [card.id, card.boneTarget, card.cycleId]), [
    ['symphysis-plate', 'pubic-symphysis', undefined],
    ['pelvic-output-curve', undefined, 'pelvic-output'],
    ['hemorrhagic-pattern', undefined, undefined]
  ]);
  assert.equal(clinicalScore(['pelvic-symphysis', 'pelvic-full', 'pelvic-hemorrhagic'], item), 2);
  assert.ok(item.stages.every(stage => stage.options.filter(option => option.id === stage.correct).length === 1 &&
    stage.options.every(option => option.feedback.en && option.feedback.es)));
});

test('the inferior infarction case links all three visual tools to its review deck', () => {
  const item = findClinicalCase('clinical-inferior-infarction');
  assert.ok(item?.reviewCards);
  assert.deepEqual(item.stages.map(stage => stage.interactive), [
    'inferior-st-ecg', 'inferior-coronaries-3d', 'ventricular-ejection', undefined
  ]);
  assert.deepEqual(item.reviewCards.map(card => [card.id, card.ecgId, card.heartTarget, card.cycleId]), [
    ['inferior-st-strip', 'inferior-st', undefined, undefined],
    ['right-coronary-model', undefined, 'right-coronary', undefined],
    ['inferior-ejection-curve', undefined, undefined, 'reduced-ejection'],
    ['inferior-infarction-diagnosis', undefined, undefined, undefined]
  ]);
  assert.equal(clinicalScore(['inferior-reciprocal', 'inferior-rca', 'inferior-less-filling', 'inferior-stemi'], item), 3);
  assert.ok(item.stages.every(stage => stage.options.filter(option => option.id === stage.correct).length === 1 &&
    stage.options.every(option => option.feedback.en && option.feedback.es)));
});

test('the tension pneumothorax case connects three interactive references with separate visual cards', () => {
  const item = findClinicalCase('clinical-tension-pneumothorax');
  assert.ok(item?.reviewCards);
  assert.deepEqual(item.stages.map(stage => stage.interactive), [
    'thorax-osteology', 'fast-sinus-ecg', 'tamponade-filling', undefined
  ]);
  assert.deepEqual(item.reviewCards.map(card => [card.id, card.boneTarget, card.ecgId, card.cycleId]), [
    ['lateral-rib-plate', 'thorax-rib', undefined, undefined],
    ['sinus-tachycardia-strip', undefined, 'fast-sinus', undefined],
    ['obstructed-filling-curve', undefined, undefined, 'restricted-filling'],
    ['pleural-obstructive-shock', undefined, undefined, undefined]
  ]);
  assert.equal(clinicalScore(['tension-rib', 'tension-sinus', 'tension-esv', 'tension-diagnosis'], item), 3);
  assert.ok(item.stages.every(stage => stage.options.filter(option => option.id === stage.correct).length === 1 &&
    stage.options.every(option => option.feedback.en && option.feedback.es)));
});

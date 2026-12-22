import { parseExam } from '@/features/exams/exam-engine';

import { createCumulativeExam } from './exam-cumulative';

export const anatomyPhysiologyExam = __DEV__ ? parseExam(require('./exam-anatomy-physiology.json')) : undefined;

export const cardiorespiratoryExam = __DEV__ ? parseExam(require('./exam-cardiorespiratory.json')) : undefined;

const renalEndocrineExam = __DEV__ ? parseExam(require('./exam-renal-endocrine.json')) : undefined;

const neuromuscularExam = __DEV__ ? parseExam(require('./exam-neuromuscular.json')) : undefined;

const digestiveMetabolismExam = __DEV__ ? parseExam(require('./exam-digestive-metabolism.json')) : undefined;

const lymphaticImmuneExam = __DEV__ ? parseExam(require('./exam-lymphatic-immune.json')) : undefined;

const skinThermoregulationExam = __DEV__ ? parseExam(require('./exam-skin-thermoregulation.json')) : undefined;

const reproductiveMenstrualCycleExam = __DEV__ ? parseExam(require('./exam-reproductive-menstrual-cycle.json')) : undefined;

const integrativeClinicalExam = __DEV__ ? parseExam(require('./exam-integrative-clinical.json')) : undefined;

const subjectExams = [
  { exam: anatomyPhysiologyExam, testID: 'open-anatomy-exam' },
  { exam: cardiorespiratoryExam, testID: 'open-cardiorespiratory-exam' },
  { exam: renalEndocrineExam, testID: 'open-renal-endocrine-exam' },
  { exam: neuromuscularExam, testID: 'open-neuromuscular-exam' },
  { exam: digestiveMetabolismExam, testID: 'open-digestive-metabolism-exam' },
  { exam: lymphaticImmuneExam, testID: 'open-lymphatic-immune-exam' },
  { exam: skinThermoregulationExam, testID: 'open-skin-thermoregulation-exam' },
  { exam: reproductiveMenstrualCycleExam, testID: 'open-reproductive-menstrual-cycle-exam' },
  { exam: integrativeClinicalExam, testID: 'open-integrative-clinical-exam' },
].flatMap(({ exam, testID }) => exam ? [{ exam, testID }] : []);

export const practiceExams = __DEV__ ? [
  ...subjectExams,
  { exam: createCumulativeExam(subjectExams.map(({ exam }) => exam)), testID: 'open-cumulative-final-exam' },
] : subjectExams;

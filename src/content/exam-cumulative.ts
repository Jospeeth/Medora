import { parseExam, type Exam } from '../features/exams/exam-engine';

import { cumulativeExamId } from './cumulative-exam-systems';

const kneeQuestion = {
  id: 'tibiofemoral-bones',
  kind: 'choice',
  sourceUrl: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/9-6-anatomy-of-selected-synovial-joints',
  prompt: {
    en: 'Which two bones meet at the tibiofemoral joint?',
    es: '¿Qué dos huesos se articulan en la articulación tibiofemoral?',
  },
  correct: 'femur-tibia',
  choices: [
    { id: 'femur-patella', label: { en: 'Femur and patella', es: 'Fémur y rótula' } },
    { id: 'femur-tibia', label: { en: 'Femur and tibia', es: 'Fémur y tibia' } },
    { id: 'tibia-fibula', label: { en: 'Tibia and fibula', es: 'Tibia y peroné' } },
  ],
  feedback: {
    'femur-patella': {
      en: 'These bones meet at the patellofemoral joint, on the front of the knee.',
      es: 'Estos huesos se articulan en la articulación femororrotuliana, en la parte anterior de la rodilla.',
    },
    'femur-tibia': {
      en: 'The rounded femoral condyles meet the top of the tibia on both sides of the knee.',
      es: 'Los cóndilos redondeados del fémur se articulan con la parte superior de la tibia a ambos lados de la rodilla.',
    },
    'tibia-fibula': {
      en: 'These bones meet near the knee at the proximal tibiofibular joint.',
      es: 'Estos huesos se unen cerca de la rodilla en la articulación tibiofibular proximal.',
    },
  },
} as const;

const selectedQuestions = [
  'cavity',
  'skeletal-troponin',
  'saltatory-nodes',
  'isovolumetric',
  'oxygen',
  'bile-emulsification',
  'fed-glycogen',
  'filtration-pressure',
  'thyroid-feedback',
  'lower-limb-lymph-return',
  'antibody-secreting-plasma-cell',
  'avascular-epidermis',
  'preovulatory-lh-surge',
  'case-humid-heat-loss',
];

export function createCumulativeExam(exams: readonly Exam[]): Exam {
  const byId = new Map(exams.flatMap(exam => exam.questions.map(question => [question.id, question] as const)));
  const questions = [
    { ...kneeQuestion, explanation: kneeQuestion.feedback[kneeQuestion.correct] },
    ...selectedQuestions.map(id => {
      const question = byId.get(id);
      if (!question) throw new Error(`Missing cumulative exam question: ${id}`);
      return question;
    }),
  ];

  return parseExam({
    id: cumulativeExamId,
    version: 1,
    title: { en: 'Cumulative final exam', es: 'Examen final acumulativo' },
    specialty: 'anatomy-and-physiology',
    simulated: true,
    status: 'PENDING_MEDICAL_REVIEW',
    origin: 'Original bilingual questions and selected Medora exam questions.',
    sourceUrls: [...new Set(questions.map(question => question.sourceUrl))],
    start: questions[0].id,
    activities: questions.map((question, index) => ({ ...question, next: questions[index + 1]?.id })),
  });
}

export const cumulativeExamId = 'cumulative-final-exam';

// Each item contributes to one system so the original score can be reconciled.
export const cumulativeExamSystems = {
  skeletal: { title: { en: 'Skeletal and articular', es: 'Esquelético y articular' }, questions: ['tibiofemoral-bones'] },
  muscular: { title: { en: 'Muscular', es: 'Muscular' }, questions: ['skeletal-troponin'] },
  nervous: { title: { en: 'Nervous', es: 'Nervioso' }, questions: ['saltatory-nodes'] },
  cardiovascular: { title: { en: 'Cardiovascular', es: 'Cardiovascular' }, questions: ['isovolumetric'] },
  respiratory: { title: { en: 'Respiratory', es: 'Respiratorio' }, questions: ['cavity', 'oxygen'] },
  digestive: { title: { en: 'Digestive', es: 'Digestivo' }, questions: ['bile-emulsification'] },
  urinary: { title: { en: 'Urinary', es: 'Urinario' }, questions: ['filtration-pressure'] },
  endocrine: { title: { en: 'Endocrine and metabolism', es: 'Endocrino y metabolismo' }, questions: ['fed-glycogen', 'thyroid-feedback'] },
  lymphatic: {
    title: { en: 'Lymphatic and immune', es: 'Linfático e inmunitario' },
    questions: ['lower-limb-lymph-return', 'antibody-secreting-plasma-cell'],
  },
  integumentary: { title: { en: 'Skin and thermoregulation', es: 'Piel y termorregulación' }, questions: ['avascular-epidermis', 'case-humid-heat-loss'] },
  reproductive: { title: { en: 'Reproductive', es: 'Reproductor' }, questions: ['preovulatory-lh-surge'] },
};

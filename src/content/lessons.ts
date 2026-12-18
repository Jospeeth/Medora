import { questions, skeletalCatalog, skeletonLesson, structures } from './skeleton';
import { validateSkeletalCatalog, type SkeletalStructure } from './skeleton-schema';
import { aminoAcids, identificationChoices } from './amino-acids';
import { ecgMarks, ecgOptionIds, ecgReference } from './ecg';
import { clinicalCases, findClinicalCase, type ClinicalCase } from './clinical-case';
import type { Locale } from '../core/localization/strings';

type Localized = Record<Locale, string>;
export type Structure = Omit<SkeletalStructure, 'marker'>;

export type Lesson = {
  id: string;
  version: number;
  viewer: 'skeleton' | 'heart' | 'molecule' | 'ecg' | 'clinical';
  minutes: number;
  title: Localized;
  objective: Localized;
  intro: Localized;
  reference: string;
  illustration: string;
  attribution: string;
  structures: readonly Structure[];
  questions: readonly Structure[];
};

const heartReference = 'https://www.nhlbi.nih.gov/health/heart/blood-flow';

const heartStructures: Structure[] = [
  {
    id: 'aorta', latin: 'Aorta', reference: heartReference,
    copy: {
      en: { name: 'Aorta', simple: 'The aorta carries blood from the left ventricle to the body.', advanced: 'Blood leaves the left ventricle through the aortic valve and enters the ascending aorta.', clue: 'This vessel receives blood from the left ventricle and supplies the systemic circulation.' },
      es: { name: 'Aorta', simple: 'La aorta lleva sangre del ventrículo izquierdo al cuerpo.', advanced: 'La sangre sale del ventrículo izquierdo por la válvula aórtica y entra en la aorta ascendente.', clue: 'Este vaso recibe sangre del ventrículo izquierdo y la lleva a la circulación sistémica.' }
    }
  },
  {
    id: 'pulmonary-trunk', latin: 'Truncus pulmonalis', reference: heartReference,
    copy: {
      en: { name: 'Pulmonary trunk', simple: 'The pulmonary trunk carries blood from the right ventricle toward the lungs.', advanced: 'After crossing the pulmonary valve, blood enters the pulmonary trunk, which divides into the right and left pulmonary arteries.', clue: 'This vessel leaves the right ventricle and divides toward both lungs.' },
      es: { name: 'Tronco pulmonar', simple: 'El tronco pulmonar lleva sangre del ventrículo derecho hacia los pulmones.', advanced: 'Tras cruzar la válvula pulmonar, la sangre entra en el tronco pulmonar, que se divide en las arterias pulmonares derecha e izquierda.', clue: 'Este vaso sale del ventrículo derecho y se divide hacia ambos pulmones.' }
    }
  },
  {
    id: 'right-atrium', latin: 'Atrium dextrum', reference: heartReference,
    copy: {
      en: { name: 'Right atrium', simple: 'The right atrium receives blood returning from the body through the venae cavae.', advanced: 'Blood passes from the right atrium through the tricuspid valve into the right ventricle. The model shows the atrial wall.', clue: 'This chamber receives systemic venous blood before it passes through the tricuspid valve.' },
      es: { name: 'Aurícula derecha', simple: 'La aurícula derecha recibe sangre que regresa del cuerpo por las venas cavas.', advanced: 'La sangre pasa de la aurícula derecha al ventrículo derecho por la válvula tricúspide. El modelo muestra la pared auricular.', clue: 'Esta cavidad recibe sangre venosa sistémica antes de que pase por la válvula tricúspide.' }
    }
  }
];

export const heartLesson: Lesson = {
  id: 'heart-orientation', version: 1, viewer: 'heart', minutes: 4,
  title: { en: 'Heart anatomy in 3D', es: 'Anatomía del corazón en 3D' },
  objective: { en: 'Identify three structures and follow the path of blood through the heart.', es: 'Identifica tres estructuras y sigue el recorrido de la sangre por el corazón.' },
  intro: {
    en: 'Explore the right atrial wall, aorta and pulmonary trunk. This reference model shows selected structures and shortened vessels. Colors distinguish structures.',
    es: 'Explora la pared de la aurícula derecha, la aorta y el tronco pulmonar. Este modelo de referencia muestra estructuras seleccionadas y vasos recortados. Los colores distinguen las estructuras.'
  },
  reference: heartReference,
  illustration: 'https://github.com/organui/heart-3d#model-credits-and-review-status',
  attribution: 'BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International. OrganUI Heart model adaptation.',
  structures: heartStructures, questions: heartStructures
};

export const boneLesson: Lesson = { ...skeletonLesson, viewer: 'skeleton', structures, questions };
const molecularStructures: Structure[] = aminoAcids.map(acid => ({
  id: acid.id, latin: acid.short, reference: acid.source,
  copy: {
    en: { name: acid.name.en, simple: `Its side chain is ${acid.chain.en}. Formula ${acid.formula}.`, advanced: acid.iupac,
      clue: `Side chain ${acid.chain.en}` },
    es: { name: acid.name.es, simple: `Su cadena lateral es ${acid.chain.es}. Fórmula ${acid.formula}.`, advanced: acid.iupac,
      clue: `Cadena lateral ${acid.chain.es}` }
  }
}));

export const molecularLesson: Lesson = {
  id: 'amino-acid-identification', version: 1, viewer: 'molecule', minutes: 8,
  title: { en: 'Amino acid identification', es: 'Identificación de aminoácidos' },
  objective: { en: 'Recognize all 20 standard amino acids by their structures.', es: 'Reconoce los 20 aminoácidos estándar por sus estructuras.' },
  intro: { en: 'Look at the side chain before choosing a name. The diagrams use conventional neutral formulas.',
    es: 'Observa la cadena lateral antes de elegir un nombre. Los diagramas usan fórmulas neutras convencionales.' },
  reference: 'https://iupac.qmul.ac.uk/AminoAcid/AA212.html',
  illustration: 'https://pubchem.ncbi.nlm.nih.gov/docs/pug-rest',
  attribution: 'PubChem Compound structural data, NCBI. Local drawings generated with RDKit.',
  structures: molecularStructures, questions: molecularStructures
};

const ecgStructures: Structure[] = ecgMarks.map(mark => ({
  id: mark.id, latin: mark.label.en, reference: ecgReference,
  copy: {
    en: { name: mark.label.en, simple: mark.explanation.en, advanced: mark.explanation.en, clue: mark.clue.en },
    es: { name: mark.label.es, simple: mark.explanation.es, advanced: mark.explanation.es, clue: mark.clue.es }
  }
}));

export const ecgLesson: Lesson = {
  id: 'ecg-basic-interpretation', version: 1, viewer: 'ecg', minutes: 4,
  title: { en: 'Basic ECG interpretation', es: 'Interpretación básica del ECG' },
  objective: { en: 'Recognize P, PR, QRS, ST and T on a schematic lead II trace.',
    es: 'Reconoce P, PR, QRS, ST y T en un trazado esquemático de la derivación II.' },
  intro: { en: 'Identify the highlighted region of this synthetic two-beat trace.',
    es: 'Identifica la región resaltada de este trazado sintético de dos latidos.' },
  reference: ecgReference, illustration: ecgReference,
  attribution: 'Original synthetic waveform for Medora. Open RN and NCBI Bookshelf provide the interpretation reference.',
  questions: ecgStructures, structures: ecgStructures
};

function caseToLesson(clinicalCase: ClinicalCase): Lesson {
  const caseOptions: Structure[] = clinicalCase.stages.flatMap(stage => stage.options.map(option => ({
    id: option.id, latin: option.label.en, reference: clinicalCase.sources[0].url,
    copy: {
      en: { name: option.label.en, simple: option.feedback.en, advanced: option.feedback.en, clue: stage.question.en },
      es: { name: option.label.es, simple: option.feedback.es, advanced: option.feedback.es, clue: stage.question.es }
    }
  })));

  return {
    ...clinicalCase, viewer: 'clinical', intro: clinicalCase.stages[0].finding,
    reference: clinicalCase.sources[0].url, illustration: clinicalCase.sources[0].url,
    attribution: 'Original fictional case for Medora.',
    structures: caseOptions, questions: clinicalCase.stages.map(stage => caseOptions.find(option => option.id === stage.correct)!)
  };
}

export const caseLessons = clinicalCases.map(caseToLesson);
export const lessons: readonly Lesson[] = [boneLesson, heartLesson, molecularLesson, ecgLesson, ...caseLessons];

export function optionsForQuestion(lesson: Lesson, questionId: string) {
  if (lesson.viewer === 'clinical') {
    const stage = findClinicalCase(lesson.id)?.stages.find(item => item.correct === questionId);
    return lesson.structures.filter(option => stage?.options.some(item => item.id === option.id));
  }
  if (lesson.viewer === 'ecg') {
    const ids = ecgOptionIds(questionId);
    return lesson.structures.filter(structure => ids.some(id => id === structure.id));
  }
  if (lesson.viewer !== 'molecule') return lesson.structures;
  const index = lesson.questions.findIndex(question => question.id === questionId);
  return identificationChoices(index, lesson.structures.length).map(choice => lesson.structures[choice]);
}

export function findLesson(id?: string) {
  return lessons.find(lesson => lesson.id === id) ?? boneLesson;
}

export function validateLessons() {
  validateSkeletalCatalog(skeletalCatalog);
  const ids = new Set<string>();
  for (const lesson of lessons) {
    const structureIds = new Set(lesson.structures.map(structure => structure.id));
    if (ids.has(lesson.id) || structureIds.size !== lesson.structures.length || !lesson.questions.length
      || lesson.questions.some(question => !structureIds.has(question.id))) {
      throw new Error(`Invalid lesson catalog entry: ${lesson.id}`);
    }
    ids.add(lesson.id);
  }
}

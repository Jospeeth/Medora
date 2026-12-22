import { bowelNotes, cardiacNotes, muscleNotes, neuralNotes, reproductiveNotes } from './anatomy-function-notes';
import respiratory from './respiratory-model.json';
import digestive from './digestive-model.json';
import urinary from './urinary-model.json';
import nervous from './nervous-model.json';
import lymphatic from './lymphatic-model.json';
import reproductive from './reproductive-model.json';
import muscular from './muscle-model.json';
import cardiac from './heart-complete.json';
import { heartLesson } from './lessons';
import { digestivePhases } from './digestive-transit';
import { urinaryPhases } from './urinary-phases';
import { skinStructures } from './skin';
import { axisStructures, endocrineReference } from './endocrine-axis';
import { lymphOrganNotes, lymphPhases } from './lymphatic-phases';

export type AnatomicalText = { en: string; es: string };
export type AnatomyItem = AnatomicalText & {
  id: string;
  group?: AnatomicalText;
  description?: AnatomicalText;
  source?: string;
};

const section = (slug: string) => 'https://openstax.org/books/anatomy-and-physiology-2e/pages/' + slug;
const labels = {
  cardiovascular: { en: 'Cardiovascular system', es: 'Sistema cardiovascular' },
  respiratory: { en: 'Respiratory system', es: 'Sistema respiratorio' },
  digestive: { en: 'Digestive system', es: 'Sistema digestivo' },
  urinary: { en: 'Urinary system', es: 'Sistema urinario' },
  nervous: { en: 'Nervous system', es: 'Sistema nervioso' },
  endocrine: { en: 'Endocrine system', es: 'Sistema endocrino' },
  lymphatic: { en: 'Lymphatic system', es: 'Sistema linfático' },
  skin: { en: 'Integumentary system', es: 'Sistema tegumentario' },
  reproductive: { en: 'Reproductive system', es: 'Sistema reproductor' },
  muscular: { en: 'Muscular system', es: 'Sistema muscular' },
} satisfies Record<string, AnatomicalText>;

const lobes = { en: 'Pulmonary lobes', es: 'Lóbulos pulmonares' };
const airways = { en: 'Airways', es: 'Vía aérea' };
const breathingMuscles = { en: 'Breathing muscles', es: 'Músculos respiratorios' };
const lungs: AnatomyItem[] = respiratory.map(item => {
  const isLobe = /^(left|right)-(upper|middle|lower)$/.test(item.id);
  const isDiaphragm = item.id === 'diaphragm';
  return { ...item, group: isLobe ? lobes : isDiaphragm ? breathingMuscles : airways,
    description: isLobe
      ? { en: 'Contains lung tissue where oxygen and carbon dioxide are exchanged with blood.', es: 'Contiene tejido pulmonar donde se intercambian oxígeno y dióxido de carbono con la sangre.' }
      : isDiaphragm
        ? { en: 'Contracts and descends during inhalation, increasing the volume of the chest.', es: 'Se contrae y desciende durante la inspiración, aumentando el volumen del tórax.' }
        : { en: 'Conducts air between the upper airway and the branches inside the lungs.', es: 'Conduce el aire entre la vía respiratoria superior y las ramas dentro de los pulmones.' },
    source: section(isDiaphragm ? '22-3-the-process-of-breathing' : '22-2-the-lungs'),
  };
});

const coreHeart = heartLesson.structures.map(item => ({
  id: item.id, en: item.copy.en.name, es: item.copy.es.name,
  description: { en: item.copy.en.simple, es: item.copy.es.simple }, source: section('19-1-heart-anatomy'),
}));
const valves: AnatomyItem[] = [
  { id: 'aortic', en: 'Aortic valve', es: 'Válvula aórtica' },
  { id: 'pulmonary', en: 'Pulmonary valve', es: 'Válvula pulmonar' },
  { id: 'tricuspid', en: 'Tricuspid valve', es: 'Válvula tricúspide' },
  { id: 'mitral', en: 'Mitral valve', es: 'Válvula mitral' },
].map(item => ({ ...item, group: { en: 'Valves', es: 'Válvulas' },
  description: { en: 'Opens and closes with pressure changes and helps keep blood moving in one direction.', es: 'Se abre y cierra con los cambios de presión y ayuda a mantener el flujo en un solo sentido.' },
  source: section('19-1-heart-anatomy'),
}));
const heart: AnatomyItem[] = [
  ...cardiac.flatMap(item => item.en && item.es ? [{ id: item.id, en: item.en, es: item.es,
    group: item.id.includes('atrium') || item.id.includes('ventricle')
      ? { en: 'Chambers', es: 'Cavidades' } : { en: 'Blood vessels', es: 'Vasos sanguíneos' },
    description: coreHeart.find(core => core.id === item.id)?.description ?? cardiacNotes[item.id], source: section('19-1-heart-anatomy'),
  }] : []),
  ...valves,
];

const legacyHeart = [
  ...heart.filter(item => ['right-atrium', 'left-atrium', 'right-ventricle', 'left-ventricle', 'aorta',
    'pulmonary-trunk', 'superior-vena-cava', 'left-coronary', 'right-coronary'].includes(item.id)),
  { id: 'ventricular-wall', en: 'Ventricular wall', es: 'Pared ventricular',
    group: { en: 'Chambers', es: 'Cavidades' },
    description: { en: 'Its myocardium contracts to generate the pressure that ejects blood from the ventricles.',
      es: 'Su miocardio se contrae y genera la presión que expulsa la sangre de los ventrículos.' },
    source: section('19-1-heart-anatomy') },
];

const pairedNotes = (items: readonly { id: string; en: readonly string[]; es: readonly string[] }[], source: string): AnatomyItem[] =>
  items.map(item => ({ id: item.id, en: item.en[0], es: item.es[0],
    description: { en: item.en[1], es: item.es[1] }, source }));
const lymphNotes = {
  inguinal: lymphPhases[0],
  iliac: lymphPhases[1],
  lumbar: lymphPhases[2],
  'venous-angle': lymphPhases[5],
};
const lymph = lymphatic.map(item => {
  const note = lymphNotes[item.id as keyof typeof lymphNotes];
  const organNote = lymphOrganNotes[item.id as keyof typeof lymphOrganNotes];
  return { ...item, description: organNote ?? (note ? { en: note.en[1], es: note.es[1] } : undefined),
    source: section('21-1-anatomy-of-the-lymphatic-and-immune-systems') };
});

const notes = (phase: { en: readonly string[]; es: readonly string[] }) =>
  ({ en: phase.en[1], es: phase.es[1] });
const alimentary = { en: 'Digestive tract', es: 'Tubo digestivo' };
const accessory = { en: 'Accessory organs', es: 'Órganos accesorios' };
const digestiveItems = digestive.map(item => {
  const group = ['pancreas', 'gallbladder'].includes(item.id) ? accessory : alimentary;
  const phase = digestivePhases.find(phase => phase.id === item.id)
    ?? (['duodenum', 'jejunum', 'ileum'].includes(item.id) ? digestivePhases[2]
      : item.id.endsWith('-colon') ? digestivePhases[3] : undefined);
  const description = phase ? notes(phase) : item.id === 'pancreas'
    ? { en: 'Releases digestive enzymes and bicarbonate into the duodenum.', es: 'Libera enzimas digestivas y bicarbonato hacia el duodeno.' }
    : item.id === 'gallbladder'
      ? { en: 'Stores and concentrates bile before releasing it into the small intestine.', es: 'Almacena y concentra la bilis antes de liberarla hacia el intestino delgado.' } : bowelNotes[item.id];
  return { ...item, group, description, source: section(group === accessory
    ? '23-6-accessory-organs-in-digestion-the-liver-pancreas-and-gallbladder'
    : item.id === 'esophagus' ? '23-3-the-mouth-pharynx-and-esophagus'
      : item.id === 'stomach' ? '23-4-the-stomach' : '23-5-the-small-and-large-intestines') };
});
const urinaryItems = urinary.map(item => {
  const kidney = item.id.endsWith('-kidney');
  const detail = kidney ? urinaryPhases[0] : item.id.endsWith('-ureter') ? urinaryPhases[3]
    : item.id === 'bladder' ? urinaryPhases[4] : urinaryPhases[5];
  return { ...item, description: notes(detail), group: kidney ? { en: 'Kidneys', es: 'Riñones' } : { en: 'Urinary tract', es: 'Vías urinarias' },
    source: section(kidney ? '25-5-physiology-of-urine-formation' : '25-2-gross-anatomy-of-urine-transport') };
});
const skeletalGroup = { en: 'Bones', es: 'Huesos' };
const musclesGroup = { en: 'Muscles', es: 'Músculos' };
const elbowBones: Record<string, AnatomicalText> = {
  scapula: { en: 'Right scapula', es: 'Escápula derecha' },
  humerus: { en: 'Right humerus', es: 'Húmero derecho' },
  radius: { en: 'Right radius', es: 'Radio derecho' },
  ulna: { en: 'Right ulna', es: 'Cúbito derecho' },
};
const nervousItems = nervous.map(item => {
  const cord = item.id.startsWith('cord-');
  const group = cord ? { en: 'Spinal cord', es: 'Médula espinal' } : { en: 'Brain', es: 'Encéfalo' };
  const description = cord
    ? { en: 'Carries signals between the brain and spinal nerves and participates in reflexes.', es: 'Transmite señales entre el encéfalo y los nervios espinales y participa en reflejos.' }
    : item.id === 'cerebellum'
      ? { en: 'Uses sensory feedback to help coordinate movement.', es: 'Utiliza la información sensorial para ayudar a coordinar el movimiento.' } : neuralNotes[item.id];
  return { ...item, group, description, source: section('13-2-the-central-nervous-system') };
});

export function getAnatomyCatalog(options: Partial<{
  complete: boolean; respiratory: boolean; digestive: boolean; urinary: boolean; nervous: boolean;
  endocrine: boolean; lymphatic: boolean; skin: boolean; reproductive?: 'female' | 'male'; muscular?: 'atlas' | 'elbow';
}>): { system: AnatomicalText; items: readonly AnatomyItem[] } {
  if (options.respiratory) return { system: labels.respiratory, items: lungs };
  if (options.digestive) return { system: labels.digestive, items: digestiveItems };
  if (options.urinary) return { system: labels.urinary, items: urinaryItems };
  if (options.nervous) return { system: labels.nervous, items: nervousItems };
  if (options.endocrine) return { system: labels.endocrine, items: pairedNotes(axisStructures, endocrineReference) };
  if (options.lymphatic) return { system: labels.lymphatic, items: lymph };
  if (options.skin) return { system: labels.skin, items: pairedNotes(skinStructures, section('5-1-layers-of-the-skin')) };
  if (options.reproductive) return { system: labels.reproductive, items: reproductive[options.reproductive].map(item => ({ ...item, description: reproductiveNotes[item.id], source: section(options.reproductive === 'female'
    ? '27-2-anatomy-and-physiology-of-the-ovarian-reproductive-system' : '27-1-anatomy-and-physiology-of-the-testicular-reproductive-system') })) };
  if (options.muscular) return { system: labels.muscular, items: muscular[options.muscular].flatMap(item => {
    const name = item.en && item.es ? { en: item.en, es: item.es } : elbowBones[item.id];
    if (!name) return [];
    return [{ id: item.id, ...name, group: elbowBones[item.id] ? skeletalGroup : musclesGroup, description: muscleNotes[item.id],
      source: section(elbowBones[item.id] ? '8-2-bones-of-the-upper-limb' : item.id === 'abdominis' ? '11-4-axial-muscles-of-the-abdominal-wall-and-thorax'
        : ['gluteus', 'quadriceps', 'hamstrings', 'gastrocnemius', 'tibialis'].includes(item.id)
          ? '11-6-appendicular-muscles-of-the-pelvic-girdle-and-lower-limbs'
          : '11-5-muscles-of-the-pectoral-girdle-and-upper-limbs') }];
  }) };
  return { system: labels.cardiovascular, items: options.complete ? heart : legacyHeart };
}

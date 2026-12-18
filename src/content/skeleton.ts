import type { SkeletalCatalog, SkeletalLesson, SkeletalStructure } from './skeleton-schema.ts';

export const skeletonLesson = {
  id: 'skeletal-orientation',
  version: 1,
  subject: 'anatomy',
  topic: 'osteology',
  difficulty: 'beginner',
  status: 'draft',
  minutes: 4,
  reference: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/7-1-divisions-of-the-skeletal-system',
  illustration: 'https://commons.wikimedia.org/wiki/File:Human_skeleton_front_-_no_labels.svg',
  license: 'Public domain',
  attribution: 'Mariana Ruiz Villarreal; unlabeled adaptation by Mikael Häggström',
  title: { en: 'The skeletal system', es: 'El sistema esquelético' },
  objective: {
    en: 'Distinguish the central framework from the bones of the limbs.',
    es: 'Distingue el eje central de los huesos de las extremidades.'
  },
  intro: {
    en: 'The axial skeleton forms the body’s central framework. The appendicular skeleton includes the limbs and the girdles that connect them to that framework.',
    es: 'El esqueleto axial forma el eje central del cuerpo. El esqueleto apendicular incluye las extremidades y las cinturas que las unen a ese eje.'
  }
} satisfies SkeletalLesson;

export const structures: readonly SkeletalStructure[] = [
  {
    id: 'skull', latin: 'Cranium',
    reference: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/7-2-the-skull', marker: { x: 46, y: 7 },
    copy: {
      en: { name: 'Skull', simple: 'The skull encloses the brain and gives the face its bony shape.', advanced: 'The skull is part of the axial skeleton. Cranial bones surround the brain, and facial bones support the face.', clue: 'The marker is on the bony framework of the head.' },
      es: { name: 'Cráneo', simple: 'El cráneo protege el encéfalo y da forma ósea a la cara.', advanced: 'El cráneo pertenece al esqueleto axial. Los huesos craneales rodean el encéfalo y los faciales sostienen la cara.', clue: 'El marcador señala la estructura ósea de la cabeza.' }
    }
  },
  {
    id: 'sternum', latin: 'Sternum',
    reference: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/7-4-the-thoracic-cage', marker: { x: 46, y: 23 },
    copy: {
      en: { name: 'Sternum', simple: 'This flat bone lies at the front and center of the chest.', advanced: 'The sternum belongs to the axial skeleton. It has three parts: the manubrium, body, and xiphoid process. Ribs 1–7 attach directly to the sternum through their own costal cartilages.', clue: 'The marker is on the flat bone at the front midline of the chest.' },
      es: { name: 'Esternón', simple: 'Este hueso plano se encuentra en el centro de la parte anterior del tórax.', advanced: 'El esternón pertenece al esqueleto axial. Consta de manubrio, cuerpo y apófisis xifoides. Las costillas 1–7 se unen al esternón mediante sus propios cartílagos costales.', clue: 'El marcador señala el hueso plano en la línea media anterior del tórax.' }
    }
  },
  {
    id: 'femur', latin: 'Femur',
    reference: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/8-4-bones-of-the-lower-limb', marker: { x: 56, y: 57 },
    copy: {
      en: { name: 'Femur', simple: 'The thigh bone extends from the hip to the knee and helps support body weight.', advanced: 'The femur belongs to the appendicular skeleton. Its head articulates with the acetabulum. At the knee it articulates with the tibia and patella.', clue: 'The marker is on the long bone between the hip and the knee.' },
      es: { name: 'Fémur', simple: 'El hueso del muslo va de la cadera a la rodilla y ayuda a sostener el peso del cuerpo.', advanced: 'El fémur pertenece al esqueleto apendicular. Su cabeza se articula con el acetábulo. En la rodilla se articula con la tibia y la rótula.', clue: 'El marcador señala el hueso largo entre la cadera y la rodilla.' }
    }
  }
];

export const skeletalCatalog = {
  lesson: skeletonLesson,
  structures,
  questionTargets: ['sternum', 'femur', 'skull']
} as const satisfies SkeletalCatalog;

export const questions = skeletalCatalog.questionTargets.flatMap(target =>
  structures.filter(structure => structure.id === target)
);


// A reference marker for the hip case, outside the original osteology lesson catalog.
export const hipBone: SkeletalStructure = {
  id: 'hip-bone', latin: 'Os coxae',
  reference: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/8-3-the-pelvic-girdle-and-pelvis',
  marker: { x: 56, y: 41.5 },
  copy: {
    en: { name: 'Hip bone', simple: 'The acetabulum is the socket of the hip bone that receives the femoral head.',
      advanced: 'The ilium, ischium and pubis meet at the acetabulum.', clue: 'The marker is on the hip bone.' },
    es: { name: 'Hueso coxal', simple: 'El acetábulo es la cavidad del hueso coxal que recibe la cabeza del fémur.',
      advanced: 'El ilion, el isquion y el pubis confluyen en el acetábulo.', clue: 'El marcador se encuentra sobre el hueso coxal.' }
  }
};


// Regional reference marker for Clinical Lab, outside the scored osteology catalog.
export const thoraxRib: SkeletalStructure = {
  id: 'thorax-rib', latin: 'Costa',
  reference: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/7-4-the-thoracic-cage',
  marker: { x: 58, y: 30 },
  copy: {
    en: { name: 'Rib', simple: 'The ribs curve around the sides of the chest.',
      advanced: 'Ribs curve around the chest. Costal cartilages link the anterior portions of the upper ribs to the sternum, directly or indirectly.',
      clue: 'The marker sits on a lateral rib arc.' },
    es: { name: 'Costilla', simple: 'Las costillas rodean los lados del tórax.',
      advanced: 'Las costillas rodean el tórax. Los cartílagos costales unen las porciones anteriores de las costillas superiores al esternón, de manera directa o indirecta.',
      clue: 'El marcador se sitúa en un arco costal lateral.' }
  }
};


// Regional landmarks shared by the shoulder case and its visual review.
export const shoulderBones: readonly SkeletalStructure[] = [
  {
    id: 'clavicle', latin: 'Clavicula',
    reference: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/8-1-the-pectoral-girdle',
    marker: { x: 55, y: 17.5 },
    copy: {
      en: { name: 'Clavicle', simple: 'The clavicle runs between the sternum and the acromion of the scapula.',
        advanced: 'The clavicle supports the shoulder girdle.', clue: 'The marker indicates the collarbone.' },
      es: { name: 'Clavícula', simple: 'La clavícula se extiende entre el esternón y el acromion de la escápula.',
        advanced: 'La clavícula sostiene la cintura escapular.', clue: 'El marcador señala la clavícula.' }
    }
  },
  {
    id: 'proximal-humerus', latin: 'Humerus',
    reference: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/8-2-bones-of-the-upper-limb',
    marker: { x: 68, y: 23 },
    copy: {
      en: { name: 'Proximal humerus', simple: 'The humeral head articulates with the glenoid of the scapula.',
        advanced: 'The surgical neck lies below the tubercles of the proximal humerus.', clue: 'The marker indicates the upper end of the upper arm bone.' },
      es: { name: 'Húmero proximal', simple: 'La cabeza del húmero se articula con la glenoides de la escápula.',
        advanced: 'El cuello quirúrgico se sitúa bajo los tubérculos del húmero proximal.', clue: 'El marcador señala el extremo superior del hueso del brazo.' }
    }
  }
];

// Clinical reference point at the anterior midline of the pelvic ring.
export const pubicSymphysis: SkeletalStructure = {
  id: 'pubic-symphysis', latin: 'Symphysis pubica', reference: hipBone.reference,
  marker: { x: 46.4, y: 48 },
  copy: {
    en: { name: 'Pubic symphysis', simple: 'The pubic symphysis joins the two pubic bones in the anterior midline.',
      advanced: 'This fibrocartilaginous joint links the right and left pubic bones anteriorly.', clue: 'The marker sits between the pubic bones at the front of the pelvis.' },
    es: { name: 'Sínfisis púbica', simple: 'La sínfisis púbica une los dos pubis en la línea media anterior.',
      advanced: 'Esta articulación fibrocartilaginosa une por delante los pubis derecho e izquierdo.', clue: 'El marcador se sitúa entre ambos pubis en la parte anterior de la pelvis.' }
  }
};

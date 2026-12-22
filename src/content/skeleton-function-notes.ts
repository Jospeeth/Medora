import bones from './skeleton-atlas.json';
import { muscleNotes } from './anatomy-function-notes';

const note = (en: string, es: string) => ({ en, es });
const chapters = {
  head: '7-2-the-skull', spine: '7-3-the-vertebral-column', thorax: '7-4-the-thoracic-cage',
  arm: '8-2-bones-of-the-upper-limb', hand: '8-2-bones-of-the-upper-limb',
  pelvis: '8-3-the-pelvic-girdle-and-pelvis', leg: '8-4-bones-of-the-lower-limb', foot: '8-4-bones-of-the-lower-limb',
};
const regionNotes = {
  head: note('Contributes to the framework of the skull, protecting or supporting adjacent structures.', 'Forma parte del armazón del cráneo y protege o sostiene las estructuras vecinas.'),
  spine: note('Supports the trunk and helps enclose and protect the spinal cord.', 'Sostiene el tronco y contribuye a rodear y proteger la médula espinal.'),
  thorax: note('Forms part of the rib cage, which protects thoracic organs and moves during breathing.', 'Forma parte de la caja torácica, que protege los órganos del tórax y se mueve durante la respiración.'),
  arm: note('Provides support and attachment points for muscles that move the upper limb.', 'Aporta soporte y puntos de inserción para los músculos que mueven el miembro superior.'),
  hand: note('Supports the wrist and helps transfer forces between the hand and forearm.', 'Sostiene la muñeca y ayuda a transmitir fuerzas entre la mano y el antebrazo.'),
  pelvis: note('Transfers trunk loads to the lower limb and contributes to the hip socket.', 'Transmite cargas del tronco al miembro inferior y contribuye a formar el acetábulo.'),
  leg: note('Supports and guides movement of the lower limb through its articulations and muscle attachments.', 'Sostiene y guía el movimiento del miembro inferior mediante sus articulaciones e inserciones musculares.'),
  foot: note('Contributes to the structure of the foot and distributes forces during standing and walking.', 'Contribuye a la estructura del pie y distribuye fuerzas al estar de pie y caminar.'),
};
const specific: Record<string, ReturnType<typeof note>> = {
  ...muscleNotes,
  clavicle: note('Braces the shoulder away from the trunk and transfers forces to the axial skeleton.', 'Mantiene el hombro separado del tronco y transmite fuerzas al esqueleto axial.'),
  'parietal bone': note('Forms part of the roof and side of the cranial vault around the brain.', 'Forma parte del techo y de la pared lateral de la bóveda craneal que rodea el encéfalo.'),
  'frontal bone': note('Forms the forehead and contributes to the roofs of the eye sockets.', 'Forma la frente y contribuye al techo de las órbitas.'),
  ethmoid: note('Contributes to the nasal cavity and forms part of the medial walls of the orbits.', 'Contribuye a la cavidad nasal y forma parte de las paredes mediales de las órbitas.'),
  'occipital bone': note('Surrounds the opening where the spinal cord meets the brainstem and articulates with the atlas.', 'Rodea la abertura donde la médula espinal se une al tronco encefálico y se articula con el atlas.'),
  'temporal bone': note('Houses structures of the ear and contributes to the jaw joint.', 'Aloja estructuras del oído y contribuye a la articulación mandibular.'),
  'sphenoid bone': note('Contributes to the cranial base and houses the pituitary in the sella turcica.', 'Contribuye a la base del cráneo y aloja la hipófisis en la silla turca.'),
  vomer: note('Forms the lower posterior part of the bony nasal septum.', 'Forma la parte posteroinferior del tabique nasal óseo.'),
  'inferior nasal concha': note('Projects into the nasal cavity and increases its surface area for conditioning inhaled air.', 'Sobresale en la cavidad nasal y aumenta su superficie para acondicionar el aire inspirado.'),
  'lacrimal bone': note('Contributes to the medial orbital wall and to the channel that drains tears toward the nose.', 'Contribuye a la pared medial de la órbita y al conducto que drena lágrimas hacia la nariz.'),
  'nasal bone': note('Forms the bony bridge of the nose.', 'Forma el puente óseo de la nariz.'),
  'palatine bone': note('Forms the posterior part of the hard palate, separating the oral and nasal cavities.', 'Forma la parte posterior del paladar duro y separa las cavidades oral y nasal.'),
  'zygomatic bone': note('Forms the prominence of the cheek and contributes to the lateral orbit.', 'Forma la prominencia de la mejilla y contribuye a la pared lateral de la órbita.'),
  sternum: note('Anchors the anterior rib cage through attachments to costal cartilages.', 'Ancla la parte anterior de la caja torácica mediante sus uniones a los cartílagos costales.'),
  mandible: note('Supports the lower teeth and moves at the jaw joint during chewing.', 'Sostiene los dientes inferiores y se mueve en la articulación mandibular al masticar.'),
  maxilla: note('Supports the upper teeth and contributes to the hard palate and orbit.', 'Sostiene los dientes superiores y contribuye al paladar duro y a la órbita.'),
  'hyoid bone': note('Supports the tongue and provides attachment for muscles involved in swallowing.', 'Sostiene la lengua y da inserción a músculos que intervienen en la deglución.'),
  atlas: note('Supports the skull and permits nodding at the joints with the occipital bone.', 'Sostiene el cráneo y permite asentir en las articulaciones con el occipital.'),
  axis: note('Its dens provides the pivot for rotation of the atlas and head.', 'Su diente sirve de pivote para la rotación del atlas y la cabeza.'),
  sacrum: note('Transfers body weight from the spine to the pelvis.', 'Transmite el peso del cuerpo desde la columna hasta la pelvis.'),
  coccyx: note('Provides attachment for pelvic floor muscles and ligaments.', 'Da inserción a músculos y ligamentos del suelo pélvico.'),
  femur: note('Bears load between the hip and knee.', 'Soporta carga entre la cadera y la rodilla.'),
  tibia: note('Carries much of the load from the knee to the ankle.', 'Transmite gran parte de la carga desde la rodilla hasta el tobillo.'),
  fibula: note('Provides muscle attachments and helps stabilize the ankle.', 'Da inserción a músculos y ayuda a estabilizar el tobillo.'),
  patella: note('Improves the leverage of the quadriceps when extending the knee.', 'Mejora la palanca del cuádriceps al extender la rodilla.'),
  talus: note('Transfers load from the leg into the foot at the ankle.', 'Transmite carga desde la pierna al pie en el tobillo.'),
  calcaneus: note('Forms the heel and receives the pull of the Achilles tendon.', 'Forma el talón y recibe la tracción del tendón de Aquiles.'),
};

export const skeletalItems = bones.map(item => {
  const region = item.region as keyof typeof chapters;
  const name = item.en.toLowerCase().replace(/^(left|right) /, '');
  const isOssicle = ['incus', 'malleus', 'stapes'].includes(name);
  const description = isOssicle ? note('Transmits vibrations through the middle ear toward the inner ear.', 'Transmite vibraciones a través del oído medio hacia el oído interno.')
    : specific[name] ?? (name.includes('phalanx')
      ? region === 'hand' ? note('Forms a finger segment and supports finger motion and grasp.', 'Forma un segmento del dedo y facilita el movimiento y el agarre.')
        : note('Forms a toe segment and contributes to balance and push-off during walking.', 'Forma un segmento del dedo del pie y contribuye al equilibrio y al impulso al caminar.')
      : name.includes('metacarpal') ? note('Supports the palm and connects the wrist to a digit.', 'Sostiene la palma y conecta la muñeca con un dedo.')
        : regionNotes[region]);
  return { ...item, description, source: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/' +
    (isOssicle ? '14-1-sensory-perception' : chapters[region]) };
});

import { getAnatomyCatalog, type AnatomicalText, type AnatomyItem } from './anatomy-viewer-catalog';
import { skeletalItems } from './skeleton-function-notes';
import type { IconName } from '@/shared/ui';

const text = (en: string, es: string): AnatomicalText => ({ en, es });

type AtlasDestination = {
  path: `/${string}`;
  title: AnatomicalText;
  system: AnatomicalText;
  items: readonly (AnatomyItem & { region?: string })[];
  icon: IconName;
  development?: boolean;
  alternate?: readonly AnatomyItem[];
};

export const atlasDestinations = [
  { path: '/muscular', title: text('3D muscular system', 'Sistema muscular 3D'), icon: 'cube', development: true, ...getAnatomyCatalog({ muscular: 'atlas' }) },
  { path: '/reproductive', title: text('3D reproductive system', 'Sistema reproductor 3D'), icon: 'cube', development: true, ...getAnatomyCatalog({ reproductive: 'female' }), alternate: getAnatomyCatalog({ reproductive: 'male' }).items },
  { path: '/skin', title: text('3D skin', 'Piel en 3D'), icon: 'cube', development: true, ...getAnatomyCatalog({ skin: true }) },
  { path: '/lymphatic', title: text('3D lymphatic system', 'Sistema linfático 3D'), icon: 'cube', development: true, ...getAnatomyCatalog({ lymphatic: true }) },
  { path: '/endocrine', title: text('3D thyroid axis', 'Eje tiroideo 3D'), icon: 'cube', development: true, ...getAnatomyCatalog({ endocrine: true }) },
  { path: '/lungs', title: text('3D lungs and breathing', 'Pulmones 3D y respiración'), icon: 'lungs', ...getAnatomyCatalog({ respiratory: true }) },
  { path: '/nervous', title: text('3D nervous system', 'Sistema nervioso 3D'), icon: 'cube', ...getAnatomyCatalog({ nervous: true }) },
  { path: '/urinary', title: text('3D urinary system', 'Sistema urinario 3D'), icon: 'cube', ...getAnatomyCatalog({ urinary: true }) },
  { path: '/digestive', title: text('3D digestive system', 'Sistema digestivo 3D'), icon: 'cube', ...getAnatomyCatalog({ digestive: true }) },
  { path: '/heart-lab', title: text('3D heart and cardiac cycle', 'Corazón 3D y ciclo cardíaco'), icon: 'heart', ...getAnatomyCatalog({ complete: true }) },
  { path: '/skeleton-atlas', title: text('3D skeleton', 'Esqueleto 3D'), icon: 'figure.stand', system: text('Skeletal system', 'Sistema esquelético'), items: skeletalItems },
] as const satisfies readonly AtlasDestination[];

export type AtlasPath = typeof atlasDestinations[number]['path'];
export const atlasModels: readonly (Omit<AtlasDestination, 'path'> & { path: AtlasPath })[] = atlasDestinations;

export const boneRegions: Readonly<Record<string, AnatomicalText>> = {
  head: text('Skull and neck', 'Cráneo y cuello'), spine: text('Spine', 'Columna'), thorax: text('Thorax', 'Tórax'),
  pelvis: text('Pelvis', 'Pelvis'), arm: text('Arms', 'Brazos'), hand: text('Hands', 'Manos'),
  leg: text('Legs', 'Piernas'), foot: text('Feet', 'Pies'),
};

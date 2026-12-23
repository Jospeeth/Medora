import type { AnatomyItem } from './anatomy-viewer-catalog';
import { skeletalItems } from './skeleton-function-notes';

export const registeredBodySystem = { es: 'Piel y huesos registrados', en: 'Registered skin and bones' };
export const registeredBodySource = 'Human Reference Atlas (HuBMAP) · Visible Human Male (NLM) · v1.5 · CC BY 4.0';

export const registeredBodyItems: readonly AnatomyItem[] = [
  { id: 'body-skin', es: 'Superficie corporal', en: 'Body surface',
    source: 'https://3d.nih.gov/entries/3DPX-021022?version=2' },
  ...skeletalItems.filter(bone => bone.id === 'FMA16202' || bone.id === 'FMA20229'),
];

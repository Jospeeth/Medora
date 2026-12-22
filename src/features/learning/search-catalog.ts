import { atlasModels, boneRegions } from '@/content/atlas-destinations';
import type { AnatomicalText } from '@/content/anatomy-viewer-catalog';
import { lessons, boneLesson, heartLesson } from '@/content/lessons';
import { learningPilots } from '@/content/learning-catalog';
import type { Href } from 'expo-router';
import type { Locale } from '@/core/localization/strings';
import { normalizeSearch } from './search-ranking';

export const searchTypes = {
  model: { en: '3D model', es: 'Modelo 3D' },
  structure: { en: 'Structure', es: 'Estructura' },
  lesson: { en: 'Lesson', es: 'Lección' },
  process: { en: 'Process', es: 'Proceso' },
} satisfies Record<string, AnatomicalText>;

type SearchItem = {
  id: string;
  title: AnatomicalText;
  kind: keyof typeof searchTypes;
  system?: AnatomicalText;
  region?: AnatomicalText;
  organ?: AnatomicalText;
  keywords?: readonly string[];
  href: Href;
};

const organs: Partial<Record<(typeof atlasModels)[number]['path'], AnatomicalText>> = {
  '/heart-lab': { en: 'Heart', es: 'Corazón' },
  '/lungs': { en: 'Lungs', es: 'Pulmones' },
  '/skin': { en: 'Skin', es: 'Piel' },
};

const visible = atlasModels.filter(model => __DEV__ || !model.development);
const models: SearchItem[] = visible.flatMap(model => {
  const organ = organs[model.path];
  const item: SearchItem = { id: model.path, kind: 'model', title: model.title, system: model.system, organ,
    href: model.process ? { pathname: model.path, params: { mode: 'atlas' } } : model.path };
  const structures: SearchItem[] = [model.items, model.alternate ?? []].flatMap((items, index) => items.map(structure => {
    const { region } = structure as { region?: string };
    const mode = model.path === '/reproductive' ? (index === 1 ? 'male' : 'female') : undefined;
    return { id: `${model.path}:${index}:${structure.id}`, kind: 'structure',
      title: { en: structure.en, es: structure.es }, system: model.system,
      region: region ? boneRegions[region] : undefined, organ,
      keywords: [structure.group?.en ?? '', structure.group?.es ?? '', structure.description?.en ?? '', structure.description?.es ?? ''],
      href: { pathname: model.path, params: { target: structure.id, ...(mode ? { model: mode } : {}) } } };
  }));
  const process: SearchItem[] = model.process ? [{
    id: `${model.path}:process`, kind: 'process', title: model.process, system: model.system, organ,
    href: { pathname: model.path, params: { mode: 'simulation' } },
  }] : [];
  return [item, ...structures, ...process];
});
const entries: SearchItem[] = [
  ...models,
  ...lessons.map((lesson): SearchItem => ({
    id: lesson.id, kind: 'lesson', title: lesson.title,
    system: visible.find(model => model.path === (lesson === boneLesson ? '/skeleton-atlas' : lesson === heartLesson ? '/heart-lab' : ''))?.system,
    organ: lesson === heartLesson ? organs['/heart-lab'] : undefined,
    keywords: [lesson.objective.en, lesson.objective.es, ...lesson.structures.flatMap(item => [item.latin, item.copy.en.name, item.copy.es.name])],
    href: { pathname: lesson.viewer === 'clinical' ? '/clinical' : '/session', params: { lesson: lesson.id } },
  })),
  ...learningPilots.map((lesson): SearchItem => ({
    id: lesson.id, kind: 'lesson', title: lesson.title,
    href: { pathname: '/session', params: { lesson: lesson.id, mode: 'engine' } },
  })),
  { id: 'cardiac-cycle', kind: 'process', title: { en: 'Cardiac cycle', es: 'Ciclo cardíaco' }, organ: organs['/heart-lab'],
    system: visible.find(model => model.path === '/heart-lab')?.system,
    keywords: ['circulación sanguínea', 'blood flow', 'sístole', 'diástole'], href: '/cardiac-cycle' },
  { id: 'ecg-interactive', kind: 'process', title: { en: 'Interactive ECG', es: 'ECG interactivo' },
    organ: organs['/heart-lab'], keywords: ['electrocardiograma', 'electrocardiogram', 'EKG'], href: '/ecg' },
  { id: 'molecular-lab', kind: 'process', title: { en: 'Molecular Lab', es: 'Laboratorio molecular' },
    keywords: ['aminoácidos', 'amino acids', 'alanina', 'alanine'], href: '/molecular' },
];

export const searchIndex = (locale: Locale) => entries.map(entry => ({
  ...entry, normalizedTitle: normalizeSearch(entry.title[locale]),
  context: normalizeSearch([
    entry.title.en, entry.title.es, entry.system?.en, entry.system?.es,
    entry.organ?.en, entry.organ?.es, entry.region?.en, entry.region?.es, ...entry.keywords ?? [],
  ].filter(Boolean).join(' ')),
}));

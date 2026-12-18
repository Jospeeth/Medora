import type { Locale } from '../core/localization/strings';

type Localized<T> = Record<Locale, T>;
type StructureCopy = { name: string; simple: string; advanced: string; clue: string };

export type SkeletalLesson = {
  id: string;
  version: number;
  subject: 'anatomy';
  topic: 'osteology';
  difficulty: 'beginner';
  status: 'draft';
  minutes: number;
  reference: string;
  illustration: string;
  license: string;
  attribution: string;
  title: Localized<string>;
  objective: Localized<string>;
  intro: Localized<string>;
};

export type SkeletalStructure = {
  id: string;
  latin: string;
  reference: string;
  marker: { x: number; y: number };
  copy: Localized<StructureCopy>;
};

export type SkeletalCatalog = {
  lesson: SkeletalLesson;
  structures: readonly SkeletalStructure[];
  questionTargets: readonly string[];
};

function requireValid(condition: unknown, path: string): asserts condition {
  if (!condition) throw new Error(`Invalid skeletal content at ${path}`);
}

function object(value: unknown, path: string): Record<string, unknown> {
  requireValid(typeof value === 'object' && value !== null && !Array.isArray(value), path);
  return value as Record<string, unknown>;
}

function text(value: unknown, path: string) {
  requireValid(typeof value === 'string' && value.trim().length > 0, path);
}

function id(value: unknown, path: string): asserts value is string {
  requireValid(typeof value === 'string' && /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(value), path);
}

function positiveInteger(value: unknown, path: string) {
  requireValid(typeof value === 'number' && Number.isSafeInteger(value) && value > 0, path);
}

function https(value: unknown, path: string) {
  requireValid(typeof value === 'string' && /^https:\/\/[a-z0-9.-]+\.[a-z]{2,}(?:[/?#][^\s]*)?$/i.test(value), path);
}

const locales = ['en', 'es'] as const;

export function validateSkeletalCatalog(value: unknown): asserts value is SkeletalCatalog {
  const catalog = object(value, 'catalog');
  const lesson = object(catalog.lesson, 'lesson');
  id(lesson.id, 'lesson.id');
  positiveInteger(lesson.version, 'lesson.version');
  positiveInteger(lesson.minutes, 'lesson.minutes');
  requireValid(lesson.subject === 'anatomy', 'lesson.subject');
  requireValid(lesson.topic === 'osteology', 'lesson.topic');
  requireValid(lesson.difficulty === 'beginner', 'lesson.difficulty');
  requireValid(lesson.status === 'draft', 'lesson.status');
  https(lesson.reference, 'lesson.reference');
  https(lesson.illustration, 'lesson.illustration');
  text(lesson.license, 'lesson.license');
  text(lesson.attribution, 'lesson.attribution');

  for (const field of ['title', 'objective', 'intro'] as const) {
    const copy = object(lesson[field], `lesson.${field}`);
    for (const locale of locales) text(copy[locale], `lesson.${field}.${locale}`);
  }

  requireValid(Array.isArray(catalog.structures) && catalog.structures.length >= 2, 'structures');
  const structureIds = new Set<string>();
  for (const [index, value] of catalog.structures.entries()) {
    const path = `structures[${index}]`;
    const structure = object(value, path);
    id(structure.id, `${path}.id`);
    requireValid(!structureIds.has(structure.id), `${path}.id (duplicate)`);
    structureIds.add(structure.id);
    text(structure.latin, `${path}.latin`);
    https(structure.reference, `${path}.reference`);
    const marker = object(structure.marker, `${path}.marker`);
    for (const axis of ['x', 'y'] as const) {
      const coordinate = marker[axis];
      requireValid(typeof coordinate === 'number' && coordinate > 0 && coordinate < 100, `${path}.marker.${axis}`);
    }
    const copy = object(structure.copy, `${path}.copy`);
    for (const locale of locales) {
      const localized = object(copy[locale], `${path}.copy.${locale}`);
      for (const field of ['name', 'simple', 'advanced', 'clue'] as const) {
        text(localized[field], `${path}.copy.${locale}.${field}`);
      }
    }
  }

  requireValid(Array.isArray(catalog.questionTargets) && catalog.questionTargets.length > 0, 'questionTargets');
  const targets = new Set<string>();
  for (const [index, target] of catalog.questionTargets.entries()) {
    id(target, `questionTargets[${index}]`);
    requireValid(structureIds.has(target) && !targets.has(target), `questionTargets[${index}] (unknown or duplicate)`);
    targets.add(target);
  }
}

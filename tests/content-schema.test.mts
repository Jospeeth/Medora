import assert from 'node:assert/strict';
import test from 'node:test';
import { skeletalCatalog } from '../src/content/skeleton.ts';
import { validateSkeletalCatalog } from '../src/content/skeleton-schema.ts';

test('validates the bundled skeletal catalog', () => {
  assert.doesNotThrow(() => validateSkeletalCatalog(skeletalCatalog));
});

test('rejects missing Spanish copy, invalid coordinates and zero versions', () => {
  const catalog = structuredClone(skeletalCatalog);
  assert.throws(() => validateSkeletalCatalog({
    ...catalog, lesson: { ...catalog.lesson, intro: { en: 'English only' } }
  }), /lesson.intro.es/);
  catalog.structures[0].marker.x = 120;
  assert.throws(() => validateSkeletalCatalog(catalog), /marker.x/);
  assert.throws(() => validateSkeletalCatalog({
    ...skeletalCatalog, lesson: { ...skeletalCatalog.lesson, version: 0 }
  }), /lesson.version/);
});

test('rejects duplicate structure IDs, unknown targets and missing asset attribution', () => {
  assert.throws(() => validateSkeletalCatalog({
    ...skeletalCatalog, structures: [...skeletalCatalog.structures, skeletalCatalog.structures[0]]
  }), /duplicate/);
  assert.throws(() => validateSkeletalCatalog({
    ...skeletalCatalog, questionTargets: ['unknown-bone']
  }), /unknown/);
  assert.throws(() => validateSkeletalCatalog({
    ...skeletalCatalog, lesson: { ...skeletalCatalog.lesson, attribution: '' }
  }), /attribution/);
});

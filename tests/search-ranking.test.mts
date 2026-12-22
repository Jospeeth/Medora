import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeSearch, searchScore } from '../src/features/learning/search-ranking.ts';

test('search ranks exact matches, prefixes, accent folds, synonyms and typos', () => {
  assert.equal(normalizeSearch('  CORAZÓN, 3D '), 'corazon 3d');
  const exact = searchScore('corazon', 'corazon', 'corazon');
  const prefix = searchScore('corazon', 'corazon 3d', 'corazon 3d');
  assert.ok(exact > prefix);
  assert.ok(searchScore('corazon', 'valvula mitral', 'sistema cardiovascular') > 0);
  assert.ok(searchScore('corzaon', 'corazon', 'corazon') > 0);
  assert.ok(searchScore('ventriculo izquiedo', 'ventriculo izquierdo', 'corazon') > 0);
  assert.equal(searchScore('corazon mandibula', 'corazon 3d', 'cardiovascular'), 0);
});

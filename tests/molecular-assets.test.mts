import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

function readJson(path: string) {
  return JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
}

test('every curated PubChem record has a local PNG and chemical identifiers', () => {
  const records = readJson('../src/content/amino-acid-data.json');
  assert.equal(Object.keys(records).length, 20);
  assert.equal(new Set(Object.values(records).map(record => record.smiles)).size, 20);
  assert.equal(records[33032].formula, 'C5H9NO4');
  assert.equal(records[5961].formula, 'C5H10N2O3');
  for (const [cid, record] of Object.entries(records)) {
    assert.ok(record.iupac && record.smiles && record.formula);
    const png = readFileSync(new URL(`../assets/amino-acids/${cid}.png`, import.meta.url));
    assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  }
});

test('the L-alanine conformer has the expected atoms, bonds and nonplanar coordinates', () => {
  const model = readJson('../src/content/alanine-conformer.json');
  assert.equal(model.cid, 5950);
  const elements = {};
  for (const atom of model.atoms) {
    assert.equal(atom.xyz.length, 3);
    assert.ok(atom.xyz.every(Number.isFinite));
    elements[atom.element] = (elements[atom.element] ?? 0) + 1;
  }
  assert.deepEqual(elements, { O: 2, N: 1, C: 3, H: 7 });
  assert.equal(model.bonds.length, 12);
  assert.equal(model.bonds.filter(bond => bond.order === 2).length, 1);
  assert.ok(model.bonds.every(bond => bond.a !== bond.b && bond.a >= 0 && bond.b >= 0
    && bond.a < model.atoms.length && bond.b < model.atoms.length));
  assert.ok(new Set(model.atoms.map(atom => atom.xyz[2])).size > 2);
});

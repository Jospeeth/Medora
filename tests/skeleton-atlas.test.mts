import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { kneeBones, kneeMotion, rightFemur, rightFibula, rightPatella, rightTibia } from '../src/features/anatomy/atlas-motion.ts';

const asset = (path: string) => readFileSync(new URL(path, import.meta.url));
const catalog = JSON.parse(asset('../src/content/skeleton-atlas.json').toString()) as { id: string; region: string; es: string; en: string }[];

test('the atlas has one attributed mesh per bone and covers the 206 adult bones', () => {
  const nodes = ['../assets/skeleton-atlas.glb', '../assets/skeleton-supplement.glb'].flatMap(path => {
    const file = asset(path);
    assert.equal(file.readUInt32LE(0), 0x46546c67);
    const document = JSON.parse(file.subarray(20, 20 + file.readUInt32LE(12)).toString());
    assert.ok(document.asset.copyright);
    return document.nodes.map((node: { name: string }) => node.name);
  });
  assert.equal(catalog.length, 206);
  assert.equal(new Set(nodes).size, 206);
  assert.deepEqual(nodes.sort(), catalog.map(bone => bone.id).sort());
  assert.ok(catalog.every(bone => bone.es && bone.en));
  assert.equal(catalog.filter(bone => bone.region === 'hand').length, 54);
  assert.equal(catalog.filter(bone => bone.region === 'foot').length, 52);
  assert.ok(kneeBones.every(id => nodes.includes(id)));
});

test('knee flexion leaves the femur fixed, rotates the shank and gives the patella its own motion', () => {
  for (const bone of kneeBones) assert.equal(kneeMotion(bone, 0).angle, 0);
  assert.equal(kneeMotion(rightFemur, 90).angle, 0);
  assert.equal(kneeMotion(rightTibia, 90).angle, Math.PI / 2);
  assert.deepEqual(kneeMotion(rightTibia, 90), kneeMotion(rightFibula, 90));
  assert.ok(kneeMotion(rightPatella, 90).offset[1] < 0);
  assert.ok(kneeMotion(rightPatella, 90).angle < Math.PI / 2);
  assert.deepEqual(kneeMotion(rightTibia, 120), kneeMotion(rightTibia, 110));
});

import assert from 'node:assert/strict';
import test from 'node:test';
import type { ExpoWebGLRenderingContext } from 'expo-gl';
import { uploadMeshBuffers } from '../src/features/study/model/mesh-buffers.ts';

test('shared GPU buffers retain per-mesh ranges and indices above the 16-bit limit', () => {
  const uploads = new Map<number, Float32Array | Uint32Array>();
  const gl = {
    ARRAY_BUFFER: 1, ELEMENT_ARRAY_BUFFER: 2, STATIC_DRAW: 3,
    createBuffer: () => ({}),
    bindBuffer: () => undefined,
    bufferData: (target: number, data: Float32Array | Uint32Array) => uploads.set(target, data)
  } as unknown as ExpoWebGLRenderingContext;
  const color: [number, number, number, number] = [1, 1, 1, 1];
  const { ranges, indexData } = uploadMeshBuffers(gl, [
    { id: 'large', color, position: new Float32Array(65_536 * 3),
      normals: new Float32Array(65_536 * 3), indices: new Uint32Array([0, 1, 65_535]) },
    { id: 'small', color, position: new Float32Array([1, 2, 3, 4, 5, 6, 7, 8, 9]),
      normals: new Float32Array([0, 0, 1, 0, 1, 0, 1, 0, 0]), indices: new Uint16Array([2, 1, 0]) }
  ]);
  assert.deepEqual(ranges, [{ firstIndex: 0, indexCount: 3 }, { firstIndex: 3, indexCount: 3 }]);
  assert.deepEqual([...indexData], [0, 1, 65_535, 65_538, 65_537, 65_536]);
  assert.equal(uploads.get(gl.ELEMENT_ARRAY_BUFFER), indexData);
  assert.deepEqual(uploads.get(gl.ARRAY_BUFFER)?.slice(-18),
    new Float32Array([1, 2, 3, 0, 0, 1, 4, 5, 6, 0, 1, 0, 7, 8, 9, 1, 0, 0]));
});

import type { ExpoWebGLRenderingContext } from 'expo-gl';
import type { decodeModel } from './glb';

type Mesh = ReturnType<typeof decodeModel>[number];

export function uploadMeshBuffers(gl: ExpoWebGLRenderingContext, model: readonly Mesh[]) {
  function upload(data: Float32Array | Uint32Array, target: number) {
    const buffer = gl.createBuffer();
    if (!buffer) throw new Error('Unable to allocate model geometry');
    gl.bindBuffer(target, buffer);
    gl.bufferData(target, data, gl.STATIC_DRAW);
    return buffer;
  }
  const vertexData = new Float32Array(model.reduce((total, mesh) => total + mesh.position.length * 2, 0));
  const indexData = new Uint32Array(model.reduce((total, mesh) => total + mesh.indices.length, 0));
  let vertexStart = 0;
  let indexStart = 0;
  const ranges = model.map(mesh => {
    let offset = vertexStart * 6;
    for (let i = 0; i < mesh.position.length; i += 3) {
      vertexData[offset++] = mesh.position[i];
      vertexData[offset++] = mesh.position[i + 1];
      vertexData[offset++] = mesh.position[i + 2];
      vertexData[offset++] = mesh.normals[i];
      vertexData[offset++] = mesh.normals[i + 1];
      vertexData[offset++] = mesh.normals[i + 2];
    }
    const firstIndex = indexStart;
    for (const index of mesh.indices) indexData[indexStart++] = vertexStart + index;
    vertexStart += mesh.position.length / 3;
    return { firstIndex, indexCount: mesh.indices.length };
  });
  const vertices = upload(vertexData, gl.ARRAY_BUFFER);
  const triangles = upload(indexData, gl.ELEMENT_ARRAY_BUFFER);
  return { vertices, triangles, ranges, indexData };
}

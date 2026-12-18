import { Asset } from 'expo-asset';
import { File } from 'expo-file-system';
import type { ExpoWebGLRenderingContext } from 'expo-gl';

type GL = ExpoWebGLRenderingContext;
type RGB = [number, number, number];
type Pose = { yaw: number; pitch: number; zoom: number };
type Accessor = { bufferView: number; byteOffset?: number; count: number; componentType: number };
type Model = {
  accessors: Accessor[];
  bufferViews: { byteOffset?: number; byteStride?: number }[];
  nodes: { name: string; mesh: number }[];
  meshes: { primitives: { attributes: { POSITION: number; NORMAL: number }; indices: number; material: number }[] }[];
  materials: { pbrMetallicRoughness: { baseColorFactor: [number, number, number, number] } }[];
};

async function bundledModel() {
  const asset = Asset.fromModule(require('../../../../assets/heart.glb'));
  await asset.downloadAsync();
  if (!asset.localUri) throw new Error('Missing bundled heart model');
  return new File(asset.localUri).arrayBuffer();
}

function decode(bytes: ArrayBuffer) {
  const header = new DataView(bytes);
  if (header.getUint32(0, true) !== 0x46546c67 || header.getUint32(4, true) !== 2) {
    throw new Error('Invalid heart model');
  }
  const length = header.getUint32(12, true);
  const encoded = Array.from(new Uint8Array(bytes, 20, length), byte => '%' + byte.toString(16).padStart(2, '0')).join('');
  const document = JSON.parse(decodeURIComponent(encoded)) as Model;
  const binary = 28 + length;
  function offset(accessor: Accessor) {
    return binary + (document.bufferViews[accessor.bufferView].byteOffset ?? 0) + (accessor.byteOffset ?? 0);
  }
  function vectors(accessor: Accessor) {
    const result = new Float32Array(accessor.count * 3);
    const stride = document.bufferViews[accessor.bufferView].byteStride ?? 12;
    const base = offset(accessor);
    for (let index = 0; index < accessor.count; index++) {
      for (let axis = 0; axis < 3; axis++) {
        result[index * 3 + axis] = header.getFloat32(base + index * stride + axis * 4, true);
      }
    }
    return result;
  }

  return document.nodes.map(node => {
    const primitive = document.meshes[node.mesh].primitives[0];
    const position = document.accessors[primitive.attributes.POSITION];
    const normal = document.accessors[primitive.attributes.NORMAL];
    const index = document.accessors[primitive.indices];
    return {
      id: node.name,
      color: document.materials[primitive.material].pbrMetallicRoughness.baseColorFactor,
      position: vectors(position),
      normals: vectors(normal),
      indices: index.componentType === 5125 ? new Uint32Array(bytes, offset(index), index.count)
        : new Uint16Array(bytes, offset(index), index.count)
    };
  });
}

const vertex = `
attribute vec3 aPosition;
attribute vec3 aNormal;
uniform vec3 uCenter;
uniform vec3 uPose;
uniform vec2 uFit;
varying vec3 vNormal;
vec3 rotate(vec3 v) {
  float y = uPose.x, p = uPose.y;
  vec3 r = vec3(cos(y)*v.x + sin(y)*v.z, v.y, -sin(y)*v.x + cos(y)*v.z);
  return vec3(r.x, cos(p)*r.y - sin(p)*r.z, sin(p)*r.y + cos(p)*r.z);
}
void main() {
  vec3 p = rotate((aPosition - uCenter) * uFit.x);
  vNormal = rotate(aNormal);
  gl_Position = vec4(p.x * uFit.y * uPose.z, p.y * uPose.z, -p.z * 0.45, 1.0);
}
`;

const fragment = `
precision mediump float;
uniform vec3 uColor;
varying vec3 vNormal;
void main() {
  vec3 n = normalize(vNormal);
  float light = 0.38 + 0.72 * max(dot(n, normalize(vec3(-0.38, 0.65, 1.0))), 0.0);
  gl_FragColor = vec4(pow(clamp(uColor * light, 0.0, 1.0), vec3(0.45455)), 1.0);
}
`;

export async function createHeartScene(gl: GL) {
  const meshes = decode(await bundledModel());
  const low = [Infinity, Infinity, Infinity];
  const high = [-Infinity, -Infinity, -Infinity];
  for (const { position } of meshes) {
    for (let i = 0; i < position.length; i++) {
      const axis = i % 3;
      low[axis] = Math.min(low[axis], position[i]);
      high[axis] = Math.max(high[axis], position[i]);
    }
  }
  const center = high.map((value, i) => (value + low[i]) / 2);
  const scale = 1.65 / Math.max(...high.map((value, i) => value - low[i]));
  const program = gl.createProgram();
  if (!program) throw new Error('Unable to initialize heart renderer');
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) throw new Error('Unable to allocate heart shader');
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    const compiled = gl.getShaderParameter(shader, gl.COMPILE_STATUS);
    if (compiled) gl.attachShader(program, shader);
    gl.deleteShader(shader);
    if (!compiled) throw new Error('Unable to compile heart shader');
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('Unable to link heart shaders');
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);

  function upload(data: Float32Array | Uint32Array | Uint16Array, target: number) {
    const buffer = gl.createBuffer();
    gl.bindBuffer(target, buffer);
    gl.bufferData(target, data, gl.STATIC_DRAW);
    return buffer;
  }
  const geometry = meshes.map(mesh => ({
    id: mesh.id, color: mesh.color,
    position: upload(mesh.position, gl.ARRAY_BUFFER),
    normal: upload(mesh.normals, gl.ARRAY_BUFFER),
    index: upload(mesh.indices, gl.ELEMENT_ARRAY_BUFFER),
    count: mesh.indices.length,
    type: mesh.indices instanceof Uint32Array ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT
  }));
  const position = gl.getAttribLocation(program, 'aPosition');
  const normal = gl.getAttribLocation(program, 'aNormal');
  const uPose = gl.getUniformLocation(program, 'uPose');
  const uFit = gl.getUniformLocation(program, 'uFit');
  const uCenter = gl.getUniformLocation(program, 'uCenter');
  const uColor = gl.getUniformLocation(program, 'uColor');
  gl.uniform3f(uCenter, center[0], center[1], center[2]);

  function draw(pose: Pose, background: RGB, selected?: string, isolated = false) {
    const width = gl.drawingBufferWidth;
    const height = gl.drawingBufferHeight;
    gl.viewport(0, 0, width, height);
    gl.clearColor(...background, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform2f(uFit, scale, height / width);
    gl.uniform3f(uPose, pose.yaw, pose.pitch, pose.zoom);
    for (const mesh of geometry) {
      const match = mesh.id === selected || (selected === 'aorta' && ['ascending-aorta', 'aortic-arch'].includes(mesh.id));
      if (isolated && selected && !match) continue;
      // The cavity models overlap the ventricular wall in an intact exterior view.
      if (mesh.id.endsWith('-ventricle') && !match) continue;
      const tint: RGB = match ? [0.94, 0.57, 0.12] : [mesh.color[0], mesh.color[1], mesh.color[2]];
      const intensity = selected && !match ? 0.42 : 1;
      gl.uniform3f(uColor, tint[0] * intensity, tint[1] * intensity, tint[2] * intensity);
      gl.bindBuffer(gl.ARRAY_BUFFER, mesh.position);
      gl.enableVertexAttribArray(position);
      gl.vertexAttribPointer(position, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, mesh.normal);
      gl.enableVertexAttribArray(normal);
      gl.vertexAttribPointer(normal, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, mesh.index);
      gl.drawElements(gl.TRIANGLES, mesh.count, mesh.type, 0);
    }
    gl.endFrameEXP();
  }

  return {
    draw,
    dispose() {
      for (const mesh of geometry) {
        gl.deleteBuffer(mesh.position);
        gl.deleteBuffer(mesh.normal);
        gl.deleteBuffer(mesh.index);
      }
      gl.deleteProgram(program);
    }
  };
}

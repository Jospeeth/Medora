import { Asset } from 'expo-asset';
import { File } from 'expo-file-system';
import type { ExpoWebGLRenderingContext } from 'expo-gl';
import { uploadMeshBuffers } from '@/features/study/model/mesh-buffers';
import { decodeModel } from '@/features/study/model/glb';
import { kneeMotion, rightFemur, rightTibia, type Vec3 } from './atlas-motion';

import { fitModel, projectModelPoint, type CameraPose } from '@/features/study/model/camera';

import { createModelPicker, pickingColor, type ModelTap } from '@/features/study/model/picking';

type Bounds = { low: Vec3; high: Vec3 };
export type AtlasView = {
  pose: CameraPose; dark: boolean; visible: ReadonlySet<string>; selected?: string; flexion?: number;
};

const vertex = `
attribute vec3 aPosition;
attribute vec3 aNormal;
uniform vec3 uCenter, uPivot, uOffset, uPose;
uniform vec2 uScale, uPan;
uniform float uAngle, uDepth;
varying vec3 vNormal;
vec3 rotateX(vec3 p, float a) {
  return vec3(p.x, cos(a)*p.y-sin(a)*p.z, sin(a)*p.y+cos(a)*p.z);
}
vec3 camera(vec3 p) {
  float a = uPose.x;
  return rotateX(vec3(cos(a)*p.x+sin(a)*p.z, p.y, -sin(a)*p.x+cos(a)*p.z), uPose.y);
}
void main() {
  vec3 p = camera(rotateX(aPosition-uPivot,uAngle)+uPivot+uOffset-uCenter);
  vNormal = camera(rotateX(aNormal,uAngle));
  gl_Position = vec4(p.xy * uScale * uPose.z + uPan, -p.z * uDepth, 1.0);
}
`;
const fragment = `
precision mediump float;
uniform vec3 uColor;
uniform float uPicking;
varying vec3 vNormal;
void main() {
  if (uPicking > 0.5) { gl_FragColor = vec4(uColor, 1.0); return; }
  float shade = 0.42 + 0.65 * max(0.0, dot(normalize(vNormal), normalize(vec3(-0.35,0.65,1.0))));
  gl_FragColor = vec4(pow(min(vec3(1.0), uColor*shade), vec3(0.45455)), 1.0);
}
`;

function boundsOf(vertices: Float32Array): Bounds {
  const low: Vec3 = [Infinity, Infinity, Infinity];
  const high: Vec3 = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < vertices.length; i++) {
    const axis = i % 3;
    low[axis] = Math.min(low[axis], vertices[i]);
    high[axis] = Math.max(high[axis], vertices[i]);
  }
  return { low, high };
}

export async function createAtlasScene(gl: ExpoWebGLRenderingContext) {
  const assets = [require('../../../assets/skeleton-atlas.glb'), require('../../../assets/skeleton-supplement.glb')];
  const model = (await Promise.all(assets.map(async moduleId => {
    const source = Asset.fromModule(moduleId);
    await source.downloadAsync();
    if (!source.localUri) throw new Error('Missing bundled skeletal atlas');
    return decodeModel(await new File(source.localUri).arrayBuffer());
  }))).flat();
  const program = gl.createProgram();
  if (!program) throw new Error('Unable to allocate atlas renderer');
  for (const [type, code] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) throw new Error('Unable to allocate atlas shader');
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? 'Invalid atlas shader');
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('Unable to link atlas shaders');

  const { vertices, triangles, ranges, indexData } = uploadMeshBuffers(gl, model);
  const meshes = model.map((mesh, index) => {
    const bounds = boundsOf(mesh.position);
    // Opposite corners carry all the extrema needed for camera fitting.
    return { id: mesh.id, bounds, position: new Float32Array([...bounds.low, ...bounds.high]), ...ranges[index] };
  });
  const batch = gl.createBuffer();
  if (!batch) throw new Error('Unable to allocate atlas index batch');
  const femur = meshes.find(bone => bone.id === rightFemur)?.bounds;
  const tibia = meshes.find(bone => bone.id === rightTibia)?.bounds;
  if (!femur || !tibia) throw new Error('Missing knee geometry');
  const pivot: Vec3 = [(tibia.low[0] + tibia.high[0]) / 2, femur.low[1] + 0.022,
    (tibia.low[2] + tibia.high[2]) / 2];

  const aPosition = gl.getAttribLocation(program, 'aPosition');
  const aNormal = gl.getAttribLocation(program, 'aNormal');
  const uCenter = gl.getUniformLocation(program, 'uCenter');
  const uPivot = gl.getUniformLocation(program, 'uPivot');
  const uOffset = gl.getUniformLocation(program, 'uOffset');
  const uAngle = gl.getUniformLocation(program, 'uAngle');
  const uPan = gl.getUniformLocation(program, 'uPan');
  const uPose = gl.getUniformLocation(program, 'uPose');
  const uScale = gl.getUniformLocation(program, 'uScale');
  const uDepth = gl.getUniformLocation(program, 'uDepth');
  const uPicking = gl.getUniformLocation(program, 'uPicking');
  const uColor = gl.getUniformLocation(program, 'uColor');
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  gl.enableVertexAttribArray(aPosition);
  gl.enableVertexAttribArray(aNormal);
  gl.bindBuffer(gl.ARRAY_BUFFER, vertices);
  gl.vertexAttribPointer(aPosition, 3, gl.FLOAT, false, 24, 0);
  gl.vertexAttribPointer(aNormal, 3, gl.FLOAT, false, 24, 12);
  gl.uniform3f(uPivot, ...pivot);
  gl.uniform1f(uDepth, fitModel(meshes).scale * .45);

  let visible: AtlasView['visible'] | undefined;
  let active = meshes;
  let overview = fitModel(meshes);
  function prepare(view: AtlasView) {
    if (visible !== view.visible) {
      visible = view.visible;
      active = meshes.filter(mesh => view.visible.has(mesh.id));
      if (!active.length) active = meshes;
      overview = fitModel(active, view.flexion === undefined ? 1.8 : 1.65);
    }
    return Math.min(gl.drawingBufferHeight / gl.drawingBufferWidth, 1);
  }

  const frames = new Map<string, ReturnType<typeof fitModel>>();
  function framing(view: AtlasView, id?: string) {
    prepare(view);
    if (!id) return overview;
    const cached = frames.get(id);
    const mesh = active.find(mesh => mesh.id === id);
    if (!mesh) return undefined;
    const fit = cached ?? fitModel([mesh]);
    frames.set(id, fit);
    const { angle, offset } = kneeMotion(id, view.flexion ?? 0);
    const [x, y, z] = fit.center;
    const vy = y - pivot[1], vz = z - pivot[2];
    return { ...fit, center: [x + offset[0],
      Math.cos(angle) * vy - Math.sin(angle) * vz + pivot[1] + offset[1],
      Math.sin(angle) * vy + Math.cos(angle) * vz + pivot[2] + offset[2]] };
  }

  // The static atlas uses one draw for regular bones and one for the highlight.
  // Picking and knee articulation use the original per-mesh ranges in the same vertex buffer.
  let batchMeshes: typeof active | undefined;
  let batchSelection: string | undefined;
  let regularCount = 0;
  let selectedCount = 0;
  function prepareBatch(selection?: string) {
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, batch);
    if (batchMeshes === active && batchSelection === selection) return;
    const indices = new Uint32Array(active.reduce((total, mesh) => total + mesh.indexCount, 0));
    let first = 0;
    let last = indices.length;
    for (const mesh of active) {
      const range = indexData.subarray(mesh.firstIndex, mesh.firstIndex + mesh.indexCount);
      if (mesh.id === selection) {
        last -= range.length;
        indices.set(range, last);
      } else {
        indices.set(range, first);
        first += range.length;
      }
    }
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
    batchMeshes = active;
    batchSelection = selection;
    regularCount = first;
    selectedCount = indices.length - last;
  }

  const picker = createModelPicker(gl);

  function draw(view: AtlasView, tap?: ModelTap) {
    const aspect = prepare(view);
    const { yaw, pitch, zoom } = view.pose;
    const { center, scale: fit } = view.pose.frame ?? overview;
    if (tap && !picker) return;
    if (tap) picker?.begin(tap);
    else gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    gl.uniform1f(uPicking, tap ? 1 : 0);
    gl.clearColor(...(tap ? [0, 0, 0, 1] : view.dark ? [0.10, 0.12, 0.17, 1] : [0.91, 0.92, 0.95, 1]) as [number, number, number, number]);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform3f(uCenter, center[0], center[1], center[2]);
    gl.uniform2f(uPan, ...(view.pose.offset ?? [0, 0]));
    gl.uniform3f(uPose, yaw, pitch, zoom);
    gl.uniform2f(uScale, fit * aspect, fit * Math.min(1, gl.drawingBufferWidth / gl.drawingBufferHeight));
    const indexBytes = Uint32Array.BYTES_PER_ELEMENT;
    if (!tap && view.flexion === undefined) {
      prepareBatch(view.selected);
      gl.uniform1f(uAngle, 0);
      gl.uniform3f(uOffset, 0, 0, 0);
      if (regularCount) {
        gl.uniform3f(uColor, 0.70, 0.61, 0.45);
        gl.drawElements(gl.TRIANGLES, regularCount, gl.UNSIGNED_INT, 0);
      }
      if (selectedCount) {
        gl.uniform3f(uColor, 0.84, 0.45, 0.20);
        gl.drawElements(gl.TRIANGLES, selectedCount, gl.UNSIGNED_INT, regularCount * indexBytes);
      }
    } else {
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, triangles);
      for (const [index, mesh] of active.entries()) {
        const motion = kneeMotion(mesh.id, view.flexion ?? 0);
        gl.uniform1f(uAngle, motion.angle);
        gl.uniform3f(uOffset, ...motion.offset);
        if (tap) gl.uniform3f(uColor, ...pickingColor(index));
        else if (view.selected === mesh.id) gl.uniform3f(uColor, 0.84, 0.45, 0.20);
        else gl.uniform3f(uColor, 0.70, 0.61, 0.45);
        gl.drawElements(gl.TRIANGLES, mesh.indexCount, gl.UNSIGNED_INT, mesh.firstIndex * indexBytes);
      }
    }
    if (tap && picker) return active[picker.finish()]?.id;
    gl.endFrameEXP();
  }

  function pick(x: number, y: number, view: AtlasView) {
    return draw(view, [x, y]);
  }

  return { draw, pick, framing, project(view: AtlasView, id: string) {
    const frame = framing(view, id);
    return frame ? projectModelPoint(frame.center, view.pose, view.pose.frame ?? overview,
      gl.drawingBufferWidth, gl.drawingBufferHeight) : undefined;
  }, dispose() {
    picker?.dispose();
    gl.deleteBuffer(vertices);
    gl.deleteBuffer(triangles);
    gl.deleteBuffer(batch);
    gl.deleteProgram(program);
  } };
}

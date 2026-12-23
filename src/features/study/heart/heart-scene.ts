import { uploadMeshBuffers } from '@/features/study/model/mesh-buffers';
import { elbowMeshMotion, type ElbowFrame } from '@/features/muscles/elbow-motion';
import { lymphRoute } from '@/features/lymphatic/lymph-flow';
import { Asset } from 'expo-asset';
import { File } from 'expo-file-system';
import type { ExpoWebGLRenderingContext } from 'expo-gl';
import { flowPoints, valveAnchors, valveIds, type HeartFrame, type Valve } from '@/features/cardiac/heart-flow';
import type { TransitFrame } from '@/features/digestive/transit';
import type { UrineFrame } from '@/features/urinary/urine-flow';
import { decodeModel } from '../model/glb';

type GL = ExpoWebGLRenderingContext;
type RGB = [number, number, number];
import { fitModel, projectModelPoint, type CameraPose } from '../model/camera';
import { createModelPicker, pickingColor, type ModelTap } from '../model/picking';
async function bundledModel(complete: boolean, respiratory: boolean, digestive: boolean, urinary: boolean, nervous: boolean, endocrine: boolean, lymphatic: boolean, skin: boolean, reproductive?: 'female' | 'male', muscular?: 'atlas' | 'elbow', registeredBody = false) {
  if (registeredBody && (!__DEV__ || process.env.EXPO_PUBLIC_MEDORA_REPORT_QA !== '1')) {
    throw new Error('This anatomy model is restricted to Report QA');
  }
  if (!__DEV__ && (muscular || reproductive || skin || lymphatic || endocrine)) {
    throw new Error('This anatomy model is restricted to development builds');
  }
  const asset = Asset.fromModule(__DEV__ && process.env.EXPO_PUBLIC_MEDORA_REPORT_QA === '1' && registeredBody
    ? require('../../../../assets/registered-body-layers.glb')
    : __DEV__ && muscular === 'atlas' ? require('../../../../assets/muscular-atlas.glb')
    : __DEV__ && muscular === 'elbow' ? require('../../../../assets/muscular-elbow.glb')
    : __DEV__ && reproductive === 'female' ? require('../../../../assets/reproductive-female.glb')
    : __DEV__ && reproductive === 'male' ? require('../../../../assets/reproductive-male.glb')
    : __DEV__ && skin ? require('../../../../assets/skin.glb')
    : __DEV__ && lymphatic ? require('../../../../assets/lymphatic.glb')
    : __DEV__ && endocrine ? require('../../../../assets/endocrine.glb')
    : nervous ? require('../../../../assets/nervous.glb')
    : urinary ? require('../../../../assets/urinary.glb')
    : digestive ? require('../../../../assets/digestive.glb')
    : respiratory ? require('../../../../assets/respiratory.glb')
    : complete ? require('../../../../assets/heart-complete.glb') : require('../../../../assets/heart.glb'));
  await asset.downloadAsync();
  if (!asset.localUri) throw new Error('Missing bundled anatomy model');
  return new File(asset.localUri).arrayBuffer();
}

const vertex = `
attribute vec3 aPosition;
attribute vec3 aNormal;
uniform vec3 uCenter;
uniform vec2 uPan;
uniform vec3 uElbow;
uniform vec3 uPose;
uniform vec3 uFit;
uniform float uDepth;
uniform vec3 uAnchor, uDirection;
uniform vec2 uFlex;
uniform float uDotSize;
uniform vec2 uBreath;
uniform vec3 uWaveCenter;
uniform vec2 uWave;
varying float vWave;
varying vec3 vNormal;
vec3 rotate(vec3 v) {
  float y = uPose.x, p = uPose.y;
  vec3 r = vec3(cos(y)*v.x + sin(y)*v.z, v.y, -sin(y)*v.x + cos(y)*v.z);
  return vec3(r.x, cos(p)*r.y - sin(p)*r.z, sin(p)*r.y + cos(p)*r.z);
}
vec3 flexArm(vec3 v, float angle) {
  return vec3(v.x, cos(angle)*v.y - sin(angle)*v.z, sin(angle)*v.y + cos(angle)*v.z);
}
void main() {
  vec3 d = aPosition - uAnchor;
  vec3 radial = d - dot(d, uDirection) * uDirection;
  float freeEdge = max(0.0, 1.0 - length(radial) / max(uFlex.y, 0.0001));
  vec3 displaced = aPosition + uFlex.x * freeEdge * (uDirection * uFlex.y * 0.76 + radial * 1.25);
  if (uBreath.x == 1.0) {
    float side = sign(aPosition.x);
    float basalWeight = clamp((1.43 - aPosition.y) / 0.27, 0.0, 1.0);
    displaced.x += (aPosition.x - side * 0.030) * uBreath.y * 0.065 * basalWeight;
    displaced.y -= uBreath.y * 0.028 * basalWeight;
    displaced.z += (aPosition.z - 0.012) * uBreath.y * 0.055 * basalWeight;
  } else if (uBreath.x == 2.0) {
    float rim = clamp((1.25 - aPosition.y) / 0.13, 0.0, 1.0);
    displaced.y -= uBreath.y * 0.028 * (1.0 - rim);
  }
  vec3 waveOffset = aPosition - uWaveCenter;
  vWave = uWave.x * (1.0 - smoothstep(0.0, uWave.y, length(waveOffset)));
  displaced -= waveOffset * vWave * 0.58;
  vec3 meshNormal = aNormal;
  if (uElbow.y > 0.0) {
    vec3 pivot = vec3(-0.220, 1.095, -0.035);
    float weight = uElbow.y == 1.0 ? 1.0 : 1.0 - smoothstep(1.085, 1.25, aPosition.y);
    float belly = smoothstep(1.12, 1.20, aPosition.y) * (1.0 - smoothstep(1.26, 1.35, aPosition.y));
    displaced.xz += uElbow.z * belly * (aPosition.xz - vec2(-0.195, -0.033));
    displaced.y -= uElbow.z * belly * (aPosition.y - 1.215);
    displaced = pivot + flexArm(displaced - pivot, uElbow.x * weight);
    meshNormal = flexArm(meshNormal, uElbow.x * weight);
  }
  vec3 p = rotate((displaced - uCenter) * uFit.x);
  gl_PointSize = uDotSize;
  vNormal = rotate(meshNormal);
  gl_Position = vec4(p.x * uFit.y * uPose.z + uPan.x, p.y * uFit.z * uPose.z + uPan.y, -rotate(displaced - uCenter).z * uDepth, 1.0);
}
`;

const fragment = `
precision mediump float;
uniform vec3 uColor;
uniform float uOpacity, uParticle, uPicking;
varying vec3 vNormal;
varying float vWave;
void main() {
  if (uPicking > 0.5) { gl_FragColor = vec4(uColor, 1.0); return; }
  if (uParticle > 0.5) {
    float edge = length(gl_PointCoord - vec2(0.5));
    if (edge > 0.5) discard;
    gl_FragColor = vec4(uColor, 1.0 - smoothstep(0.35, 0.5, edge));
    return;
  }
  vec3 n = normalize(vNormal);
  float light = 0.38 + 0.72 * max(dot(n, normalize(vec3(-0.38, 0.65, 1.0))), 0.0);
  gl_FragColor = vec4(pow(clamp(mix(uColor, vec3(.86, .30, .09), vWave * 0.85) * light, 0.0, 1.0), vec3(0.45455)), uOpacity);
}
`;

function anatomicalColor(id: string): RGB {
  if (['aorta', 'left-coronary', 'right-coronary', 'pulmonary-veins'].includes(id)) return [.68, .16, .14];
  if (['pulmonary-trunk', 'superior-vena-cava', 'inferior-vena-cava', 'coronary-sinus'].includes(id)) return [.16, .31, .55];
  return [.46, .17, .18];
}

function respiratoryColor(id: string): RGB {
  if (id === 'diaphragm') return [.45, .20, .13];
  if (id === 'trachea' || id.endsWith('-bronchus')) return [.24, .45, .52];
  if (id.endsWith('-lower')) return [.63, .26, .31];
  if (id.endsWith('-middle')) return [.77, .37, .36];
  return [.72, .34, .42];
}

function digestiveColor(id: string): RGB {
  if (id === 'gallbladder') return [.24, .41, .13];
  if (id === 'pancreas') return [.67, .39, .20];
  if (id === 'stomach') return [.64, .24, .33];
  if (id === 'jejunum' || id === 'ileum' || id === 'duodenum') return [.72, .41, .31];
  return [.49, .24, .24];
}

function nervousColor(id: string): RGB {
  if (id === 'ventricles') return [.19, .47, .65];
  if (id === 'cerebellum') return [.52, .29, .33];
  if (id.endsWith('hemisphere')) return [.67, .40, .37];
  return [.63, .48, .37];
}

const skinColors: Record<string, RGB> = {
  epidermis: [.64, .38, .28], dermis: [.76, .43, .39], hypodermis: [.78, .59, .26],
  follicle: [.20, .10, .08], sebaceous: [.72, .47, .17], eccrine: [.18, .43, .62], vessels: [.7, .12, .17]
};

export async function createHeartScene(gl: GL, complete = false, respiratory = false, digestive = false, urinary = false, nervous = false, endocrine = false, lymphatic = false, skin = false, reproductive?: 'female' | 'male', muscular?: 'atlas' | 'elbow', registeredBody = false) {
  const meshes = decodeModel(await bundledModel(complete, respiratory, digestive, urinary, nervous, endocrine, lymphatic, skin, reproductive, muscular, registeredBody));
  function fit(parts: typeof meshes) {
    const low = [Infinity, Infinity, Infinity];
    const high = [-Infinity, -Infinity, -Infinity];
    for (const { position } of parts) {
      for (let i = 0; i < position.length; i++) {
        const axis = i % 3;
        low[axis] = Math.min(low[axis], position[i]);
        high[axis] = Math.max(high[axis], position[i]);
      }
    }
    return { center: high.map((value, i) => (value + low[i]) / 2),
      scale: (registeredBody ? 1.36 : respiratory ? 1.49 : 1.65) / Math.max(...high.map((value, i) => value - low[i])) };
  }
  const fullFit = fit(meshes);
  const matches = (id: string, target?: string) => id === target ||
    (target !== undefined && valveIds.some(valve => valve === target && id.startsWith(`${valve}-`) && /^\d$/.test(id.slice(valve.length + 1)))) ||
    (target === 'aorta' && ['ascending-aorta', 'aortic-arch'].includes(id));
  const regionFits = new Map<string, ReturnType<typeof fitModel>>();
  function framing(target?: string) {
    if (!target || (registeredBody && target === 'body-skin')) return fullFit;
    const cached = regionFits.get(target);
    if (cached) return cached;
    const parts = meshes.filter(mesh => matches(mesh.id, target));
    if (!parts.length) return undefined;
    const result = fitModel(parts);
    regionFits.set(target, result);
    return result;
  }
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

  const { vertices, triangles, ranges } = uploadMeshBuffers(gl, meshes);
  const geometry = meshes.map((mesh, index) => ({
    id: mesh.id, color: registeredBody && mesh.id === 'body-skin' ? [.20, .54, .59] as RGB : muscular ? (['scapula','humerus','radius','ulna'].includes(mesh.id)
      ? [.74, .62, .47] as RGB : [.59, .25, .25] as RGB) : reproductive ? (mesh.id.includes('ovary') || mesh.id === 'testes' ? [.67, .43, .32] as RGB : [.64, .27, .37] as RGB)
      : skin ? (skinColors[mesh.id] ?? [.45, .24, .21]) : lymphatic ? (mesh.id === 'venous-angle' ? [.21, .38, .67] as RGB : [.26, .58, .42] as RGB)
      : endocrine ? (mesh.id === 'thyroid' ? [.62, .24, .31] as RGB
      : [.47, .32, .58] as RGB) : nervous ? nervousColor(mesh.id) : urinary ? (mesh.id.endsWith('-kidney') ? [.52, .17, .20] as RGB : [.61, .42, .31] as RGB)
      : digestive ? digestiveColor(mesh.id) : respiratory ? respiratoryColor(mesh.id) : complete ? anatomicalColor(mesh.id) : mesh.color,
    breathPart: mesh.id === 'diaphragm' ? 2 : /^(right|left)-(upper|middle|lower)$/.test(mesh.id) ? 1 : 0,
    valve: complete ? valveIds.find(valve => mesh.id.startsWith(`${valve}-`) && /^\d$/.test(mesh.id.slice(valve.length + 1))) : undefined,
    ...ranges[index]
  }));
  const position = gl.getAttribLocation(program, 'aPosition');
  const normal = gl.getAttribLocation(program, 'aNormal');
  const uElbow = gl.getUniformLocation(program, 'uElbow');
  const uPan = gl.getUniformLocation(program, 'uPan');
  const uPose = gl.getUniformLocation(program, 'uPose');
  const uFit = gl.getUniformLocation(program, 'uFit');
  const uDepth = gl.getUniformLocation(program, 'uDepth');
  const uPicking = gl.getUniformLocation(program, 'uPicking');
  const uCenter = gl.getUniformLocation(program, 'uCenter');
  const uColor = gl.getUniformLocation(program, 'uColor');
  const uOpacity = gl.getUniformLocation(program, 'uOpacity');
  const uParticle = gl.getUniformLocation(program, 'uParticle');
  const uDotSize = gl.getUniformLocation(program, 'uDotSize');
  const uAnchor = gl.getUniformLocation(program, 'uAnchor');
  const uDirection = gl.getUniformLocation(program, 'uDirection');
  const uBreath = gl.getUniformLocation(program, 'uBreath');
  const uFlex = gl.getUniformLocation(program, 'uFlex');
  const uWave = gl.getUniformLocation(program, 'uWave');
  const uWaveCenter = gl.getUniformLocation(program, 'uWaveCenter');
  const flowBuffer = complete || digestive || urinary || lymphatic ? gl.createBuffer() : null;
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

  const picker = createModelPicker(gl);

  function draw(pose: CameraPose, background: RGB, selected?: string, isolated = false, frame?: HeartFrame, breath = 0, transit?: TransitFrame, urine?: UrineFrame, lymphPoint?: [number, number, number], elbow?: ElbowFrame, tap?: ModelTap) {
    const width = gl.drawingBufferWidth;
    const height = gl.drawingBufferHeight;
    if (tap && !picker) return;
    if (tap) picker?.begin(tap);
    else gl.viewport(0, 0, width, height);
    gl.clearColor(...(tap ? [0, 0, 0] as RGB : background), 1);
    gl.uniform1f(uPicking, tap ? 1 : 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const camera = pose.frame ?? (isolated ? framing(selected) : undefined) ?? fullFit;
    gl.uniform1f(uDepth, fullFit.scale * 0.27);
    gl.uniform3f(uCenter, camera.center[0], camera.center[1], camera.center[2]);
    gl.uniform3f(uFit, camera.scale, Math.min(1, height / width), Math.min(1, width / height));
    gl.uniform2f(uPan, ...(pose.offset ?? [0, 0]));
    gl.uniform3f(uPose, pose.yaw, pose.pitch, pose.zoom);
    gl.uniform1f(uParticle, 0);
    gl.uniform3f(uElbow, 0, 0, 0);
    gl.uniform2f(uFlex, 0, 1);
    const active = geometry.filter(mesh => {
      const match = matches(mesh.id, selected);
      if (isolated && selected && !match) return false;
      return complete || !mesh.id.endsWith('-ventricle') || match;
    });
    gl.bindBuffer(gl.ARRAY_BUFFER, vertices);
    gl.enableVertexAttribArray(position);
    gl.enableVertexAttribArray(normal);
    gl.vertexAttribPointer(position, 3, gl.FLOAT, false, 24, 0);
    gl.vertexAttribPointer(normal, 3, gl.FLOAT, false, 24, 12);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, triangles);
    function drawMesh(mesh: (typeof geometry)[number], index = 0) {
      const valve = mesh.valve;
      const match = matches(mesh.id, selected);
      const motion = elbow && muscular === 'elbow' ? elbowMeshMotion(mesh.id, elbow) : undefined;
      gl.uniform3f(uElbow, ...(motion ?? [0, 0, 0] as RGB));
      const tint: RGB = motion && motion[2] > 0 ? [.92, .40, .19] : match ? [0.94, 0.57, 0.12]
        : valve ? (frame?.valves[valve] ? [.39, .76, .57] : [.84, .72, .52])
        : [mesh.color[0], mesh.color[1], mesh.color[2]];
      const intensity = selected && !match && !frame ? 0.82 : 1;
      gl.uniform3f(uColor, tint[0] * intensity, tint[1] * intensity, tint[2] * intensity);
      if (tap) gl.uniform3f(uColor, ...pickingColor(index));
      const anchor = valve ? valveAnchors[valve] : undefined;
      if (anchor) {
        const length = Math.hypot(...anchor.direction);
        gl.uniform3f(uAnchor, ...anchor.center);
        gl.uniform3f(uDirection, anchor.direction[0] / length, anchor.direction[1] / length, anchor.direction[2] / length);
        gl.uniform2f(uFlex, frame?.valves[valve!] ? frame.openness : 0, anchor.radius);
      } else {
        gl.uniform2f(uFlex, 0, 1);
      }
      gl.uniform2f(uBreath, respiratory ? mesh.breathPart : 0, breath);
      if (transit?.id === mesh.id) {
        gl.uniform3f(uWaveCenter, ...transit.contraction);
        gl.uniform2f(uWave, transit.strength, transit.radius * 1.5);
      } else {
        gl.uniform2f(uWave, 0, 1);
      }
      gl.drawElements(gl.TRIANGLES, mesh.indexCount, gl.UNSIGNED_INT,
        mesh.firstIndex * Uint32Array.BYTES_PER_ELEMENT);
    }
    if (tap && picker) {
      if (registeredBody) {
        active.forEach((mesh, index) => { if (mesh.id === 'body-skin') drawMesh(mesh, index); });
        gl.clear(gl.DEPTH_BUFFER_BIT);
        active.forEach((mesh, index) => { if (mesh.id !== 'body-skin') drawMesh(mesh, index); });
      } else active.forEach(drawMesh);
      const mesh = active[picker.finish()];
      if (mesh && (mesh.id === 'ascending-aorta' || mesh.id === 'aortic-arch')) return 'aorta';
      return mesh?.valve ?? mesh?.id;
    }
    if (urine && flowBuffer) {
      gl.uniform1f(uOpacity, 1);
      active.filter(mesh => !urine.translucent.includes(mesh.id)).forEach(drawMesh);
      gl.enable(gl.BLEND);
      gl.depthMask(false);
      gl.uniform1f(uOpacity, .32);
      active.filter(mesh => urine.translucent.includes(mesh.id)).forEach(drawMesh);
      gl.depthMask(true);
      gl.disable(gl.DEPTH_TEST);
      gl.uniform1f(uParticle, 1);
      gl.uniform1f(uDotSize, Math.max(8, width * .028));
      gl.uniform2f(uWave, 0, 1);
      gl.disableVertexAttribArray(normal);
      gl.vertexAttrib3f(normal, 0, 0, 1);
      gl.bindBuffer(gl.ARRAY_BUFFER, flowBuffer);
      gl.enableVertexAttribArray(position);
      gl.vertexAttribPointer(position, 3, gl.FLOAT, false, 0, 0);
      for (const marker of urine.markers) {
        if (isolated && selected && selected !== marker.id) continue;
        const color: RGB = marker.kind === 'filtrate' ? [.24, .76, .98] : [1, .75, .16];
        gl.uniform3f(uColor, ...color);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(marker.point), gl.DYNAMIC_DRAW);
        gl.drawArrays(gl.POINTS, 0, 1);
      }
      gl.enable(gl.DEPTH_TEST);
      gl.disable(gl.BLEND);
    } else if (transit && flowBuffer) {
      const current = active.find(mesh => mesh.id === transit.id);
      gl.uniform1f(uOpacity, 1);
      active.filter(mesh => mesh !== current).forEach(drawMesh);
      if (current) {
        gl.enable(gl.BLEND);
        gl.depthMask(false);
        gl.uniform1f(uOpacity, .36);
        drawMesh(current);
        gl.depthMask(true);
        gl.disable(gl.DEPTH_TEST);
        gl.uniform1f(uParticle, 1);
        gl.uniform1f(uDotSize, Math.max(8, width * .028));
        gl.uniform2f(uWave, 0, 1);
        gl.uniform3f(uColor, 1, .76, .17);
        gl.disableVertexAttribArray(normal);
        gl.vertexAttrib3f(normal, 0, 0, 1);
        gl.bindBuffer(gl.ARRAY_BUFFER, flowBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(transit.bolus), gl.DYNAMIC_DRAW);
        gl.vertexAttribPointer(position, 3, gl.FLOAT, false, 0, 0);
        gl.drawArrays(gl.POINTS, 0, 1);
        gl.enable(gl.DEPTH_TEST);
        gl.disable(gl.BLEND);
      }
    } else if (frame) {
      gl.enable(gl.BLEND);
      gl.depthMask(false);
      gl.uniform1f(uOpacity, .18);
      active.filter(mesh => !mesh.valve).forEach(drawMesh);
      gl.depthMask(true);
      gl.uniform1f(uOpacity, 1);
      active.filter(mesh => mesh.valve).forEach(drawMesh);
      if (flowBuffer) {
        gl.disable(gl.DEPTH_TEST);
        gl.uniform1f(uParticle, 1);
        gl.uniform1f(uDotSize, Math.max(8, width * .022));
        gl.uniform2f(uFlex, 0, 1);
        gl.disableVertexAttribArray(normal);
        gl.vertexAttrib3f(normal, 0, 0, 1);
        gl.bindBuffer(gl.ARRAY_BUFFER, flowBuffer);
        gl.enableVertexAttribArray(position);
        gl.vertexAttribPointer(position, 3, gl.FLOAT, false, 0, 0);
        for (const valve of valveIds) {
          if (!frame.valves[valve]) continue;
          if (isolated && selected && selected !== valve) continue;
          const oxygenated = valve === 'mitral' || valve === 'aortic';
          gl.uniform3f(uColor, ...(oxygenated ? [.96, .34, .36] : [.24, .62, 1]) as RGB);
          const dots = flowPoints(valve, frame.progress);
          gl.bufferData(gl.ARRAY_BUFFER, dots, gl.DYNAMIC_DRAW);
          gl.drawArrays(gl.POINTS, 0, dots.length / 3);
        }
        gl.enable(gl.DEPTH_TEST);
      }
      gl.disable(gl.BLEND);
    } else if (registeredBody && !isolated) {
      gl.uniform1f(uOpacity, 1);
      active.filter(mesh => mesh.id !== 'body-skin').forEach(drawMesh);
      gl.enable(gl.BLEND);
      gl.depthMask(false);
      gl.uniform1f(uOpacity, .18);
      active.filter(mesh => mesh.id === 'body-skin').forEach(drawMesh);
      gl.depthMask(true);
      gl.disable(gl.BLEND);
    } else {
      gl.uniform1f(uOpacity, 1);
      active.forEach(drawMesh);
    }
    if (lymphPoint && flowBuffer) {
      gl.disable(gl.DEPTH_TEST);
      gl.uniform2f(uFlex, 0, 1);
      gl.uniform2f(uWave, 0, 1);
      gl.uniform2f(uBreath, 0, 0);
      gl.disableVertexAttribArray(normal);
      gl.vertexAttrib3f(normal, 0, 0, 1);
      gl.bindBuffer(gl.ARRAY_BUFFER, flowBuffer);
      gl.enableVertexAttribArray(position);
      gl.vertexAttribPointer(position, 3, gl.FLOAT, false, 0, 0);
      gl.uniform3f(uColor, .24, .68, .51);
      gl.bufferData(gl.ARRAY_BUFFER, lymphRoute, gl.DYNAMIC_DRAW);
      gl.drawArrays(gl.LINE_STRIP, 0, lymphRoute.length / 3);
      gl.uniform1f(uParticle, 1);
      gl.uniform1f(uDotSize, Math.max(8, width * .029));
      gl.uniform3f(uColor, 1, .77, .15);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(lymphPoint), gl.DYNAMIC_DRAW);
      gl.drawArrays(gl.POINTS, 0, 1);
      gl.enable(gl.DEPTH_TEST);
    }
    gl.endFrameEXP();
  }

  return {
    draw, framing,
    project(pose: CameraPose, id: string, breath: number, elbow?: ElbowFrame) {
      const frame = framing(id);
      if (!frame) return undefined;
      let [x, y, z] = frame.center;
      if (respiratory && /^(right|left)-(upper|middle|lower)$/.test(id)) {
        const weight = Math.max(0, Math.min(1, (1.43 - y) / .27));
        x += (x - Math.sign(x) * .030) * breath * .065 * weight;
        y -= breath * .028 * weight;
        z += (z - .012) * breath * .055 * weight;
      } else if (id === 'diaphragm' && respiratory) {
        y -= breath * .028 * (1 - Math.max(0, Math.min(1, (1.25 - y) / .13)));
      }
      if (elbow && muscular === 'elbow') {
        const [angle, part, bulge] = elbowMeshMotion(id, elbow);
        const smooth = (value: number) => { const t = Math.max(0, Math.min(1, value)); return t * t * (3 - 2 * t); };
        const weight = part === 1 ? 1 : 1 - smooth((y - 1.085) / .165);
        const belly = smooth((y - 1.12) / .08) * (1 - smooth((y - 1.26) / .09));
        x += bulge * belly * (x + .195);
        z += bulge * belly * (z + .033);
        y -= bulge * belly * (y - 1.215);
        const dy = y - 1.095, dz = z + .035;
        y = 1.095 + Math.cos(angle * weight) * dy - Math.sin(angle * weight) * dz;
        z = -.035 + Math.sin(angle * weight) * dy + Math.cos(angle * weight) * dz;
      }
      return projectModelPoint([x, y, z], pose, pose.frame ?? fullFit, gl.drawingBufferWidth, gl.drawingBufferHeight);
    },
    dispose() {
      picker?.dispose();
      gl.deleteBuffer(vertices);
      gl.deleteBuffer(triangles);
      if (flowBuffer) gl.deleteBuffer(flowBuffer);
      gl.deleteProgram(program);
    }
  };
}

export type Point = readonly [number, number];
export type CameraFrame = { center: readonly number[]; scale: number };
export type CameraPose = { yaw: number; pitch: number; zoom: number; offset?: Point; frame?: CameraFrame };

export const anatomicalViews = {
  anterior: { en: 'Anterior', es: 'Anterior', yaw: 0 },
  posterior: { en: 'Posterior', es: 'Posterior', yaw: Math.PI },
  left: { en: 'Left lateral', es: 'Lateral izquierda', yaw: -Math.PI / 2 },
  right: { en: 'Right lateral', es: 'Lateral derecha', yaw: Math.PI / 2 },
} as const;

export type AnatomicalView = keyof typeof anatomicalViews;

export function orientCamera(pose: CameraPose, view: AnatomicalView): CameraPose {
  const delta = anatomicalViews[view].yaw - pose.yaw;
  return { ...pose, yaw: pose.yaw + Math.atan2(Math.sin(delta), Math.cos(delta)), pitch: 0 };
}

export function fitModel(parts: readonly { position: Float32Array }[], coverage = 1.65): CameraFrame {
  const low = [Infinity, Infinity, Infinity];
  const high = [-Infinity, -Infinity, -Infinity];
  for (const { position } of parts) {
    for (let i = 0; i < position.length; i++) {
      const axis = i % 3;
      low[axis] = Math.min(low[axis], position[i]);
      high[axis] = Math.max(high[axis], position[i]);
    }
  }
  return {
    center: low.map((value, i) => (value + high[i]) / 2),
    scale: coverage / Math.max(1e-6, Math.hypot(...high.map((value, i) => value - low[i]))),
  };
}

export function cameraZoom(zoom: number) {
  return Math.max(0.55, Math.min(5, zoom));
}

export function interpolateCamera(from: CameraPose, to: CameraPose, t: number): CameraPose {
  const weight = t * t * (3 - 2 * t);
  const mix = (a: number, b: number) => a + (b - a) * weight;
  const scale = (a: number, b: number) => Math.exp(mix(Math.log(a), Math.log(b)));
  const zoom = scale(from.zoom, to.zoom);
  let frame = to.frame;
  if (from.frame && to.frame) {
    const start = from.frame;
    const end = to.frame;
    const currentScale = scale(start.scale, end.scale);
    const startSpan = 1 / (start.scale * from.zoom);
    const endSpan = 1 / (end.scale * to.zoom);
    const centerWeight = Math.abs(startSpan - endSpan) < 1e-8 ? weight
      : (startSpan - 1 / (currentScale * zoom)) / (startSpan - endSpan);
    frame = {
      center: start.center.map((axis, i) => axis + (end.center[i] - axis) * centerWeight),
      scale: currentScale,
    };
  }
  return {
    yaw: mix(from.yaw, to.yaw), pitch: mix(from.pitch, to.pitch), zoom, frame,
    offset: [mix(from.offset?.[0] ?? 0, to.offset?.[0] ?? 0), mix(from.offset?.[1] ?? 0, to.offset?.[1] ?? 0)],
  };
}

export function panAndZoom(origin: CameraPose, anchor: Point, movement: Point, scale: number) {
  const zoom = cameraZoom(origin.zoom * scale);
  const ratio = zoom / origin.zoom;
  const offset: Point = [
    Math.max(-4, Math.min(4, anchor[0] + movement[0] - (anchor[0] - (origin.offset?.[0] ?? 0)) * ratio)),
    Math.max(-4, Math.min(4, anchor[1] + movement[1] - (anchor[1] - (origin.offset?.[1] ?? 0)) * ratio)),
  ];
  return { zoom, offset };
}

export function projectModelPoint(point: readonly number[], pose: CameraPose, frame: CameraFrame, width: number, height: number): Point {
  const x = point[0] - frame.center[0], y = point[1] - frame.center[1], z = point[2] - frame.center[2];
  const c = Math.cos(pose.yaw), s = Math.sin(pose.yaw);
  const rotatedX = c * x + s * z;
  const rotatedY = Math.cos(pose.pitch) * y - Math.sin(pose.pitch) * (-s * x + c * z);
  const scale = frame.scale * pose.zoom;
  return [
    (1 + rotatedX * scale * Math.min(1, height / width) + (pose.offset?.[0] ?? 0)) / 2,
    (1 - rotatedY * scale * Math.min(1, width / height) - (pose.offset?.[1] ?? 0)) / 2,
  ];
}

export function placeAnatomyLabel(anchor: Point, viewport: Point, label: Point) {
  const clamp = (n: number, max: number) => Math.min(Math.max(8, max - 8), Math.max(8, n));
  const [width, height] = viewport;
  const [labelWidth, labelHeight] = label;
  const pin: Point = [clamp(anchor[0] * width, width), clamp(anchor[1] * height, height)];
  const left = clamp(pin[0] < width / 2 ? pin[0] + 22 : pin[0] - 22 - labelWidth, width - labelWidth);
  const top = clamp(pin[1] - labelHeight - 18, height - labelHeight);
  const end: Point = [Math.max(left, Math.min(left + labelWidth, pin[0])), top + labelHeight / 2];
  return { pin, left, top, end };
}

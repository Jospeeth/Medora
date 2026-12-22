import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, PanResponder, type GestureResponderEvent } from 'react-native';
import { interpolateCamera, panAndZoom, type Point, type CameraPose } from './camera';

function pinchContact(event: GestureResponderEvent) {
  const [first, second] = event.nativeEvent.touches;
  return first && second
    ? {
      span: Math.max(1, Math.hypot(first.pageX - second.pageX, first.pageY - second.pageY)),
      x: (first.pageX + second.pageX) / 2, y: (first.pageY + second.pageY) / 2,
      localX: (first.locationX + second.locationX) / 2, localY: (first.locationY + second.locationY) / 2,
    }
    : undefined;
}

export function useCamera(initial: CameraPose, redraw: () => void) {
  const viewport = useRef({ width: 1, height: 1 });
  const pose = useRef<CameraPose>({ ...initial });
  const [reportedZoom, setReportedZoom] = useState(Math.round(initial.zoom * 100));
  const frame = useRef<number | undefined>(undefined);
  const reduced = useRef(true);
  const render = useRef(redraw);
  render.current = redraw;

  function stop() {
    if (frame.current !== undefined) cancelAnimationFrame(frame.current);
    frame.current = undefined;
  }

  useEffect(() => {
    let active = true;
    void AccessibilityInfo.isReduceMotionEnabled().then(value => { if (active) reduced.current = value; });
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', value => { reduced.current = value; });
    return () => { active = false; subscription.remove(); stop(); };
  }, []);

  function reportZoom() { setReportedZoom(Math.round(pose.current.zoom * 100)); }

  function move(next: CameraPose) {
    stop();
    const from = { ...pose.current };
    if (reduced.current) { pose.current = next; render.current(); reportZoom(); return; }
    let start: number | undefined;
    function tick(now: number) {
      start ??= now;
      const t = Math.min(1, (now - start) / 340);
      pose.current = t === 1 ? next : interpolateCamera(from, next, t);
      render.current();
      frame.current = t < 1 ? requestAnimationFrame(tick) : undefined;
      if (t === 1) reportZoom();
    }
    frame.current = requestAnimationFrame(tick);
  }

  const gesture = useRef<ReturnType<typeof PanResponder.create> | null>(null);
  if (!gesture.current) {
    let origin = pose.current;
    let contact: ReturnType<typeof pinchContact>;
    let anchor: Point = [0, 0];
    function begin(first: NonNullable<ReturnType<typeof pinchContact>>) {
      contact = first;
      origin = { ...pose.current };
      const { width, height } = viewport.current;
      anchor = [2 * first.localX / width - 1, 1 - 2 * first.localY / height];
    }
    gesture.current = PanResponder.create({
      onStartShouldSetPanResponderCapture: event => event.nativeEvent.touches.length > 1,
      onMoveShouldSetPanResponderCapture: event => event.nativeEvent.touches.length > 1,
      onMoveShouldSetPanResponder: (event, move) => event.nativeEvent.touches.length > 1
        || Math.abs(move.dx) > 6 || Math.abs(move.dy) > 6,
      onPanResponderGrant: event => {
        stop();
        origin = { ...pose.current };
        contact = undefined;
        const first = pinchContact(event);
        if (first) begin(first);
      },
      onPanResponderRelease: reportZoom,
      onPanResponderTerminate: reportZoom,
      onPanResponderTerminationRequest: () => contact === undefined,
      onPanResponderMove: (event, move) => {
        const next = pinchContact(event);
        if (next) {
          if (!contact) begin(next);
          const first = contact ?? next;
          const { width, height } = viewport.current;
          const movement: Point = [2 * (next.x - first.x) / width, -2 * (next.y - first.y) / height];
          pose.current = { ...pose.current, ...panAndZoom(origin, anchor, movement, next.span / first.span) };
        } else if (!contact) {
          const { width, height } = viewport.current;
          const shortSide = Math.max(280, Math.min(width, height));
          const radiansPerPoint = 4.2 / (shortSide * Math.sqrt(Math.max(1, origin.zoom)));
          pose.current.yaw = origin.yaw + move.dx * radiansPerPoint;
          pose.current.pitch = Math.max(-1.45, Math.min(1.45, origin.pitch + move.dy * radiansPerPoint));
        }
        render.current();
      },
    });
  }

  return { viewport, pose, move, stop, reportZoom, reportedZoom, panHandlers: gesture.current.panHandlers };
}

import { useEffect, useRef, useState } from 'react';
import { GLView, type ExpoWebGLRenderingContext } from 'expo-gl';
import { PanResponder, Pressable, StyleSheet, View } from 'react-native';
import { useStudy } from '@/core/study-store';
import { Icon, Type } from '@/shared/ui';
import { createHeartScene } from './heart-scene';

const initialPose = { yaw: 0, pitch: 0, zoom: 1 };
const copy = {
  en: { drag: 'Drag to rotate', left: 'Rotate left', right: 'Rotate right', zoomIn: 'Zoom in', zoomOut: 'Zoom out',
    reset: 'Reset view', loading: 'Loading heart model', failed: 'The 3D view could not open. Use the structure list or text clue.', isolate: 'Isolate', all: 'Show whole heart', model: 'Interactive heart model' },
  es: { drag: 'Arrastra para rotar', left: 'Girar a la izquierda', right: 'Girar a la derecha', zoomIn: 'Acercar', zoomOut: 'Alejar',
    reset: 'Restablecer vista', loading: 'Cargando modelo del corazón', failed: 'No se pudo abrir la vista 3D. Usa la lista de estructuras o la pista de texto.', isolate: 'Aislar', all: 'Mostrar corazón completo', model: 'Modelo interactivo del corazón' }
};

export function HeartViewer({ target, compact = false, initiallyIsolated = false }: { target?: string; compact?: boolean; initiallyIsolated?: boolean }) {
  const { preferences, dark, colors } = useStudy();
  const labels = copy[preferences.locale];
  const scene = useRef<Awaited<ReturnType<typeof createHeartScene>> | null>(null);
  const active = useRef(true);
  const pose = useRef({ ...initialPose });
  const start = useRef({ ...initialPose });
  const view = useRef({ dark, target, isolated: initiallyIsolated });
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading');
  const [isolated, setIsolated] = useState(initiallyIsolated);

  function render() {
    const { dark, target, isolated } = view.current;
    scene.current?.draw(pose.current, dark ? [0.10, 0.12, 0.17] : [0.91, 0.92, 0.95], target, isolated);
  }

  useEffect(() => {
    view.current = { dark, target, isolated };
    render();
  }, [dark, target, isolated]);

  useEffect(() => {
    active.current = true;
    return () => {
      active.current = false;
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  async function load(gl: ExpoWebGLRenderingContext) {
    try {
      const next = await createHeartScene(gl);
      if (!active.current) { next.dispose(); return; }
      scene.current = next;
      render();
      setStatus('ready');
    } catch {
      if (active.current) setStatus('failed');
    }
  }

  const gesture = useRef(PanResponder.create({
    onMoveShouldSetPanResponder: (_, move) => Math.abs(move.dx) > 5 || Math.abs(move.dy) > 5,
    onPanResponderGrant: () => { start.current = { ...pose.current }; },
    onPanResponderMove: (_, move) => {
      pose.current.yaw = start.current.yaw + move.dx * 0.012;
      pose.current.pitch = Math.max(-1.4, Math.min(1.4, start.current.pitch + move.dy * 0.012));
      render();
    }
  })).current;

  const controls = [
    ['arrow.left', labels.left, () => { pose.current.yaw -= Math.PI / 6; }],
    ['arrow.right', labels.right, () => { pose.current.yaw += Math.PI / 6; }],
    ['minus', labels.zoomOut, () => { pose.current.zoom = Math.max(0.65, pose.current.zoom - 0.18); }],
    ['plus', labels.zoomIn, () => { pose.current.zoom = Math.min(1.8, pose.current.zoom + 0.18); }],
    ['arrow.counterclockwise', labels.reset, () => { pose.current = { ...initialPose }; setIsolated(initiallyIsolated); }]
  ] as const;

  return <View style={[styles.plate, { backgroundColor: colors.surface, borderColor: colors.line }]}>
    <View style={{ height: compact ? 174 : 250 }} {...gesture.panHandlers}>
      <GLView style={styles.fill} onContextCreate={load} accessibilityLabel={labels.model} testID="heart-model" />
      {status !== 'ready' && <View pointerEvents="none" style={styles.message}>
        <Type variant="small">{status === 'loading' ? labels.loading : labels.failed}</Type>
      </View>}
    </View>
    {status === 'ready' && <>
      {!compact && <Type variant="small" tone="muted" style={styles.hint}>{labels.drag}</Type>}
      <View style={styles.controls}>
        {controls.map(([icon, label, run]) => <Pressable key={icon} accessibilityRole="button" accessibilityLabel={label}
          testID={`heart-${icon}`} style={styles.control} onPress={() => { run(); render(); }}>
          <Icon name={icon} color={colors.primary} />
        </Pressable>)}
        {target && <Pressable testID="heart-isolate" accessibilityRole="button" accessibilityLabel={isolated ? labels.all : labels.isolate}
          accessibilityState={{ selected: isolated }} style={styles.control} onPress={() => setIsolated(value => !value)}>
          <Icon name={isolated ? 'square.stack.fill' : 'viewfinder'} color={colors.primary} />
        </Pressable>}
      </View>
    </>}
  </View>;
}

const styles = StyleSheet.create({
  plate: { borderWidth: 1, borderRadius: 22, overflow: 'hidden' },
  controls: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
  control: { minWidth: 46, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  fill: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 },
  message: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, alignItems: 'center', justifyContent: 'center', padding: 16 },
  hint: { textAlign: 'center', paddingTop: 8 }
});

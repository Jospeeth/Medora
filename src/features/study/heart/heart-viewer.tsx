import { registeredBodyItems, registeredBodySystem } from '@/content/registered-body-catalog';
import { router } from 'expo-router';
import type { ElbowFrame } from '@/features/muscles/elbow-motion';
import { useEffect, useMemo, useRef, useState } from 'react';
import { GLView, type ExpoWebGLRenderingContext } from 'expo-gl';
import { Pressable, StyleSheet, View } from 'react-native';
import { useStudy } from '@/core/study-store';
import { Icon, Type } from '@/shared/ui';
import type { HeartFrame } from '@/features/cardiac/heart-flow';
import type { TransitFrame } from '@/features/digestive/transit';
import type { UrineFrame } from '@/features/urinary/urine-flow';
import { cameraZoom, orientCamera, type CameraPose } from '../model/camera';
import { getAnatomyCatalog, type AnatomyItem } from '@/content/anatomy-viewer-catalog';
import { AnatomyStage, useAnatomyLabel } from '../model/anatomy-stage';
import { useCamera } from '../model/use-camera';
import { createHeartScene } from './heart-scene';

const initialPose = { yaw: 0, pitch: 0, zoom: 1 };
const copy = {
  en: { drag: 'Drag to rotate', left: 'Rotate left', right: 'Rotate right', zoomIn: 'Zoom in', zoomOut: 'Zoom out',
    reset: 'Reset view', loading: 'Loading heart model', failed: 'The 3D view could not open. Use the structure list or text clue.', isolate: 'Isolate', all: 'Show whole heart', model: 'Interactive heart model' },
  es: { drag: 'Arrastra para rotar', left: 'Girar a la izquierda', right: 'Girar a la derecha', zoomIn: 'Acercar', zoomOut: 'Alejar',
    reset: 'Restablecer vista', loading: 'Cargando modelo del corazón', failed: 'No se pudo abrir la vista 3D. Usa la lista de estructuras o la pista de texto.', isolate: 'Aislar', all: 'Mostrar corazón completo', model: 'Modelo interactivo del corazón' }
};

export function HeartViewer({ target, compact = false, initiallyIsolated = false, complete = false, frame, breath, digestive = false, transit, urinary = false, urine, nervous = false, endocrine = false, lymphatic = false, lymphPoint, skin = false, registeredBody = false, reproductive, muscular, elbow, onSelect, fill = false, onMore, structures }: {
  structures?: readonly AnatomyItem[]; fill?: boolean; onMore?: (id: string) => void; target?: string; onSelect?: (id?: string) => void; compact?: boolean; initiallyIsolated?: boolean; complete?: boolean; frame?: HeartFrame; breath?: number; digestive?: boolean; transit?: TransitFrame; urinary?: boolean; urine?: UrineFrame; nervous?: boolean; endocrine?: boolean; lymphatic?: boolean; skin?: boolean; registeredBody?: boolean; reproductive?: 'female' | 'male'; muscular?: 'atlas' | 'elbow'; elbow?: ElbowFrame; lymphPoint?: [number, number, number];
}) {
  const { preferences, dark, colors } = useStudy();
  const es = preferences.locale === 'es';
  const respiratory = breath !== undefined;
  const labels = registeredBody ? { ...copy[preferences.locale],
    model: es ? 'Piel, sacro y cóccix en 3D' : '3D skin, sacrum and coccyx',
    loading: es ? 'Cargando capas registradas' : 'Loading registered layers',
    all: es ? 'Mostrar todas las capas' : 'Show all layers'
  } : muscular ? { ...copy[preferences.locale],
    model: es ? 'Modelo muscular interactivo' : 'Interactive muscular model',
    loading: es ? 'Cargando sistema muscular' : 'Loading muscular model',
    all: es ? 'Mostrar todos los músculos' : 'Show all muscles'
  } : reproductive ? { ...copy[preferences.locale],
    model: es ? 'Modelo reproductor interactivo' : 'Interactive reproductive anatomy',
    loading: es ? 'Cargando anatomía reproductora' : 'Loading reproductive anatomy',
    all: es ? 'Mostrar todos los órganos' : 'Show all organs'
  } : skin ? { ...copy[preferences.locale],
    model: es ? 'Corte esquemático de piel en 3D' : 'Schematic 3D skin section',
    loading: es ? 'Cargando corte de piel 3D' : 'Loading 3D skin section',
    all: es ? 'Mostrar todas las capas' : 'Show all layers'
  } : lymphatic ? { ...copy[preferences.locale],
    model: es ? 'Modelo interactivo linfático' : 'Interactive lymphatic model',
    loading: es ? 'Cargando sistema linfático 3D' : 'Loading 3D lymphatic system',
    all: es ? 'Mostrar todas las estructuras' : 'Show all structures'
  } : endocrine ? { ...copy[preferences.locale],
    model: es ? 'Modelo interactivo del eje tiroideo' : 'Interactive thyroid axis model',
    loading: es ? 'Cargando eje tiroideo 3D' : 'Loading 3D thyroid axis',
    all: es ? 'Mostrar todo el eje' : 'Show whole axis'
  } : nervous ? { ...copy[preferences.locale],
    model: es ? 'Modelo interactivo del encéfalo y la médula espinal' : 'Interactive brain and spinal cord model',
    loading: es ? 'Cargando sistema nervioso 3D' : 'Loading 3D nervous system',
    all: es ? 'Mostrar todas las estructuras' : 'Show all structures'
  } : urinary ? { ...copy[preferences.locale],
    model: es ? 'Modelo interactivo del sistema urinario' : 'Interactive urinary system model',
    loading: es ? 'Cargando sistema urinario 3D' : 'Loading 3D urinary system',
    all: es ? 'Mostrar todas las estructuras' : 'Show all structures'
  } : digestive ? { ...copy[preferences.locale],
    model: es ? 'Modelo interactivo del tubo digestivo' : 'Interactive digestive tract model',
    loading: es ? 'Cargando sistema digestivo 3D' : 'Loading 3D digestive system',
    all: es ? 'Mostrar todas las estructuras' : 'Show all structures'
  } : respiratory ? { ...copy[preferences.locale],
    model: es ? 'Modelo interactivo de los pulmones' : 'Interactive lung model',
    loading: es ? 'Cargando pulmones 3D' : 'Loading 3D lungs',
    all: es ? 'Mostrar todos los componentes' : 'Show all structures'
  } : copy[preferences.locale];
  const scene = useRef<Awaited<ReturnType<typeof createHeartScene>> | null>(null);
  const active = useRef(true);
  const generation = useRef(0);
  const label = useAnatomyLabel();
  const catalog = useMemo(() => registeredBody ? { system: registeredBodySystem, items: registeredBodyItems } : getAnatomyCatalog({
    complete, respiratory, digestive, urinary, nervous, endocrine, lymphatic, skin, reproductive, muscular,
  }), [complete, respiratory, digestive, urinary, nervous, endocrine, lymphatic, skin, reproductive, muscular, registeredBody]);
  const viewerId = registeredBody ? 'registered-body' : muscular ? 'muscular' : reproductive ? 'reproductive' : skin ? 'skin' : lymphatic ? 'lymphatic'
    : endocrine ? 'endocrine' : nervous ? 'nervous' : urinary ? 'urinary' : digestive ? 'digestive'
      : respiratory ? 'lungs' : 'heart';
  const initialView = muscular === 'elbow' ? { ...initialPose, yaw: -.95 } : nervous || endocrine || registeredBody ? { ...initialPose, yaw: .45 } : initialPose;
  const { viewport, pose, move, stop, reportZoom, reportedZoom, panHandlers } = useCamera(initialView, render);
  const lastTap = useRef<{ x: number; y: number; at: number; id?: string } | undefined>(undefined);
  const [selection, setSelection] = useState(target);
  const previous = useRef<{ pose: CameraPose; selection?: string; isolated: boolean } | undefined>(undefined);
  const [hasPrevious, setHasPrevious] = useState(false);
  const view = useRef({ dark, target, isolated: initiallyIsolated, frame, breath, transit, urine, lymphPoint, elbow });
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading');
  const [isolated, setIsolated] = useState(initiallyIsolated);

  function render() {
    const { dark, target, isolated, frame, breath, transit, urine, lymphPoint, elbow } = view.current;
    scene.current?.draw(pose.current, dark ? [0.10, 0.12, 0.17] : [0.91, 0.92, 0.95], target, isolated, frame, breath, transit, urine, lymphPoint, elbow);
    if (target && !compact) label.update(scene.current?.project(pose.current, target, breath ?? 0, elbow));
  }

  useEffect(() => {
    view.current = { dark, target: selection, isolated, frame, breath, transit, urine, lymphPoint, elbow };
    render();
  }, [dark, selection, isolated, frame, breath, transit, urine, lymphPoint, elbow]);

  useEffect(() => {
    if (target === view.current.target) return;
    if (target) focus(target);
    else {
      setSelection(undefined);
      setIsolated(false);
      const frame = scene.current?.framing();
      if (frame) move({ ...pose.current, frame, zoom: 1, offset: [0, 0] });
    }
  }, [target]);

  useEffect(() => {
    active.current = true;
    return () => {
      active.current = false;
      generation.current++;
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  async function load(gl: ExpoWebGLRenderingContext) {
    const request = ++generation.current;
    try {
      const next = await createHeartScene(gl, complete, respiratory, digestive, urinary, nervous, endocrine, lymphatic, skin, reproductive, muscular, registeredBody);
      if (!active.current || generation.current !== request) { next.dispose(); return; }
      scene.current?.dispose();
      scene.current = next;
      pose.current.frame ??= (view.current.target && (!compact || view.current.isolated)
        ? next.framing(view.current.target) : undefined) ?? next.framing();
      render();
      setStatus('ready');
    } catch {
      if (active.current && generation.current === request) setStatus('failed');
    }
  }

  function remember() {
    previous.current = { pose: { ...pose.current }, selection: view.current.target, isolated: view.current.isolated };
    setHasPrevious(true);
  }

  function focus(id: string) {
    const frame = scene.current?.framing(id);
    const changed = id !== view.current.target;
    if (frame && changed) remember();
    setSelection(id);
    if (frame) move({ ...pose.current, frame, zoom: 1, offset: [0, 0] });
  }

  function pick(x: number, y: number, now: number) {
    const { width, height } = viewport.current;
    if (!scene.current || !width || !height || x < 0 || y < 0 || x >= width || y >= height) return;
    const last = lastTap.current;
    if (last && now - last.at < 300 && Math.hypot(last.x - x, last.y - y) < 25) {
      lastTap.current = undefined;
      const selectedId = last.id ?? view.current.target;
      if (selectedId) { focus(selectedId); return; }
    }
    const { dark, target, isolated, frame, breath, transit, urine, lymphPoint, elbow } = view.current;
    const id = scene.current.draw(pose.current, dark ? [.10, .12, .17] : [.91, .92, .95],
      target, isolated, frame, breath, transit, urine, lymphPoint, elbow, [x / width, y / height]);
    lastTap.current = { x, y, at: now, id };
    if (!id) return;
    focus(id);
    onSelect?.(id);
  }

  function reset() {
    remember();
    setSelection(compact ? target : undefined);
    if (!compact) onSelect?.(undefined);
    setIsolated(compact && initiallyIsolated);
    move({ ...initialView, frame: scene.current?.framing(compact && initiallyIsolated ? target : undefined), offset: [0, 0] });
  }

  function back() {
    const saved = previous.current;
    if (!saved) return;
    previous.current = undefined;
    setHasPrevious(false);
    setSelection(saved.selection);
    onSelect?.(saved.selection);
    setIsolated(saved.isolated);
    move(saved.pose);
  }

  const controls = [
    ['arrow.left', labels.left, () => { pose.current.yaw -= Math.PI / 6; }],
    ['arrow.right', labels.right, () => { pose.current.yaw += Math.PI / 6; }],
    ['minus', labels.zoomOut, () => { pose.current.zoom = cameraZoom(pose.current.zoom / 1.22); }],
    ['plus', labels.zoomIn, () => { pose.current.zoom = cameraZoom(pose.current.zoom * 1.22); }],
  ] as const;

  function switchSurface() {
    stop();
    generation.current++;
    scene.current?.dispose();
    scene.current = null;
    setStatus('loading');
  }

  function choose(id: string) {
    if (isolated && id !== selection) setIsolated(false);
    focus(id);
    onSelect?.(id);
  }

  function isolate() {
    if (!selection) return;
    remember();
    setIsolated(value => !value);
    focus(selection);
  }

  const items = structures ?? catalog.items;
  const item = items.find(structure => structure.id === selection);
  const fallback = selection?.replace(/[-_]+/g, ' ');
  const selected = item ?? (selection && fallback ? { id: selection, en: fallback, es: fallback } : undefined);

  return <View style={[styles.plate, fill && { flex: 1 }, { backgroundColor: colors.surface, borderColor: colors.line }]}>
    <AnatomyStage onLearn={complete ? () => router.push({ pathname: '/session', params: { lesson: 'heart-orientation' } }) : undefined} fill={fill} onMore={onMore} id={viewerId} compact={compact} ready={status === 'ready'} modelFailed={status === 'failed'} label={label}
      selected={selected} system={catalog.system} items={items} isolated={isolated}
      onOrient={nervous || muscular === 'atlas' ? (view => { remember(); move(orientCamera(pose.current, view)); }) : undefined}
      onChoose={choose} onIsolate={isolate} onModeChange={switchSurface} onLayout={(width, height) => {
        viewport.current = { width: Math.max(1, width), height: Math.max(1, height) };
        render();
      }}
      renderViewport={expanded => <View style={expanded ? styles.fill : { height: compact ? 174 : 340 }} {...panHandlers}>
        <GLView pointerEvents="none" style={styles.fill} onContextCreate={load}
          accessibilityLabel={labels.model} accessibilityValue={{ text: `${reportedZoom}%` }} testID={`${viewerId}-model`} />
        {status === 'ready' && !compact && <Pressable style={styles.fill} accessible={false}
          importantForAccessibility="no" onPress={event => pick(event.nativeEvent.locationX, event.nativeEvent.locationY, event.nativeEvent.timestamp)} />}
        {status !== 'ready' && <View pointerEvents="none" style={styles.message}>
          <Type variant="small">{status === 'loading' ? labels.loading : labels.failed}</Type>
        </View>}
      </View>}
      renderControls={() => <>
        {controls.map(([icon, label, run]) => <Pressable key={icon}
          accessibilityRole="button" accessibilityLabel={label} testID={`heart-${icon}`}
          style={styles.control} onPress={() => { stop(); run(); render(); reportZoom(); }}>
          <Icon name={icon} color={colors.primary} />
        </Pressable>)}
        <Pressable testID="heart-arrow.counterclockwise" accessibilityRole="button"
          accessibilityLabel={es ? 'Vista general' : 'Overview'} style={styles.control} onPress={reset}>
          <Icon name="arrow.counterclockwise" color={colors.primary} />
        </Pressable>
        {!compact && hasPrevious && <Pressable testID="heart-previous-view" accessibilityRole="button"
          accessibilityLabel={es ? 'Vista anterior' : 'Previous view'} style={styles.control} onPress={back}>
          <Icon name="arrow.uturn.backward" color={colors.primary} />
        </Pressable>}
        {selection && <Pressable testID="heart-isolate" accessibilityRole="button" accessibilityLabel={isolated ? labels.all : labels.isolate}
          accessibilityState={{ selected: isolated }} style={styles.control} onPress={isolate}>
          <Icon name={isolated ? 'square.stack.fill' : 'viewfinder'} color={colors.primary} />
        </Pressable>}
      </>} />
  </View>;

}

const styles = StyleSheet.create({
  plate: { borderWidth: 1, borderRadius: 22, overflow: 'hidden' },
  control: { minWidth: 46, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  fill: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 },
  message: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, alignItems: 'center', justifyContent: 'center', padding: 16 },
  hint: { textAlign: 'center', padding: 8 }
});

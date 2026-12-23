import { useAtlasTarget } from '@/features/anatomy/use-atlas-target';
import { useEffect, useMemo, useRef, useState } from 'react';
import { router } from 'expo-router';
import { GLView, type ExpoWebGLRenderingContext } from 'expo-gl';
import { AppState, Pressable, ScrollView, View } from 'react-native';
import { skeletalItems as bones } from '@/content/skeleton-function-notes';
import { useStudy } from '@/core/study-store';
import { Button, Card, Header, Icon, Page, Row, Type } from '@/shared/ui';
import { kneeBones, maxKneeFlexion, type AtlasPose } from './atlas-motion';
import { cameraZoom, orientCamera, type CameraPose } from '@/features/study/model/camera';
import { AnatomyStage, useAnatomyLabel } from '@/features/study/model/anatomy-stage';
import { useCamera } from '@/features/study/model/use-camera';
import { createAtlasScene, type AtlasView } from './atlas-scene';

const regions = {
  all: { es: 'Completo', en: 'Whole skeleton' }, head: { es: 'Cráneo y cuello', en: 'Skull and neck' },
  spine: { es: 'Columna', en: 'Spine' }, thorax: { es: 'Tórax', en: 'Thorax' },
  pelvis: { es: 'Pelvis', en: 'Pelvis' }, arm: { es: 'Brazos', en: 'Arms' },
  hand: { es: 'Manos', en: 'Hands' }, leg: { es: 'Piernas', en: 'Legs' }, foot: { es: 'Pies', en: 'Feet' }
};
type Region = keyof typeof regions;
const allBones = new Set(bones.map(bone => bone.id));
const kneeSet = new Set(kneeBones);
const initialPose = (knee: boolean): AtlasPose => ({ zoom: 1, yaw: knee ? -Math.PI * 0.43 : 0, pitch: 0 });
const source = 'BodyParts3D, © The Database Center for Life Science · CC BY 4.0';

export function AtlasScreen() {
  const { target: initialTarget } = useAtlasTarget('/skeleton-atlas');
  const { preferences, dark, colors, t } = useStudy();
  const locale = preferences.locale;
  const es = locale === 'es';
  const [region, setRegion] = useState<Region>('all');
  const [target, setTarget] = useState<string | undefined>(initialTarget);
  const [isolated, setIsolated] = useState(false);
  const [knee, setKnee] = useState(false);
  const [angle, setAngle] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading');
  const [attempt, setAttempt] = useState(0);
  const scene = useRef<Awaited<ReturnType<typeof createAtlasScene>> | null>(null);
  const generation = useRef(0);
  const label = useAnatomyLabel();
  const { viewport, pose, stop, move, reportZoom, reportedZoom, panHandlers } = useCamera(initialPose(false), render);
  const previous = useRef<{ pose: CameraPose; target?: string; isolated: boolean; region: Region } | undefined>(undefined);
  const [hasPrevious, setHasPrevious] = useState(false);
  const lastTap = useRef<{ x: number; y: number; at: number; id?: string } | undefined>(undefined);
  const barWidth = useRef(0);
  const selected = bones.find(bone => bone.id === target);
  const regionBones = useMemo(() => region === 'all' ? bones : bones.filter(bone => bone.region === region), [region]);
  const visible = useMemo(() => {
    if (isolated && target) return new Set([target]);
    if (knee) return kneeSet;
    return region === 'all' ? allBones : new Set(regionBones.map(bone => bone.id));
  }, [isolated, target, knee, region, regionBones]);
  const view = useRef<AtlasView>({ pose: pose.current, visible, dark });
  function render() {
    const snapshot = { ...view.current, pose: pose.current };
    scene.current?.draw(snapshot);
    if (snapshot.selected) label.update(scene.current?.project(snapshot, snapshot.selected));
  }

  function switchSurface() {
    stop();
    generation.current++;
    scene.current?.dispose();
    scene.current = null;
    setStatus('loading');
  }

  function isolate() {
    if (!selected || knee) return;
    remember();
    setIsolated(value => !value);
    choose(selected.id);
  }

  useEffect(() => {
    view.current = { pose: pose.current, visible, dark, selected: target, flexion: knee ? angle : undefined };
    render();
  }, [visible, dark, target, angle, knee]);

  useEffect(() => () => {
    generation.current++;
    scene.current?.dispose();
    scene.current = null;
  }, []);

  useEffect(() => {
    if (!playing) return;
    const start = performance.now();
    let frame = 0;
    let last = -1;
    function step(now: number) {
      const next = Math.round((1 - Math.cos((now - start) / 430)) * maxKneeFlexion / 2);
      if (next !== last) { last = next; setAngle(next); }
      frame = requestAnimationFrame(step);
    }
    frame = requestAnimationFrame(step);
    const subscription = AppState.addEventListener('change', state => { if (state !== 'active') setPlaying(false); });
    return () => { cancelAnimationFrame(frame); subscription.remove(); };
  }, [playing]);

  async function load(gl: ExpoWebGLRenderingContext) {
    const request = ++generation.current;
    try {
      const next = await createAtlasScene(gl);
      if (request !== generation.current) { next.dispose(); return; }
      scene.current?.dispose();
      scene.current = next;
      pose.current.frame ??= next.framing(view.current, view.current.selected) ?? next.framing(view.current);
      render();
      setStatus('ready');
    } catch {
      if (generation.current === request) setStatus('failed');
    }
  }

  function remember() {
    previous.current = { pose: { ...pose.current }, target, isolated, region };
    setHasPrevious(true);
  }

  function choose(id: string) {
    const selectedView = { ...view.current, visible: knee ? kneeSet : region === 'all' ? allBones : new Set(regionBones.map(bone => bone.id)) };
    const frame = scene.current?.framing(selectedView, id);
    if (target !== id) remember();
    if (isolated && target !== id) setIsolated(false);
    setTarget(id);
    if (frame) move({ ...pose.current, frame, zoom: 1, offset: [0, 0] });
  }

  function overview() {
    remember();
    setTarget(undefined);
    setIsolated(false);
    const next = { ...view.current, visible: knee ? kneeSet : region === 'all' ? allBones : new Set(regionBones.map(bone => bone.id)) };
    move({ ...initialPose(knee), frame: scene.current?.framing(next) });
  }

  function back() {
    const saved = previous.current;
    if (!saved) return;
    previous.current = undefined;
    setHasPrevious(false);
    setRegion(saved.region);
    setTarget(saved.target);
    setIsolated(saved.isolated);
    move(saved.pose);
  }

  function openRegion(next: Region) {
    if (next === region) { overview(); return; }
    remember();
    setRegion(next);
    setTarget(undefined);
    setIsolated(false);
    const visible = next === 'all' ? allBones : new Set(bones.filter(bone => bone.region === next).map(bone => bone.id));
    move({ ...pose.current, frame: scene.current?.framing({ ...view.current, visible }), zoom: 1, offset: [0, 0] });
  }

  function changeMode(next: boolean) {
    setKnee(next);
    setPlaying(false);
    setAngle(0);
    setTarget(undefined);
    setIsolated(false);
    previous.current = undefined;
    setHasPrevious(false);
    const visible = next ? kneeSet : region === 'all' ? allBones : new Set(regionBones.map(bone => bone.id));
    move({ ...initialPose(next), frame: scene.current?.framing({ ...view.current, visible, flexion: next ? 0 : undefined }) });
  }

  function moveKnee(value: number) {
    setPlaying(false);
    setAngle(Math.max(0, Math.min(maxKneeFlexion, value)));
  }

  const controls = [
    ['arrow.left', es ? 'Girar a la izquierda' : 'Rotate left', () => { pose.current.yaw -= Math.PI / 8; }],
    ['arrow.right', es ? 'Girar a la derecha' : 'Rotate right', () => { pose.current.yaw += Math.PI / 8; }],
    ['minus', es ? 'Alejar' : 'Zoom out', () => { pose.current.zoom = cameraZoom(pose.current.zoom / 1.22); }],
    ['plus', es ? 'Acercar' : 'Zoom in', () => { pose.current.zoom = cameraZoom(pose.current.zoom * 1.22); }],
    ['arrow.counterclockwise', es ? 'Vista general' : 'Overview', overview]
  ] as const;

  return <Page fixed={!knee} footer={<Button label={t.back} onPress={() => router.back()} secondary testID="skeleton-back" />}>
    <Header title={knee ? (es ? 'Rodilla derecha' : 'Right knee') : (es ? 'Esqueleto 3D' : '3D skeleton')} />
    <Row title={knee ? (es ? 'Volver al esqueleto' : 'Back to skeleton') : (es ? 'Simular la rodilla' : 'Simulate the knee')}
      icon="figure.walk" onPress={() => changeMode(!knee)} testID="skeleton-knee-toggle" />
    {!knee && <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled"
      style={{ flexGrow: 0, flexShrink: 0 }}
      contentContainerStyle={{ gap: 8 }}>
      {(Object.keys(regions) as Region[]).map(id => <Pressable key={id} onPress={() => openRegion(id)}
        accessibilityRole="button" accessibilityState={{ selected: id === region }} testID={`skeleton-region-${id}`}
        style={{ paddingHorizontal: 13, paddingVertical: 6, minHeight: 44, justifyContent: 'center', borderWidth: 1, borderRadius: 22,
          borderColor: id === region ? colors.primary : colors.line, backgroundColor: colors.surface }}>
        <Type variant="small">{regions[id][locale]}</Type>
      </Pressable>)}
    </ScrollView>}
    <View style={{ flex: knee ? undefined : 1, borderWidth: 1, borderColor: colors.line, borderRadius: 22, overflow: 'hidden', backgroundColor: colors.surface }}>
      <AnatomyStage onLearn={() => router.push({ pathname: '/session', params: { lesson: 'skeletal-orientation' } })} fill={!knee} id="skeleton" ready={status === 'ready'} modelFailed={status === 'failed'} selected={selected} label={label}
        system={{ en: 'Skeletal system', es: 'Sistema esquelético' }}
        items={(knee ? bones.filter(bone => kneeSet.has(bone.id)) : regionBones)
          .map(bone => ({ ...bone, group: regions[bone.region as Region] }))}
        onOrient={view => { remember(); move(orientCamera(pose.current, view)); }}
        isolated={isolated} onIsolate={isolate} onModeChange={switchSurface} onChoose={choose}
        onLayout={(width, height) => {
          viewport.current = { width: Math.max(1, width), height: Math.max(1, height) };
          render();
        }}
        renderViewport={expanded => <View style={expanded ? { position: 'absolute', inset: 0 } : { height: 355 }} {...panHandlers}>
        <GLView pointerEvents="none" key={attempt} style={{ position: 'absolute', inset: 0 }} onContextCreate={load}
          accessibilityLabel={knee ? (es ? 'Modelo 3D de la rodilla' : '3D knee model') : (es ? 'Modelo del esqueleto' : 'Skeleton model')}
          testID="skeleton-model" accessibilityValue={{ text: `${reportedZoom}%` }} />
        <Pressable accessible={false} importantForAccessibility="no" style={{ position: 'absolute', inset: 0 }}
          onPress={event => {
            const { locationX, locationY } = event.nativeEvent;
            if (locationX < 0 || locationY < 0 || locationX >= viewport.current.width || locationY >= viewport.current.height) return;
            const now = event.nativeEvent.timestamp;
            const last = lastTap.current;
            if (last && now - last.at < 300 && Math.hypot(last.x - locationX, last.y - locationY) < 25) {
              lastTap.current = undefined;
              const selectedId = last.id ?? target;
              if (selectedId) { choose(selectedId); return; }
            }
            const id = scene.current?.pick(locationX / viewport.current.width, locationY / viewport.current.height,
              { ...view.current, pose: pose.current });
            lastTap.current = { x: locationX, y: locationY, at: now, id };
            if (id) choose(id);
          }} />
        {status !== 'ready' && <View pointerEvents="box-none"
          style={{ position: 'absolute', inset: 0, alignItems: 'center', justifyContent: 'center', gap: 8, padding: 16 }}>
          {status === 'loading' ? <Type>{es ? 'Cargando modelo 3D…' : 'Loading 3D model…'}</Type> : <>
            <Type accessibilityRole="alert">{es ? 'El modelo 3D no pudo abrirse.' : 'The 3D model could not open.'}</Type>
            <Button label={t.retry} testID="skeleton-retry" onPress={() => {
              setStatus('loading');
              setAttempt(value => value + 1);
            }} />
          </>}
        </View>}
      </View>}
      renderControls={() => <>
        {controls.map(([icon, title, run]) => <Pressable key={icon} accessibilityRole="button" accessibilityLabel={title}
          onPress={() => { stop(); run(); render(); reportZoom(); }} testID={`skeleton-${icon}`}
          style={{ minWidth: 48, minHeight: 48, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name={icon} color={colors.primary} />
        </Pressable>)}
        {hasPrevious && <Pressable accessibilityRole="button" accessibilityLabel={es ? 'Vista anterior' : 'Previous view'}
          onPress={back} testID="skeleton-previous-view"
          style={{ minWidth: 48, minHeight: 48, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="arrow.uturn.backward" color={colors.primary} />
        </Pressable>}
        {!knee && selected && <Pressable accessibilityRole="button" testID="skeleton-isolate"
          accessibilityLabel={isolated ? (es ? 'Mostrar la región' : 'Show region') : (es ? 'Aislar hueso' : 'Isolate bone')}
          accessibilityState={{ selected: isolated }}
          onPress={isolate}
          style={{ minWidth: 48, minHeight: 48, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name={isolated ? 'square.stack.fill' : 'viewfinder'} color={colors.primary} />
        </Pressable>}
      </>} />
    </View>
    {knee && <Card>
      <Type variant="heading" accessibilityLiveRegion={playing ? 'none' : 'polite'} testID="knee-angle">
        {es ? 'Flexión' : 'Flexion'} · {angle}°
      </Type>
      <Pressable style={{ minHeight: 44, justifyContent: 'center' }} accessibilityRole="adjustable"
        accessibilityLabel={es ? 'Ángulo de la rodilla' : 'Knee angle'}
        accessibilityValue={{ min: 0, max: maxKneeFlexion, now: angle }}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={event => moveKnee(angle + (event.nativeEvent.actionName === 'increment' ? 10 : -10))}
        onPress={event => {
          // The press fraction uses the measured bar and works without a gesture dependency.
          if (barWidth.current > 0) moveKnee(Math.round(event.nativeEvent.locationX / barWidth.current * maxKneeFlexion));
        }}
        onLayout={event => { barWidth.current = event.nativeEvent.layout.width; }} testID="knee-slider">
        <View pointerEvents="none" style={{ height: 6, borderRadius: 3, backgroundColor: colors.line }}>
          <View style={{ height: 6, borderRadius: 3, width: `${100 * angle / maxKneeFlexion}%`, backgroundColor: colors.primary }} />
        </View>
      </Pressable>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        <Button label={es ? 'Extender' : 'Extend'} onPress={() => moveKnee(0)} testID="knee-extend" secondary />
        <Button label={es ? 'Flexionar' : 'Flex'} onPress={() => moveKnee(90)} testID="knee-flex" secondary />
        <Button label={playing ? (es ? 'Pausar' : 'Pause') : (es ? 'Animar' : 'Animate')} onPress={() => setPlaying(value => !value)} testID="knee-play" />
      </View>
      <Type variant="small" tone="muted">{es
        ? 'Modelo didáctico. El fémur permanece fijo; la tibia y el peroné giran y la rótula se desliza de forma aproximada.'
        : 'Teaching model. The femur stays fixed; the tibia and fibula rotate and the patella glides approximately.'}</Type>
    </Card>}
    <Type variant="small" tone="muted">{source}</Type>
    <Type variant="small" tone="muted">Z-Anatomy · CC BY-SA 4.0 · BodyParts3D, DBCLS · CC BY-SA 2.1 Japan</Type>
  </Page>;
}

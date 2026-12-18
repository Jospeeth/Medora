import { useRef, useState } from 'react';
import { PanResponder, Pressable, View } from 'react-native';
import { alanineConformer } from '@/content/amino-acids';
import { useStudy } from '@/core/study-store';
import { Icon, Type, type IconName } from '@/shared/ui';

const elements = {
  C: { color: '#333B4B', light: '#647086', radius: 13, en: 'Carbon', es: 'Carbono' },
  H: { color: '#A4B4CD', light: '#F6F9FF', radius: 8, en: 'Hydrogen', es: 'Hidrógeno' },
  N: { color: '#254FC7', light: '#7CA4FF', radius: 14, en: 'Nitrogen', es: 'Nitrógeno' },
  O: { color: '#B82F46', light: '#FE8091', radius: 14, en: 'Oxygen', es: 'Oxígeno' }
} as const;
type Element = keyof typeof elements;
const initial = { yaw: 0.25, pitch: -0.12, zoom: 1 };
const atoms = alanineConformer.atoms.map(atom => ({ ...atom, element: atom.element as Element }));
const center = [0, 1, 2].map(axis => atoms.reduce((sum, atom) => sum + atom.xyz[axis], 0) / atoms.length);
const modelAtoms = atoms.map(atom => ({ ...atom, xyz: atom.xyz.map((value, axis) => value - center[axis]) }));
const extent = Math.max(...modelAtoms.map(atom => Math.hypot(...atom.xyz)));

export function AlanineViewer() {
  const { colors, preferences } = useStudy();
  const en = preferences.locale === 'en';
  const [pose, setPose] = useState(initial);
  const [width, setWidth] = useState(0);
  const [selected, setSelected] = useState<number>();
  const current = useRef(pose);
  const start = useRef(pose);
  current.current = pose;

  const pan = useRef(PanResponder.create({
    onMoveShouldSetPanResponder: (_, event) => Math.abs(event.dx) > 5 && Math.abs(event.dx) >= Math.abs(event.dy),
    onPanResponderGrant: () => { start.current = current.current; },
    onPanResponderMove: (_, event) => setPose({
      ...start.current, yaw: start.current.yaw + event.dx / 85,
      pitch: Math.max(-1.5, Math.min(1.5, start.current.pitch + event.dy / 85))
    })
  })).current;

  const height = 248;
  const scale = Math.min(width, height) * 0.32 / extent * pose.zoom;
  const cy = Math.cos(pose.yaw), sy = Math.sin(pose.yaw);
  const cp = Math.cos(pose.pitch), sp = Math.sin(pose.pitch);
  const locations = modelAtoms.map(({ xyz: [x, y, z], element }) => {
    const rx = x * cy + z * sy;
    const rz = -x * sy + z * cy;
    const depth = y * sp + rz * cp;
    const perspective = 9 / (9 - depth);
    return {
      x: width / 2 + rx * scale * perspective,
      y: height / 2 - (y * cp - rz * sp) * scale * perspective,
      depth, radius: elements[element].radius * perspective * Math.sqrt(pose.zoom), element
    };
  });

  const pieces = [
    ...locations.map((atom, index) => ({ kind: 'atom' as const, depth: atom.depth, index })),
    ...alanineConformer.bonds.map((bond, index) => ({
      kind: 'bond' as const, depth: (locations[bond.a].depth + locations[bond.b].depth) / 2, index
    }))
  ].sort((a, b) => a.depth - b.depth);

  const controls: [IconName, string, () => void][] = [
    ['arrow.left', en ? 'Rotate left' : 'Girar a la izquierda', () => setPose(value => ({ ...value, yaw: value.yaw - 0.5 }))],
    ['arrow.right', en ? 'Rotate right' : 'Girar a la derecha', () => setPose(value => ({ ...value, yaw: value.yaw + 0.5 }))],
    ['arrow.up', en ? 'Tilt up' : 'Inclinar hacia arriba', () => setPose(value => ({ ...value, pitch: Math.max(-1.5, value.pitch - 0.35) }))],
    ['minus', en ? 'Zoom out' : 'Alejar', () => setPose(value => ({ ...value, zoom: Math.max(0.7, value.zoom - 0.15) }))],
    ['plus', en ? 'Zoom in' : 'Acercar', () => setPose(value => ({ ...value, zoom: Math.min(1.6, value.zoom + 0.15) }))],
    ['arrow.counterclockwise', en ? 'Reset view' : 'Restablecer vista', () => { setPose(initial); setSelected(undefined); }]
  ];
  return <View style={{ borderWidth: 1, borderColor: colors.line, borderRadius: 22, overflow: 'hidden', backgroundColor: colors.surface }}>
    <View onLayout={event => setWidth(event.nativeEvent.layout.width)} {...pan.panHandlers}
      style={{ height, backgroundColor: colors.tint, overflow: 'hidden' }} testID="alanine-model">
      {width > 0 && pieces.map(piece => {
        if (piece.kind === 'atom') {
          const atom = locations[piece.index];
          const palette = elements[atom.element];
          return <Pressable key={`atom-${piece.index}`} accessibilityRole="button"
            accessibilityLabel={`${palette[preferences.locale]} ${piece.index + 1}`}
            accessibilityState={{ selected: selected === piece.index }} onPress={() => setSelected(piece.index)}
            style={{ position: 'absolute', left: atom.x - atom.radius, top: atom.y - atom.radius, width: atom.radius * 2,
              height: atom.radius * 2, borderRadius: atom.radius, backgroundColor: palette.color,
              borderColor: selected === piece.index ? colors.primary : palette.light, borderWidth: selected === piece.index ? 3 : 1 }}>
            <View pointerEvents="none" style={{ position: 'absolute', top: 2, left: 3, width: atom.radius * 0.9,
              height: atom.radius * 0.75, borderRadius: atom.radius, backgroundColor: palette.light, opacity: 0.8 }} />
          </Pressable>;
        }
        const bond = alanineConformer.bonds[piece.index];
        const a = locations[bond.a], b = locations[bond.b];
        const dx = b.x - a.x, dy = b.y - a.y;
        const length = Math.hypot(dx, dy);
        if (length < 1) return null;
        return <View key={`bond-${piece.index}`} pointerEvents="none" style={{
          position: 'absolute', left: (a.x + b.x - length) / 2, top: (a.y + b.y) / 2 - 3,
          width: length, height: 6, transform: [{ rotate: `${Math.atan2(dy, dx)}rad` }]
        }}>
          {(bond.order === 2 ? [0, 4] : [2]).map(top => <View key={top}
            style={{ position: 'absolute', height: bond.order === 2 ? 2 : 3, left: 0, right: 0, top, backgroundColor: colors.muted }} />)}
        </View>;
      })}
    </View>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' }}>
      {controls.map(([icon, label, action]) => <Pressable accessibilityRole="button" accessibilityLabel={label}
        key={icon} testID={`molecule-${icon}`} onPress={action}
        style={{ minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={icon} color={colors.primary} />
      </Pressable>)}
    </View>
    <Type variant="small" tone="muted" style={{ textAlign: 'center', padding: 10 }}>
      {selected === undefined ? (en ? 'C carbon · H hydrogen · N nitrogen · O oxygen' : 'C carbono · H hidrógeno · N nitrógeno · O oxígeno')
        : `${elements[modelAtoms[selected].element][preferences.locale]} · ${modelAtoms[selected].element}`}
    </Type>
  </View>;
}

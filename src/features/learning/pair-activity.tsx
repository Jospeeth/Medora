import { useRef, useState } from 'react';
import { PanResponder, StyleSheet, View, type LayoutRectangle } from 'react-native';
import { Icon, Row, Type, vertical } from '@/shared/ui';
import { useStudy } from '@/core/study-store';
import type { Activity } from './engine';

type Pairs = Extract<Activity, { items: unknown }>;

export function PairActivity({ activity, pairs, change, disabled, locale }: {
  activity: Pairs; pairs: Record<string, string>; change: (pairs: Record<string, string>) => void;
  disabled: boolean; locale: 'en' | 'es';
}) {
  const [selected, select] = useState<string>();
  const [drag, setDrag] = useState<{ id: string; x: number; y: number }>();
  const items = useRef<Record<string, LayoutRectangle>>({});
  const targets = useRef<Record<string, LayoutRectangle>>({});
  const { colors } = useStudy();
  const es = locale === 'es';

  function assign(item: string, target: string) {
    change({ ...pairs, [item]: target });
    select(undefined);
  }

  return <View style={vertical}>
    <Type>{activity.kind === 'drag'
      ? (es ? 'Arrastra un elemento o selecciónalo y luego elige un destino.' : 'Drag an item or select it and then choose a target.')
      : (es ? 'Selecciona un elemento y elige su pareja.' : 'Select an item and choose its match.')}</Type>
    {activity.items.map(item => {
      const pair = activity.targets.find(target => target.id === pairs[item.id]);
      const moving = drag?.id === item.id ? drag : undefined;
      const gesture = activity.kind === 'drag' && !disabled ? PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderMove: (_, state) => setDrag({ id: item.id, x: state.dx, y: state.dy }),
        onPanResponderTerminationRequest: () => false,
        onPanResponderTerminate: () => setDrag(undefined),
        onPanResponderRelease: (_, state) => {
          setDrag(undefined);
          const source = items.current[item.id];
          if (!source) return;
          const x = source.x + source.width - 22 + state.dx;
          const y = source.y + source.height / 2 + state.dy;
          const target = activity.targets.find(entry => {
            const frame = targets.current[entry.id];
            return frame && x >= frame.x && x <= frame.x + frame.width && y >= frame.y && y <= frame.y + frame.height;
          });
          if (target) assign(item.id, target.id);
        }
      }) : undefined;
      return <View key={item.id}
        onLayout={event => { items.current[item.id] = event.nativeEvent.layout; }}
        style={[styles.item, moving && { zIndex: 1, opacity: 0.85, transform: [{ translateX: moving.x }, { translateY: moving.y }] }]}>
        <View style={styles.label}>
          <Row title={item.label[locale]} subtitle={pair?.label[locale]} selected={selected === item.id}
            disabled={disabled} onPress={() => select(item.id)} />
        </View>
        {gesture && <View {...gesture.panHandlers} accessible={false} accessibilityElementsHidden
          style={styles.handle}><Icon name="line.3.horizontal" color={colors.primary} /></View>}
      </View>;
    })}
    {activity.targets.map(target => <View key={target.id}
      onLayout={event => { targets.current[target.id] = event.nativeEvent.layout; }}>
      <Row title={target.label[locale]} disabled={!selected || disabled}
        onPress={() => { if (selected) assign(selected, target.id); }} />
    </View>)}
  </View>;
}

const styles = StyleSheet.create({
  item: { flexDirection: 'row', alignItems: 'stretch' },
  label: { flex: 1 },
  handle: { width: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' }
});

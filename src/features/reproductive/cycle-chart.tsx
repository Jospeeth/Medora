import { useState } from 'react';
import { View } from 'react-native';
import { useStudy } from '@/core/study-store';
import { Type } from '@/shared/ui';
import { cycleTraces, lastCycleDay, type cycleAt } from './cycle';

const graphHeight = 108;

export function CycleChart({ frame }: { frame: ReturnType<typeof cycleAt> }) {
  const { colors, preferences } = useStudy();
  const es = preferences.locale === 'es';
  const [width, setWidth] = useState(0);
  const series = [
    { name: es ? 'Estradiol' : 'Estradiol', trace: cycleTraces.estradiol, level: frame.estradiol, color: colors.primary },
    { name: 'LH', trace: cycleTraces.lh, level: frame.lh, color: '#D37920' },
    { name: es ? 'Progesterona' : 'Progesterone', trace: cycleTraces.progesterone, level: frame.progesterone, color: '#239872' },
    { name: 'FSH', trace: cycleTraces.fsh, level: frame.fsh, color: '#C85885' }
  ];
  const x = (day: number) => 4 + (day - 1) / (lastCycleDay - 1) * Math.max(0, width - 8);
  const y = (level: number) => graphHeight - 4 - level / 100 * (graphHeight - 8);
  return <>
    <Type variant="small" tone="muted">{es ? 'Curvas hormonales ilustrativas · escala relativa por hormona'
      : 'Illustrative hormone curves · relative scale for each hormone'}</Type>
    <View accessible accessibilityRole="image" accessibilityLabel={es ? 'Curvas hormonales del ciclo' : 'Cycle hormone curves'}
      onLayout={event => setWidth(event.nativeEvent.layout.width)}
      style={{ height: graphHeight, borderRadius: 8, backgroundColor: colors.canvas, overflow: 'hidden' }}>
      {width > 0 && series.map(item => item.trace.slice(1).map(([toX, toY], index) => {
        const [fromX, fromY] = item.trace[index];
        const ax = x(fromX), bx = x(toX), ay = y(fromY), by = y(toY);
        const distance = Math.hypot(bx - ax, by - ay);
        return <View key={`${item.name}-${index}`} style={{ position: 'absolute', left: (ax + bx - distance) / 2,
          top: (ay + by) / 2, backgroundColor: item.color, width: distance, height: 2,
          transform: [{ rotate: `${Math.atan2(by - ay, bx - ax)}rad` }] }} />;
      }))}
      {width > 0 && <View style={{ position: 'absolute', left: x(frame.day), top: 0, bottom: 0, width: 1, backgroundColor: colors.muted }} />}
    </View>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
      {series.map(item => <View key={item.name} style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
        <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: item.color }} />
        <Type variant="small">{item.name} · {Math.round(item.level)}</Type>
      </View>)}
    </View>
  </>;
}

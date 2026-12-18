import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { useStudy } from '@/core/study-store';
import { Type } from '@/shared/ui';
import type { Cycle } from './cycle';

type Trace = { points: readonly (readonly [number, number])[]; color: string; dashed?: boolean };

export function CyclePlot({ cycle, time, name, unit, ticks, traces, seek, testID }: {
  cycle: Cycle; time: number; name: string; unit: string; ticks: readonly number[];
  traces: readonly Trace[]; seek?: (seconds: number) => void; testID: string;
}) {
  const { colors, preferences } = useStudy();
  const [width, setWidth] = useState(0);
  const left = 35, top = 9, height = 108;
  const inner = Math.max(0, width - left - 12);
  const x = (time: number) => left + inner * time / cycle.duration;
  const y = (value: number) => top + height * (1 - value / ticks[0]);
  const timeValue = new Intl.NumberFormat(preferences.locale, { maximumFractionDigits: 2 });
  return <View style={{ gap: 4 }}>
    <Type variant="heading">{name} · {unit}</Type>
    <Pressable accessible={false} testID={testID} onLayout={event => setWidth(event.nativeEvent.layout.width)}
      onPress={seek ? event => { if (inner > 0) seek((event.nativeEvent.locationX - left) / inner * cycle.duration); } : undefined}
      style={{ height: height + 38 }}>
      <View pointerEvents="none" style={{ flex: 1 }} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
        {ticks.map(value => <View key={value} style={{ position: 'absolute', width: '100%', top: y(value) }}>
          <View style={{ marginLeft: left, marginRight: 12, height: 1, backgroundColor: colors.line }} />
          <Type variant="small" tone="muted" style={{ position: 'absolute', left: 0, top: -9, fontSize: 11 }}>{value}</Type>
        </View>)}
        {width > 0 && <>
          {cycle.events.slice(1).map(event => <View key={event} style={{
            position: 'absolute', left: x(event), top, width: 1, height, backgroundColor: colors.line
          }} />)}
          {traces.flatMap((trace, traceIndex) => trace.points.slice(1).flatMap(([end, value], index) => {
            const [start, previous] = trace.points[index];
            const dx = x(end) - x(start), dy = y(value) - y(previous);
            const length = Math.hypot(dx, dy);
            const steps = trace.dashed ? Math.max(1, Math.round(length / 10)) : 1;
            return Array.from({ length: steps }, (_, piece) => {
              const fraction = (piece + (trace.dashed ? 0.32 : 0.5)) / steps;
              const strokeLength = trace.dashed ? length / steps * 0.64 : length + 1;
              return <View key={`${traceIndex}-${index}-${piece}`} style={{
                position: 'absolute', width: strokeLength, height: 2.5, borderRadius: 2,
                left: x(start) + dx * fraction - strokeLength / 2, top: y(previous) + dy * fraction - 1.25,
                backgroundColor: trace.color, transform: [{ rotate: `${Math.atan2(dy, dx)}rad` }]
              }} />;
            });
          }))}
          <View style={{ position: 'absolute', left: x(time), top, width: 1.5, height, backgroundColor: colors.text }} />
          <Type variant="small" tone="muted" style={{ position: 'absolute', left, top: top + height + 6 }}>0 s</Type>
          <Type variant="small" tone="muted" style={{ position: 'absolute', right: 11, top: top + height + 6 }}>
            {timeValue.format(cycle.duration)} s
          </Type>
        </>}
      </View>
    </Pressable>
  </View>;
}

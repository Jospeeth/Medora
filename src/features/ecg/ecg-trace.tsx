import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { ecgPoints, stripMs, voltageAt } from '@/content/ecg';
import { useStudy } from '@/core/study-store';
import { Type } from '@/shared/ui';

export function EcgTrace({ mark, cursor, seek, points = ecgPoints, duration = stripMs, divisions = 40, label: customLabel }: {
  mark?: { start: number; end: number };
  cursor?: number;
  seek?: (ms: number) => void;
  points?: readonly (readonly [number, number])[];
  duration?: number;
  divisions?: number;
  label?: string;
}) {
  const { colors, preferences, dark } = useStudy();
  const [width, setWidth] = useState(0);
  const height = 145;
  const inset = 8;
  const plotWidth = Math.max(0, width - inset * 2);
  const x = (ms: number) => inset + plotWidth * ms / duration;
  const y = (mv: number) => 109 - mv * 75;
  const grid = dark ? '#4C3548' : '#F0D6DE';
  const majorGrid = dark ? '#785367' : '#D8A5B5';
  const amplitude = new Intl.NumberFormat(preferences.locale).format(0.1);
  const label = customLabel ?? (preferences.locale === 'es' ? 'Trazado ECG con región resaltada' : 'ECG trace with highlighted region');

  return <View style={{ borderRadius: 16, borderWidth: 1, borderColor: colors.line, overflow: 'hidden', backgroundColor: colors.surface }}>
    <Pressable testID="ecg-plot" accessibilityRole={seek ? 'adjustable' : 'image'} accessibilityLabel={label}
      accessibilityValue={seek ? { min: 0, max: duration, now: cursor ?? 0, text: `${cursor ?? 0} ms` } : undefined}
      accessibilityActions={seek ? [{ name: 'increment' }, { name: 'decrement' }] : undefined}
      onAccessibilityAction={event => seek?.((cursor ?? 0) + (event.nativeEvent.actionName === 'increment' ? 40 : -40))}
      onLayout={event => setWidth(event.nativeEvent.layout.width)}
      onPress={event => { if (plotWidth > 0) seek?.(Math.round((event.nativeEvent.locationX - inset) * duration / plotWidth)); }}
      style={{ height }}>
      {width > 0 && <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={{ flex: 1 }}>
        {Array.from({ length: divisions + 1 }, (_, index) => <View key={`x${index}`} style={{
          position: 'absolute', left: x(index * duration / divisions), top: 0, bottom: 0, width: 1, backgroundColor: index % 5 ? grid : majorGrid
        }} />)}
        {Array.from({ length: 19 }, (_, index) => <View key={`y${index}`} style={{
          position: 'absolute', left: inset, right: inset, top: y((index - 4) / 10), height: 1,
          backgroundColor: (index - 4) % 5 ? grid : majorGrid
        }} />)}
        {mark && <View style={{ position: 'absolute', left: x(mark.start), width: x(mark.end) - x(mark.start), top: 0, bottom: 0,
          backgroundColor: colors.primary, opacity: 0.2 }} />}
        {points.slice(1).map(([end, voltage], index) => {
          const [start, previous] = points[index];
          const dx = x(end) - x(start), dy = y(voltage) - y(previous);
          const length = Math.hypot(dx, dy);
          return <View key={end} style={{ position: 'absolute', borderRadius: 2, height: 2.5, width: length + 1,
            left: (x(end) + x(start) - length) / 2, top: (y(voltage) + y(previous)) / 2 - 1.25,
            backgroundColor: colors.text, transform: [{ rotate: `${Math.atan2(dy, dx)}rad` }] }} />;
        })}
        {cursor !== undefined && <>
          <View style={{ position: 'absolute', left: x(cursor), top: 0, bottom: 0, width: 1.5, backgroundColor: colors.primary }} />
          <View style={{ position: 'absolute', left: x(cursor) - 4, top: y(voltageAt(cursor, points)) - 4,
            width: 8, height: 8, borderRadius: 4, backgroundColor: colors.primary }} />
        </>}
      </View>}
    </Pressable>
    <Type variant="small" tone="muted" style={{ padding: 9 }}>0–{duration} ms · {duration / divisions} ms × {amplitude} mV</Type>
  </View>;
}

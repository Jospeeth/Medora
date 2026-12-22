import { useState } from 'react';
import { View } from 'react-native';
import { useStudy } from '@/core/study-store';
import { Type } from '@/shared/ui';
import { nodePositions, trace, type ImpulseFrame } from './impulse';

const graphHeight = 110;
const plotY = (voltage: number) => (42 - voltage) / 128 * graphHeight;

export function ImpulseDiagram({ frame, time, myelinated }: { frame: ImpulseFrame; time: number; myelinated: boolean }) {
  const { colors, preferences } = useStudy();
  const es = preferences.locale === 'es';
  const [width, setWidth] = useState(0);
  const axonEnd = 76;
  const impulseX = 6 + (axonEnd - 6) * (myelinated ? nodePositions[frame.node] : frame.conduction);
  const synapse = frame.phase === 4;
  const phaseVoltage = frame.phase < 3;
  const traceWidth = Math.max(0, width - 14);

  return <View style={{ gap: 8 }}>
    <Type variant="small" tone="muted">{es ? 'Esquema ampliado de dos neuronas' : 'Magnified two-neuron schematic'}</Type>
    <View accessible accessibilityRole="image" accessibilityLabel={synapse
      ? (es ? 'Neurotransmisores entre la terminal y los receptores' : 'Neurotransmitters between the terminal and receptors')
      : (es ? 'Impulso a lo largo del axón' : 'Impulse along the axon')}
      testID="nervous-diagram" style={{ height: 92, borderRadius: 12, backgroundColor: colors.canvas, justifyContent: 'center' }}>
      <View style={{ position: 'absolute', left: '6%', width: '70%', height: 5, backgroundColor: colors.primary, borderRadius: 3 }} />
      {myelinated && nodePositions.slice(0, -1).map(start => <View key={start} style={{
        position: 'absolute', left: `${8 + start * 70}%`, width: '14%', height: 17,
        borderWidth: 1, borderColor: colors.muted, borderRadius: 9, backgroundColor: colors.surface
      }} />)}
      <View style={{ position: 'absolute', left: '2%', height: 30, width: 30, borderRadius: 15, backgroundColor: colors.primary }} />
      <View style={{ position: 'absolute', left: '74%', height: 29, width: '6%', borderRadius: 12, backgroundColor: colors.primary }} />
      <View style={{ position: 'absolute', left: '91%', height: 48, width: '6%', borderRadius: 12, backgroundColor: colors.primary,
        opacity: synapse && frame.synapse > .75 ? 1 : .55 }} />
      {!synapse && frame.phase !== 0 && <View style={{ position: 'absolute', left: `${impulseX}%`, height: 12, width: 12,
        marginLeft: -6, borderRadius: 6, backgroundColor: '#EF9F20' }} />}
      {synapse && [0, 1, 2].map(i => <View key={i} style={{ position: 'absolute',
        left: `${80 + 11 * Math.max(0, Math.min(1, frame.synapse * 1.45 - i * .18))}%`,
        top: 30 + i * 12, height: 7, width: 7, borderRadius: 4, backgroundColor: '#EF9F20' }} />)}
    </View>
    {phaseVoltage && <>
      <Type variant="small" testID="nervous-voltage">{es ? 'Potencial de membrana' : 'Membrane potential'} · {Math.round(frame.voltage)} mV</Type>
      <View accessible accessibilityRole="image" accessibilityLabel={es ? 'Curva esquemática de potencial frente al tiempo' : 'Schematic voltage versus time trace'}
        onLayout={event => setWidth(event.nativeEvent.layout.width)}
        style={{ height: graphHeight, borderRadius: 8, backgroundColor: colors.canvas }}>
        <View style={{ position: 'absolute', top: plotY(-55), width: '100%', borderTopWidth: 1, borderColor: colors.line }} />
        {width > 0 && trace.slice(1).map(([right, to], i) => {
          const [left, from] = trace[i];
          const ax = 7 + left / .43 * traceWidth, bx = 7 + right / .43 * traceWidth;
          const ay = plotY(from), by = plotY(to);
          const length = Math.hypot(bx - ax, by - ay);
          return <View key={right} style={{ position: 'absolute', left: (ax + bx - length) / 2, top: (ay + by) / 2,
            width: length, height: 2, backgroundColor: colors.primary,
            transform: [{ rotate: `${Math.atan2(by - ay, bx - ax)}rad` }] }} />;
        })}
        <View style={{ position: 'absolute', left: 2 + Math.min(1, time / .43) * traceWidth,
          top: plotY(frame.voltage) - 4, height: 10, width: 10, borderRadius: 5, backgroundColor: '#EF9F20' }} />
      </View>
    </>}
  </View>;
}

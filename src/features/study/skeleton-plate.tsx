import { Image, Pressable, StyleSheet, View } from 'react-native';
import { structures } from '@/content/skeleton';
import { useStudy } from '@/core/study-store';
import { radius, space } from '@/shared/theme';
import { Type } from '@/shared/ui';

type Structure = (typeof structures)[number];

export function SkeletonPlate({ onSelect, target, compact = false, region, selected, markerIds, disabled = false }: {
  onSelect?: (structure: Structure) => void; target?: Structure; compact?: boolean;
  region?: { left: number; top: number; width: number; height: number; label: string; markers: readonly Structure[] };
  selected?: string; markerIds?: readonly string[]; disabled?: boolean;
}) {
  const { colors, t, preferences } = useStudy();
  const height = region || target ? 170 : compact ? 235 : 372;
  const frame = region ?? { left: 0, top: 0, width: 100, height: 100 };
  const fullHeight = height * 100 / frame.height;
  const fullWidth = fullHeight * 621 / 1200;
  const width = fullWidth * frame.width / 100;
  const markers = region?.markers ?? (target ? [target] : markerIds ? structures.filter(bone => markerIds.includes(bone.id)) : structures);
  return <View style={[styles.plate, { backgroundColor: colors.plate, borderColor: colors.plateLine }]}>
    <Type variant="eyebrow" tone="muted" style={styles.plateLabel}>{t.front}</Type>
    <View style={{ height, width, overflow: region ? 'hidden' : 'visible' }}>
      <Image source={require('../../../assets/skeleton.webp')} style={{ position: 'absolute', width: fullWidth, height: fullHeight,
        left: -fullWidth * frame.left / 100, top: -fullHeight * frame.top / 100 }}
        resizeMode="stretch" accessible accessibilityLabel={region?.label ?? (target ? t.label : t.skeletonAlt)} />
      {markers.map(structure => {
        const position = {
          left: (structure.marker.x - frame.left) * fullWidth / 100,
          top: (structure.marker.y - frame.top) * fullHeight / 100
        };
        const dot = <View style={[styles.dot, { backgroundColor: !selected || selected === structure.id ? colors.primary : colors.surface,
          borderColor: !selected || selected === structure.id ? colors.onPrimary : colors.primary }]} />;
        if (onSelect) return <Pressable key={structure.id} accessibilityRole="button" testID={`marker-${structure.id}`}
          accessibilityLabel={structure.copy[preferences.locale].name}
          disabled={disabled} accessibilityState={{ disabled, selected: selected === structure.id }} onPress={() => onSelect(structure)}
          style={[styles.marker, position]}>{dot}</Pressable>;
        return <View key={structure.id} pointerEvents="none" style={[styles.marker, position]}>{dot}</View>;
      })}
    </View>
  </View>;
}

const styles = StyleSheet.create({
  plate: { borderRadius: radius.feature, borderCurve: 'continuous', borderWidth: 1, alignItems: 'center', paddingVertical: space.md, gap: space.sm, overflow: 'hidden' },
  plateLabel: { textAlign: 'center' },
  marker: { position: 'absolute', width: 44, height: 44, marginTop: -22, marginLeft: -22, alignItems: 'center', justifyContent: 'center' },
  dot: { width: 18, height: 18, borderRadius: 9, borderWidth: 2 }
});

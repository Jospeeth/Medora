import { useState, type ComponentRef, type ReactNode, type Ref } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions, type TextProps, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { useStudy } from '@/core/study-store';
import { interaction, radius, space, typography } from './theme';

export type IconName = Extract<SymbolViewProps['name'], string>;

export function Icon({ name, color, size = 20 }: { name: IconName; color: string; size?: number }) {
  return <View accessible={false} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
    <SymbolView name={name} tintColor={color} size={size} style={{ width: size, height: size }} />
  </View>;
}

export function Type({ variant = 'body', tone = 'text', style, ...props }: TextProps & {
  variant?: 'display' | 'title' | 'heading' | 'body' | 'small' | 'eyebrow';
  tone?: 'text' | 'muted' | 'primary' | 'teal' | 'heroText' | 'heroMuted' | 'success' | 'error' | 'onPrimary';
}) {
  const { colors } = useStudy();
  const { fontScale } = useWindowDimensions();
  // Refresh native measurements after a Dynamic Type change without remounting the screen.
  return <Text key={fontScale} {...props} style={[typography[variant], { color: colors[tone] }, style]} />;
}

export function Page({ children, footer, sheet = false, scrollRef, compact = false, fixed = false }: { fixed?: boolean; children: ReactNode; footer?: ReactNode; sheet?: boolean; compact?: boolean; scrollRef?: Ref<ComponentRef<typeof ScrollView>> }) {
  const { colors } = useStudy();
  const { fontScale } = useWindowDimensions();
  const useFixedLayout = fixed && fontScale < interaction.largeTextScale;
  return <SafeAreaView style={{ flex: 1, backgroundColor: colors.canvas }} edges={sheet ? ['left', 'right', 'bottom'] : ['top', 'left', 'right']}>
    {useFixedLayout ? <View style={{ flex: 1, paddingHorizontal: space.inset, paddingVertical: space.sm, gap: space.sm }}>{children}</View>
    : <ScrollView ref={scrollRef} keyboardShouldPersistTaps="handled" contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ flexGrow: fixed ? 1 : undefined, padding: space.inset, paddingTop: sheet ? space.xl : space.base, paddingBottom: space.xl, gap: compact ? space.base : space.lg }}>
      {children}
    </ScrollView>}
    {footer && <SafeAreaView edges={['bottom']} style={{ backgroundColor: colors.canvas, borderTopColor: colors.line, borderTopWidth: StyleSheet.hairlineWidth }}>
      <View style={{ gap: space.sm, paddingHorizontal: space.inset, paddingTop: space.md, paddingBottom: space.sm }}>{footer}</View>
    </SafeAreaView>}
  </SafeAreaView>;
}

export function Header({ overline, title, subtitle, compact }: { overline?: string; title: string; subtitle?: string; compact?: boolean }) {
  return <View style={{ gap: space.sm }}>
    {overline && <Type variant="eyebrow" tone="primary">{overline}</Type>}
    <Type variant={compact ? "title" : "display"} accessibilityRole="header">{title}</Type>
    {subtitle && <Type tone="muted">{subtitle}</Type>}
  </View>;
}

export function Button({ label, onPress, secondary, disabled, icon, testID, accessibilityLabel, variant }: {
  label: string; onPress: () => void; secondary?: boolean; disabled?: boolean; icon?: IconName; testID?: string; accessibilityLabel?: string; variant?: 'contextual';
}) {
  const { colors } = useStudy();
  const tone = secondary || variant ? 'primary' : 'onPrimary';
  return <Pressable accessibilityRole="button" accessibilityLabel={accessibilityLabel} accessibilityState={{ disabled }} testID={testID} disabled={disabled}
    onPress={onPress} style={({ pressed }) => [styles.button, {
      backgroundColor: variant ? 'transparent' : secondary ? colors.tint : colors.primary, opacity: disabled ? 0.52 : pressed ? 0.83 : 1
    }]}>
    <Type variant="heading" tone={tone} style={{ textAlign: 'center', flexShrink: 1 }}>{label}</Type>
    {icon && <Icon name={icon} color={colors[tone]} size={17} />}
  </Pressable>;
}

export function Row({ title, subtitle, icon, selected, onPress, testID, disabled, titleContent }: {
  title: string; titleContent?: ReactNode; subtitle?: string; icon?: IconName; selected?: boolean; disabled?: boolean; onPress: () => void; testID?: string;
}) {
  const { colors } = useStudy();
  return <Pressable accessibilityRole="button" accessibilityLabel={titleContent ? [title, subtitle].filter(Boolean).join(", ") : undefined} accessibilityState={{ selected, disabled }} disabled={disabled}
    onPress={onPress} testID={testID} style={({ pressed }) => [styles.row, {
      backgroundColor: selected || pressed ? colors.tint : 'transparent', borderBottomColor: colors.line,
      opacity: pressed ? 0.8 : 1
    }]}>
    {icon && <View style={[styles.iconTile, { backgroundColor: colors.tint }]}><Icon name={icon} color={colors.primary} /></View>}
    <View style={{ flex: 1, gap: space.xs }}>
      <Type variant="heading">{titleContent ?? title}</Type>
      {subtitle && <Type variant="small" tone="muted">{subtitle}</Type>}
    </View>
    {selected === false ? <View style={{ width: 16 }} /> : <Icon size={16} name={selected === undefined ? 'chevron.right' : 'checkmark'} color={selected ? colors.primary : colors.muted} />}
  </Pressable>;
}

export function Card({ children, style }: { children: ReactNode; style?: ViewStyle }) {
  const { colors } = useStudy();
  return <View style={[styles.card, { backgroundColor: colors.surface }, style]}>{children}</View>;
}

export function Meter({ value, label }: { value: number; label: string }) {
  const { colors } = useStudy();
  const percentage = Math.round(Math.min(1, Math.max(0, value)) * 100);
  return <View accessibilityRole="progressbar" accessibilityLabel={label} accessibilityValue={{ min: 0, max: 100, now: percentage }}
    style={{ height: 7, borderRadius: 8, backgroundColor: colors.tint, overflow: 'hidden' }}>
    <View style={{ width: `${percentage}%`, height: '100%', backgroundColor: colors.primary, borderRadius: 8 }} />
  </View>;
}

export const vertical = { gap: space.md };

export function Disclosure({ title, children, testID, subtitle }: {
  title: string; children: ReactNode; testID?: string; subtitle?: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const { colors } = useStudy();
  return <View>
    <Pressable accessibilityRole="button" accessibilityState={{ expanded }} testID={testID}
      onPress={() => setExpanded(value => !value)}
      style={({ pressed }) => [styles.row, { borderBottomColor: colors.line, backgroundColor: pressed ? colors.tint : 'transparent' }]}>
      <View style={{ flex: 1, gap: space.xs }}>
        <Type variant="heading">{title}</Type>
        {subtitle && <Type variant="small" tone="muted">{subtitle}</Type>}
      </View>
      <Icon name={expanded ? 'chevron.up' : 'chevron.down'} color={colors.muted} size={16} />
    </Pressable>
    {expanded && <View style={{ paddingStart: space.md }}>{children}</View>}
  </View>;
}

const styles = StyleSheet.create({
  button: { minHeight: interaction.target, borderRadius: radius.control, borderCurve: 'continuous', flexDirection: 'row', gap: space.sm, alignItems: 'center', justifyContent: 'center', padding: space.md },
  row: { minHeight: interaction.target, borderBottomWidth: StyleSheet.hairlineWidth, borderCurve: 'continuous', flexDirection: 'row', gap: space.md, alignItems: 'center', paddingVertical: space.md, paddingHorizontal: space.sm },
  iconTile: { width: 32, height: 32, borderRadius: 8, borderCurve: 'continuous', alignItems: 'center', justifyContent: 'center' },
  card: { borderRadius: radius.card, borderCurve: 'continuous', padding: space.base, gap: space.md }
});

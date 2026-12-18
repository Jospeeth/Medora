import type { ComponentRef, ReactNode, Ref } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, type TextProps, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { useStudy } from '@/core/study-store';
import { radius, space } from './theme';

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
  return <Text {...props} style={[typography[variant], { color: colors[tone] }, style]} />;
}

export function Page({ children, footer, sheet = false, scrollRef, compact = false }: { children: ReactNode; footer?: ReactNode; sheet?: boolean; compact?: boolean; scrollRef?: Ref<ComponentRef<typeof ScrollView>> }) {
  const { colors } = useStudy();
  return <SafeAreaView style={{ flex: 1, backgroundColor: colors.canvas }} edges={sheet ? ['left', 'right', 'bottom'] : ['top', 'left', 'right']}>
    <ScrollView ref={scrollRef} keyboardShouldPersistTaps="handled" contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ padding: space.inset, paddingTop: sheet ? space.xl : space.base, paddingBottom: space.xl, gap: compact ? space.base : space.lg }}>
      {children}
    </ScrollView>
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

export function Button({ label, onPress, secondary, disabled, icon, testID, accessibilityLabel }: {
  label: string; onPress: () => void; secondary?: boolean; disabled?: boolean; icon?: IconName; testID?: string; accessibilityLabel?: string;
}) {
  const { colors } = useStudy();
  return <Pressable accessibilityRole="button" accessibilityLabel={accessibilityLabel} accessibilityState={{ disabled }} testID={testID} disabled={disabled}
    onPress={onPress} style={({ pressed }) => [styles.button, {
      backgroundColor: secondary ? colors.tint : colors.primary, opacity: disabled ? 0.52 : pressed ? 0.83 : 1
    }]}>
    <Type variant="heading" tone={secondary ? 'primary' : 'onPrimary'} style={{ textAlign: 'center', flexShrink: 1 }}>{label}</Type>
    {icon && <Icon name={icon} color={colors[secondary ? 'primary' : 'onPrimary']} size={17} />}
  </Pressable>;
}

export function Row({ title, subtitle, icon, selected, onPress, testID, disabled }: {
  title: string; subtitle?: string; icon?: IconName; selected?: boolean; disabled?: boolean; onPress: () => void; testID?: string;
}) {
  const { colors } = useStudy();
  return <Pressable accessibilityRole="button" accessibilityState={{ selected, disabled }} disabled={disabled}
    onPress={onPress} testID={testID} style={({ pressed }) => [styles.row, {
      backgroundColor: selected ? colors.tint : colors.surface, borderColor: selected ? colors.primary : colors.line,
      opacity: pressed ? 0.8 : 1
    }]}>
    {icon && <View style={[styles.iconTile, { backgroundColor: colors.tint }]}><Icon name={icon} color={colors.primary} /></View>}
    <View style={{ flex: 1, gap: space.xs }}>
      <Type variant="heading">{title}</Type>
      {subtitle && <Type variant="small" tone="muted">{subtitle}</Type>}
    </View>
    <Icon size={16} name={selected === undefined ? 'chevron.right' : selected ? 'checkmark.circle.fill' : 'circle'} color={selected ? colors.primary : colors.muted} />
  </Pressable>;
}

export function Card({ children, style }: { children: ReactNode; style?: ViewStyle }) {
  const { colors } = useStudy();
  return <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.line }, style]}>{children}</View>;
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

const typography = StyleSheet.create({
  display: { fontSize: 38, fontWeight: '700', letterSpacing: -1.4 },
  title: { fontSize: 29, fontWeight: '700', letterSpacing: -0.75 },
  heading: { fontSize: 17, fontWeight: '600' },
  body: { fontSize: 17 },
  small: { fontSize: 14 },
  eyebrow: { fontSize: 12, fontWeight: '700', letterSpacing: 1.35 }
});

const styles = StyleSheet.create({
  button: { minHeight: 52, borderRadius: radius.control, borderCurve: 'continuous', flexDirection: 'row', gap: space.sm, alignItems: 'center', justifyContent: 'center', padding: space.md },
  row: { minHeight: 56, borderWidth: 1, borderRadius: radius.control, borderCurve: 'continuous', flexDirection: 'row', gap: space.md, alignItems: 'center', padding: space.md },
  iconTile: { width: 40, height: 40, borderRadius: 11, borderCurve: 'continuous', alignItems: 'center', justifyContent: 'center' },
  card: { borderWidth: 1, borderRadius: radius.card, borderCurve: 'continuous', padding: space.base, gap: space.md }
});

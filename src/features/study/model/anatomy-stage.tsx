import { useEffect, useRef, useState, type ComponentRef, type ReactNode } from 'react';
import { AccessibilityInfo, Animated, Keyboard, KeyboardAvoidingView, Modal, Pressable, ScrollView, StyleSheet, TextInput, View, useWindowDimensions } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Linking } from 'react-native';
import { selectionAsync } from 'expo-haptics';
import { interaction, radius, space } from '@/shared/theme';
import type { AnatomyItem, AnatomicalText } from '@/content/anatomy-viewer-catalog';
import { useStudy } from '@/core/study-store';
import { Icon, Type, type IconName } from '@/shared/ui';
import { anatomicalViews, placeAnatomyLabel, type AnatomicalView, type Point } from './camera';

export function useAnatomyLabel() {
  const badge = useRef(new Animated.ValueXY()).current;
  const lineX = useRef(new Animated.Value(0)).current;
  const lineY = useRef(new Animated.Value(0)).current;
  const length = useRef(new Animated.Value(0)).current;
  const angle = useRef(new Animated.Value(0)).current;
  const size = useRef<Point>([190, 44]);
  const viewport = useRef<Point>([0, 0]);
  const retained = useRef<Point | undefined>(undefined);
  function update(anchor = retained.current) {
    retained.current = anchor;
    if (!anchor || !viewport.current[0] || !viewport.current[1]) return;
    const { pin, left, top, end } = placeAnatomyLabel(anchor, viewport.current, size.current);
    badge.setValue({ x: left, y: top });
    lineX.setValue((pin[0] + end[0]) / 2);
    lineY.setValue((pin[1] + end[1]) / 2);
    length.setValue(Math.hypot(end[0] - pin[0], end[1] - pin[1]));
    angle.setValue(Math.atan2(end[1] - pin[1], end[0] - pin[0]));
  }
  return { badge, lineX, lineY, length, angle, size, viewport, update };
}

type Label = ReturnType<typeof useAnatomyLabel>;
type StageProps = {
  compact?: boolean; fill?: boolean; onMore?: (id: string) => void; onLearn?: () => void; ready: boolean; selected?: AnatomyItem; system: AnatomicalText; items: readonly AnatomyItem[];
  label: Label; isolated: boolean; id: string; modelFailed?: boolean;
  onOrient?: (view: AnatomicalView) => void;
  onChoose: (id: string) => void; onIsolate: () => void; onModeChange: () => void;
  onLayout: (width: number, height: number) => void;
  renderViewport: (immersive: boolean) => ReactNode;
  renderControls: () => ReactNode;
};

export function AnatomyStage(props: StageProps) {
  const { colors, preferences: { locale } } = useStudy();
  const es = locale === 'es';
  const { fontScale, height } = useWindowDimensions();
  const largeText = fontScale >= interaction.largeTextScale;
  const insets = useSafeAreaInsets();
  const [immersive, setImmersive] = useState(false);
  const [controlsHidden, setControlsHidden] = useState(false);
  const [details, setDetails] = useState(false);
  const [sheet, setSheet] = useState<'picker' | 'details' | 'views'>();
  const [sheetVisible, setSheetVisible] = useState(false);
  const sheetHeading = useRef<ComponentRef<typeof View>>(null);
  const viewsButton = useRef<ComponentRef<typeof View>>(null);
  const structuresButton = useRef<ComponentRef<typeof View>>(null);
  const labelButton = useRef<ComponentRef<typeof View>>(null);
  const moreButton = useRef<ComponentRef<typeof View>>(null);
  const returnFocus = useRef<'structures' | 'label' | 'more' | 'views'>('structures');
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const opacity = useRef(new Animated.Value(1)).current;
  const reduced = useRef(true);
  const selected = props.selected;
  const title = es ? 'Estructuras' : 'Structures';
  const viewsTitle = es ? 'Vistas anatómicas' : 'Anatomical views';

  useEffect(() => {
    let active = true;
    void AccessibilityInfo.isReduceMotionEnabled().then(value => { if (active) reduced.current = value; });
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', value => { reduced.current = value; });
    return () => { active = false; subscription.remove(); };
  }, []);
  const previousSelection = useRef(selected?.id);
  useEffect(() => {
    if (selected?.id && previousSelection.current !== selected.id && !props.compact) {
      void selectionAsync().catch(() => undefined);
    }
    previousSelection.current = selected?.id;
    setDetails(Boolean(selected?.id));
  }, [selected?.id, props.compact]);
  useEffect(() => {
    opacity.setValue(reduced.current ? 1 : 0);
    const animation = Animated.timing(opacity, { toValue: 1, duration: reduced.current ? 0 : interaction.fade, useNativeDriver: false });
    animation.start();
    return () => animation.stop();
  }, [selected?.id, details, opacity]);

  function focusForVoiceOver(target: typeof sheetHeading) {
    void AccessibilityInfo.isScreenReaderEnabled().then(enabled => {
      if (enabled && target.current) AccessibilityInfo.sendAccessibilityEvent(target.current, 'focus');
    }).catch(() => undefined);
  }

  function openSheet(next: 'picker' | 'details' | 'views', source: typeof returnFocus.current) {
    returnFocus.current = source;
    setExpanded(largeText);
    setSheet(next);
    setSheetVisible(true);
  }

  function toggleImmersive() {
    setSheetVisible(false);
    setSheet(undefined);
    props.onModeChange();
    setImmersive(value => !value);
  }
  function action(icon: IconName, label: string, press: () => void, suffix: string, selected?: boolean, ref?: typeof moreButton) {
    return <Pressable ref={ref} testID={`${props.id}-${suffix}`} accessibilityRole="button" accessibilityLabel={label}
      accessibilityState={{ selected }} onPress={press} style={[styles.action, { backgroundColor: colors.surface }]}>
      <Icon name={icon} color={colors.primary} />
    </Pressable>;
  }
  const searchable = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const groups = new Map<string, AnatomyItem[]>();
  if (sheet === 'picker') for (const item of props.items) {
    if (!searchable(item[locale]).includes(searchable(query.trim()))) continue;
    const key = item.group?.[locale] ?? props.system[locale];
    const group = groups.get(key);
    if (group) group.push(item);
    else groups.set(key, [item]);
  }

  function renderSheet() {
    if (!sheet) return null;
    function restoreFocus() {
      const target = returnFocus.current === 'label' ? labelButton
        : returnFocus.current === 'more' ? moreButton : returnFocus.current === 'views' ? viewsButton : structuresButton;
      focusForVoiceOver(target);
    }
    const close = () => {
      setSheetVisible(false);
      if (immersive) requestAnimationFrame(restoreFocus);
    };
    const heading = sheet === 'picker' ? title : sheet === 'views' ? viewsTitle : selected?.[locale];
    const body = <KeyboardAvoidingView behavior="padding" style={[styles.sheetRoot, immersive && StyleSheet.absoluteFill]}
      onLayout={immersive ? () => focusForVoiceOver(sheetHeading) : undefined}>
        <Pressable style={StyleSheet.absoluteFill} accessible={false} importantForAccessibility="no" onPress={close} />
        <View accessibilityViewIsModal onAccessibilityEscape={close} style={[styles.sheet, { backgroundColor: colors.surface,
          height: expanded ? '88%' : '48%', paddingBottom: Math.max(12, insets.bottom) }]}>
          <View style={styles.sheetHeading}>
            <View ref={sheetHeading} accessible accessibilityRole="header" accessibilityLabel={heading} style={styles.grow}>
              <Type variant="heading">{heading}</Type>
            </View>
            {action(expanded ? 'chevron.down' : 'chevron.up', expanded ? (es ? 'Minimizar panel' : 'Minimize panel')
              : (es ? 'Expandir panel' : 'Expand panel'), () => setExpanded(value => !value), 'expand-sheet')}
            {action('xmark', es ? 'Cerrar panel' : 'Close panel', close, 'close-sheet')}
          </View>
          {sheet === 'picker' && props.items.length >= 7 && <TextInput
            testID={`${props.id}-structure-search`} accessibilityLabel={es ? 'Buscar estructuras' : 'Search structures'}
            placeholder={es ? 'Buscar estructuras' : 'Search structures'} placeholderTextColor={colors.muted}
            value={query} onFocus={() => setExpanded(true)} onChangeText={setQuery} style={[styles.search, { color: colors.text, borderColor: colors.line }]} />}
          <ScrollView keyboardShouldPersistTaps="handled">
            {sheet === 'views' ? (Object.keys(anatomicalViews) as AnatomicalView[]).map(view =>
              <Pressable key={view} testID={`${props.id}-view-${view}`} accessibilityRole="button"
                onPress={() => { props.onOrient?.(view); close(); }}
                style={[styles.row, { borderBottomColor: colors.line }]}>
                <Type>{anatomicalViews[view][locale]}</Type>
              </Pressable>)
              : sheet === 'details' && selected ? <View style={styles.detailBody}>
              <Type tone="muted">{props.system[locale]}</Type>
              {selected.description && <Type>{selected.description[locale]}</Type>}
              {largeText && props.ready && <View style={styles.actions}>
                {action('scope', es ? 'Enfocar estructura' : 'Focus structure',
                  () => { props.onChoose(selected.id); close(); }, 'sheet-focus')}
                {action('viewfinder', es ? 'Alternar aislamiento' : 'Toggle isolation',
                  props.onIsolate, 'sheet-isolate', props.isolated)}
              </View>}
              {props.onLearn && <Pressable accessibilityRole="button" style={styles.row} onPress={() => { close(); props.onLearn?.(); }}>
                <Type tone="primary">{es ? 'Abrir lección relacionada' : 'Open related lesson'}</Type>
              </Pressable>}
              {selected.source && <Pressable accessibilityRole="link" style={styles.row}
                onPress={() => void Linking.openURL(selected.source!).catch(() => undefined)}>
                <Type tone="primary">{es ? 'Consultar referencia' : 'Open reference'}</Type>
              </Pressable>}
            </View> : <>
              {groups.size === 0 && <Type tone="muted" style={styles.detailBody}>{es ? 'Sin resultados' : 'No results'}</Type>}
              {[...groups].map(([group, items]) => <View key={group}>
                <Type variant="small" tone="muted" accessibilityRole="header" style={styles.group}>{group}</Type>
                {items.map(item => {
                  const active = item.id === selected?.id;
                  return <Pressable key={item.id} testID={`${props.id}-structures-${item.id}`} accessibilityRole="button"
                    accessibilityState={{ selected: active }}
                    onPress={() => {
                      Keyboard.dismiss();
                      props.onChoose(item.id);
                      if (props.modelFailed) {
                        openSheet('details', 'structures');
                        focusForVoiceOver(sheetHeading);
                      } else {
                        returnFocus.current = 'label';
                        close();
                      }
                    }}
                    style={[styles.row, { borderBottomColor: colors.line, backgroundColor: active ? colors.tint : colors.surface }]}>
                    <Type style={styles.grow}>{item[locale]}</Type>
                    {active && <Icon name="checkmark" color={colors.primary} size={16} />}
                  </Pressable>;
                })}
              </View>)}
            </>}
          </ScrollView>
        </View>
      </KeyboardAvoidingView>;
    if (immersive) return sheetVisible ? body : null;
    return <Modal transparent visible={sheetVisible} onRequestClose={close}
      onShow={() => focusForVoiceOver(sheetHeading)} onDismiss={restoreFocus}
      animationType={reduced.current ? 'none' : 'fade'}>{body}</Modal>;
  }

  function surface(fullscreen: boolean) {
    const expandedView = fullscreen || props.fill === true;
    return <View style={[expandedView && styles.fill, props.fill && !fullscreen && largeText && { minHeight: Math.max(320, height * 0.48) }]}>
      <View style={expandedView ? styles.fill : undefined} accessibilityElementsHidden={sheetVisible}
        importantForAccessibility={sheetVisible ? 'no-hide-descendants' : 'auto'}>
      <View style={expandedView ? styles.fill : undefined} onLayout={event => {
        const { width, height } = event.nativeEvent.layout;
        props.label.viewport.current = [width, height];
        props.onLayout(width, height);
        props.label.update();
      }}>
        {props.renderViewport(expandedView)}
        {props.ready && !props.compact && selected && <>
          <Animated.View pointerEvents="none" style={[styles.line, {
            backgroundColor: colors.primary, opacity, left: props.label.lineX, top: props.label.lineY,
            width: props.label.length, marginLeft: Animated.multiply(props.label.length, -.5),
            transform: [{ rotate: props.label.angle.interpolate({ inputRange: [-Math.PI, Math.PI], outputRange: ['-180deg', '180deg'] }) }],
          }]} />
          <Animated.View style={[styles.badge, { opacity, backgroundColor: colors.surface,
            borderColor: colors.primary, transform: props.label.badge.getTranslateTransform() }]}
            onLayout={event => {
              const { width, height } = event.nativeEvent.layout;
              props.label.size.current = [width, height];
              props.label.update();
            }}>
            <Pressable ref={labelButton} accessibilityRole="button" accessibilityLabel={selected[locale]}
              accessibilityState={{ expanded: largeText ? sheetVisible && sheet === 'details' : details && !controlsHidden }}
              accessibilityHint={largeText ? (es ? 'Abre la ficha de la estructura' : 'Opens structure information') : details && !controlsHidden ? (es ? 'Oculta la información de la estructura' : 'Hides structure information')
                : (es ? 'Muestra la información de la estructura' : 'Shows structure information')}
              testID={`${props.id}-label`} onPress={() => {
                if (largeText) openSheet('details', 'label');
                else { setDetails(controlsHidden || !details); setControlsHidden(false); }
              }} style={styles.badgePress}>
              <Type variant="small" style={styles.grow}>{selected[locale]}</Type>
              <Icon name="info.circle" color={colors.primary} size={17} />
            </Pressable>
          </Animated.View>
        </>}
      </View>
      {(props.ready || fullscreen || (props.modelFailed && !props.compact)) && <View pointerEvents="box-none" style={!props.compact ? styles.floating : undefined}>
        {props.ready && !props.compact && !largeText && !controlsHidden && details && selected && <Animated.View style={[styles.details, { backgroundColor: colors.surface, opacity }]}>
          <View style={styles.sheetHeading}>
            <View style={styles.grow}>
              <Type variant="heading">{selected[locale]}</Type>
              <Type variant="small" tone="muted">{props.system[locale]}</Type>
            </View>
            {action('xmark', es ? 'Cerrar información' : 'Close information', () => setDetails(false), 'close-details')}
          </View>
          {selected.description && <Type variant="small" numberOfLines={3}>{selected.description[locale]}</Type>}
          <View style={styles.actions}>
            {action('scope', es ? 'Enfocar estructura' : 'Focus structure', () => props.onChoose(selected.id), 'focus')}
            {action('viewfinder', es ? 'Alternar aislamiento' : 'Toggle isolation', props.onIsolate, 'details-isolate', props.isolated)}
            {action('ellipsis.circle', es ? 'Más información' : 'More information', () => {
              if (!fullscreen && props.onMore) props.onMore(selected.id);
              else openSheet('details', 'more');
            }, 'more', undefined, moreButton)}
          </View>
        </Animated.View>}
        <View style={[styles.actions, !props.compact && { backgroundColor: colors.surface, borderRadius: radius.floating }]}>
          {props.ready && !controlsHidden && props.renderControls()}
          {props.ready && !props.compact && !controlsHidden && props.onOrient && action('cube', viewsTitle,
            () => openSheet('views', 'views'), 'open-views', undefined, viewsButton)}
          {(props.ready || props.modelFailed) && !props.compact && props.items.length > 0 && <Pressable
            ref={structuresButton} accessibilityRole="button" testID={`${props.id}-open-structures`}
            onPress={() => { setQuery(''); openSheet('picker', 'structures'); }}
            style={[styles.action, { flexDirection: 'row', gap: 6, paddingHorizontal: 10, backgroundColor: colors.tint }]}>
            <Icon name="list.bullet" color={colors.primary} size={16} />
            <Type variant="small" tone="primary">{es ? 'Estructuras' : 'Structures'}</Type>
          </Pressable>}
          {props.ready && !props.compact && !fullscreen && action('arrow.up.left.and.arrow.down.right',
            es ? 'Pantalla completa' : 'Full screen', toggleImmersive, 'fullscreen')}
        </View>
      </View>}
      {props.ready && !props.compact && <View style={styles.visibility}>
          {action(controlsHidden ? 'slider.horizontal.3' : 'eye.slash',
            controlsHidden ? (es ? 'Mostrar controles' : 'Show controls') : (es ? 'Ocultar controles' : 'Hide controls'),
            () => setControlsHidden(value => !value), 'toggle-controls')}
      </View>}
      {fullscreen && <View style={styles.exit}>
        {action('arrow.down.right.and.arrow.up.left', es ? 'Salir de pantalla completa' : 'Exit full screen',
          toggleImmersive, 'close-fullscreen')}
      </View>}
      </View>
      {renderSheet()}
    </View>;
  }

  if (!immersive) return surface(false);
  return <Modal visible presentationStyle="fullScreen" animationType="none" onRequestClose={toggleImmersive}>
    <SafeAreaView accessibilityViewIsModal onAccessibilityEscape={toggleImmersive}
      style={[styles.fill, { backgroundColor: colors.canvas }]}>{surface(true)}</SafeAreaView>
  </Modal>;
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  grow: { flex: 1 },
  action: { minWidth: interaction.target, minHeight: interaction.target, alignItems: 'center', justifyContent: 'center', borderRadius: 22 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
  visibility: { position: 'absolute', top: space.md, left: space.md },
  exit: { position: 'absolute', top: 12, right: 12 },
  floating: { position: 'absolute', bottom: space.md, left: space.md, right: space.md, alignItems: 'center', gap: 8 },
  badge: { position: 'absolute', width: 190, borderWidth: 1, borderRadius: 13, left: 0, top: 0 },
  badgePress: { minHeight: interaction.target, paddingHorizontal: 10, paddingVertical: 6, gap: 6, flexDirection: 'row', alignItems: 'center' },
  line: { position: 'absolute', height: 2 },
  details: { alignSelf: 'stretch', margin: 8, padding: 10, gap: 4, borderRadius: 16 },
  sheetRoot: { flex: 1, justifyContent: 'flex-end', backgroundColor: '#0005' },
  sheet: { borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingTop: 8, overflow: 'hidden' },
  sheetHeading: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, minHeight: 48 },
  search: { marginHorizontal: 14, marginBottom: 8, minHeight: interaction.target, borderWidth: 1, borderRadius: 12, paddingHorizontal: 12, fontSize: 16 },
  group: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 5 },
  row: { flexDirection: 'row', gap: 8, alignItems: 'center', paddingHorizontal: 16, paddingVertical: 8, minHeight: interaction.target, borderBottomWidth: StyleSheet.hairlineWidth },
  detailBody: { padding: 16, gap: 8 },
});

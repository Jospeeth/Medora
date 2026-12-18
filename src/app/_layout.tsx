import { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router/react-navigation';
import { SQLiteProvider } from 'expo-sqlite';
import { AccessibilityInfo, ActivityIndicator, View } from 'react-native';
import { StudyProvider, useStudy } from '@/core/study-store';
import { Button, Type } from '@/shared/ui';

export default function RootLayout() {
  return <SQLiteProvider databaseName="medora.db">
    <StudyProvider><Navigation /></StudyProvider>
  </SQLiteProvider>;
}

function Navigation() {
  const { ready, failed, retry, dark, colors, t } = useStudy();
  const [reduceMotion, setReduceMotion] = useState(true);
  useEffect(() => {
    let active = true;
    void AccessibilityInfo.isReduceMotionEnabled().then(value => {
      if (active) setReduceMotion(value);
    }).catch(() => undefined);
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    return () => { active = false; subscription.remove(); };
  }, []);
  const base = dark ? DarkTheme : DefaultTheme;
  const sheet = { presentation: 'formSheet', sheetAllowedDetents: [0.65, 1], sheetGrabberVisible: true } as const;

  return <ThemeProvider value={{ ...base, colors: { ...base.colors, background: colors.canvas, card: colors.surface,
    text: colors.text, border: colors.line, primary: colors.primary } }}>
    <Stack screenOptions={{ headerShown: false, statusBarStyle: dark ? 'light' : 'dark', contentStyle: { backgroundColor: colors.canvas } }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="session" options={{ presentation: 'fullScreenModal', animation: reduceMotion ? 'none' : 'fade' }} />
      <Stack.Screen name="preferences" options={{ presentation: 'fullScreenModal' }} />
      <Stack.Screen name="structure" options={{ ...sheet, sheetAllowedDetents: [...sheet.sheetAllowedDetents] }} />
      <Stack.Screen name="sources" options={{ ...sheet, sheetAllowedDetents: [...sheet.sheetAllowedDetents] }} />
    </Stack>
    {!ready && <View style={{ position: 'absolute', inset: 0, justifyContent: 'center', padding: 24, gap: 16, backgroundColor: colors.canvas }}>
      {failed ? <><Type>{t.loadError}</Type><Button label={t.retry} onPress={retry} /></> : <ActivityIndicator color={colors.primary} />}
    </View>}
  </ThemeProvider>;
}

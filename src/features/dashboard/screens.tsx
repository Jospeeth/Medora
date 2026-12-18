import { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { structures } from '@/content/skeleton';
import { boneLesson, heartLesson, lessons, findLesson, type Lesson } from '@/content/lessons';
import { appearances, examDays } from '@/core/progress';
import { useStudy } from '@/core/study-store';
import { Button, Card, Header, Icon, Meter, Page, Row, Type, vertical, type IconName } from '@/shared/ui';
import { radius, space } from '@/shared/theme';
import { SkeletonPlate } from '@/features/study/skeleton-plate';

function LessonCard({ lesson = boneLesson }: { lesson?: Lesson }) {
  const { colors, preferences, sessions, checkpoints, t } = useStudy();
  const locale = preferences.locale;
  const completed = sessions.some(session => session.lesson_id === lesson.id && session.kind === 'lesson');
  return <View style={[styles.hero, { backgroundColor: colors.hero }]}>
    {lesson.viewer === 'skeleton' && <View pointerEvents="none" style={styles.art} importantForAccessibility="no">
      <View style={[styles.ring, { borderColor: '#666184' }]} />
      <View style={[styles.ring, styles.innerRing, { borderColor: '#5C567E' }]} />
      <Image accessible={false} source={require('../../../assets/skeleton.webp')} style={styles.skeleton} resizeMode="contain" />
    </View>}
    <View style={lesson.viewer === 'skeleton' ? styles.heroCopy : vertical}>
      <Type variant="eyebrow" tone="heroMuted">{(lesson.viewer === 'molecule' ? t.biochemistry : lesson.viewer === 'ecg' ? t.physiology : lesson.viewer === 'clinical' ? 'Clinical Lab' : t.anatomy).toUpperCase()}</Type>
      <Type variant="title" tone="heroText" accessibilityRole="header">{lesson.title[locale]}</Type>
      <Type variant="small" tone="heroMuted">{lesson.minutes} {t.min} · {t.identify}</Type>
    </View>
    <Button label={checkpoints[lesson.id] ? t.resume : completed ? t.revisit : t.start}
      onPress={() => lesson.viewer === 'clinical' ? router.push({ pathname: '/clinical', params: { lesson: lesson.id } }) : router.push({ pathname: '/session', params: { lesson: lesson.id } })} icon="arrow.right" testID={lesson.viewer === 'skeleton' ? 'start-lesson' : `start-${lesson.viewer}`} />
  </View>;
}

function Stat({ icon, value, label }: { icon: IconName; value: number | string; label: string }) {
  const { colors } = useStudy();
  return <Card style={{ flex: 1, minWidth: 104 }}>
    <Icon name={icon} color={colors.teal} size={19} />
    <Type variant="title">{value}</Type><Type variant="small" tone="muted">{label}</Type>
  </Card>;
}

export function TodayScreen() {
  const { preferences, stats, t, colors } = useStudy();
  const date = new Intl.DateTimeFormat(preferences.locale, { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date());
  const remaining = examDays(preferences.exam);
  return <Page>
    <View style={styles.masthead}>
      <Icon name="circle.hexagongrid.fill" color={colors.primary} size={22} />
      <Type variant="eyebrow" tone="primary">MEDORA</Type>
    </View>
    <Header title={t.today} subtitle={date} />
    <Card>
      <View style={styles.line}>
        <Type variant="heading" style={{ flex: 1 }}>{t.daily}</Type>
        <Type variant="small" tone="muted">{stats.minutes} / {preferences.minutes} {t.min}</Type>
      </View>
      <Meter value={stats.minutes / preferences.minutes} label={t.daily} />
    </Card>
    <View style={vertical}>
      <Type variant="heading" accessibilityRole="header">{t.first}</Type>
      <LessonCard />
    </View>
    <View style={styles.metrics}>
      <Stat icon="flame" value={stats.streak} label={t.streak} />
      <Stat icon="sparkle" value={stats.xp} label={t.xp} />
      {remaining !== undefined && <Stat icon="calendar" value={remaining} label={t.examIn} />}
    </View>
  </Page>;
}

export function LearnScreen() {
  const { t, sessions, preferences } = useStudy();
  const completed = new Set(sessions.filter(session => session.kind === 'lesson').map(session => session.lesson_id)).size;
  return <Page>
    <Header overline={t.subject.toUpperCase()} title={t.learn} subtitle={t.anatomy} />
    {lessons.map(lesson => <LessonCard key={lesson.id} lesson={lesson} />)}
    <Card>
      <Type variant="heading">{boneLesson.objective[preferences.locale]}</Type>
      <Meter value={completed / lessons.length} label={t.lessons} />
      <Type variant="small" tone="muted">{completed} / {lessons.length} · {t.lessons}</Type>
    </Card>
    <Row title={t.sources} icon="book.closed" onPress={() => router.push('/sources')} />
  </Page>;
}

export function ExploreScreen() {
  const { t, preferences } = useStudy();
  const open = (structure: (typeof structures)[number]) => router.push({ pathname: '/structure', params: { id: structure.id } });
  return <Page>
    <Header title={t.atlas} subtitle={t.atlasSub} />
    <Row title={preferences.locale === 'es' ? 'Ciclo cardíaco' : 'Cardiac cycle'} icon="waveform.path.ecg"
      testID="open-cardiac-cycle" onPress={() => router.push('/cardiac-cycle')} />
    <Row title={preferences.locale === 'es' ? 'ECG interactivo' : 'Interactive ECG'} icon="waveform.path"
      testID="open-ecg" onPress={() => router.push('/ecg')} />
    <Row title="Molecular Lab" icon="atom" testID="open-molecular" onPress={() => router.push('/molecular')} />
    <Row title={heartLesson.title[preferences.locale]} icon="heart" testID="explore-heart"
      onPress={() => router.push({ pathname: '/session', params: { lesson: heartLesson.id } })} />
    <SkeletonPlate onSelect={open} />
    <View style={vertical}>
      <Type variant="heading" accessibilityRole="header">{t.structures}</Type>
      {structures.map(structure => <Row key={structure.id} title={structure.copy[preferences.locale].name}
        subtitle={structure.latin} testID={`structure-${structure.id}`} onPress={() => open(structure)} />)}
    </View>
    <Row title={t.sources} onPress={() => router.push('/sources')} />
  </Page>;
}

export function PracticeScreen() {
  const { t, colors, sessions, preferences } = useStudy();
  const best = Math.max(0, ...sessions.map(session => session.score / findLesson(session.lesson_id).questions.length));
  return <Page>
    <Header title={t.practice} />
    <Row title="Clinical Lab" icon="stethoscope" testID="open-clinical"
      onPress={() => router.push('/clinical')} />
    <Row title="Memory Lab" icon="rectangle.on.rectangle" testID="open-memory"
      onPress={() => router.push('/memory')} />
    <Card>
      <Icon name="scope" size={30} color={colors.primary} />
      <Type variant="title">{t.identify}</Type>
      <Type tone="muted">{t.practiceIntro}</Type>
      <Button label={t.practiceStart} onPress={() => router.push('/session?mode=practice')} testID="start-practice" />
    </Card>
    <Row title={heartLesson.title[preferences.locale]} icon="heart"
      onPress={() => router.push({ pathname: '/session', params: { mode: 'practice', lesson: heartLesson.id } })} />
    <Stat icon="checkmark.circle" value={`${Math.round(best * 100)}%`} label={t.score} />
  </Page>;
}

export function ProfileScreen() {
  const { t, preferences, savePreferences, stats, sessions } = useStudy();
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  async function apply(value: typeof preferences) {
    setBusy(true);
    setFailed(false);
    try { await savePreferences(value); }
    catch { setFailed(true); }
    finally { setBusy(false); }
  }
  return <Page>
    <Header title={t.profile} subtitle={t.local} />
    <View style={styles.metrics}>
      <Stat icon="checkmark.seal" label={t.lessons} value={new Set(sessions.filter(session => session.kind === 'lesson').map(session => session.lesson_id)).size} />
      <Stat icon="sparkle" label={t.xp} value={stats.xp} />
    </View>
    <View style={vertical}>
      <Type variant="heading" accessibilityRole="header">{t.preferences}</Type>
      <Row title={t.edit} subtitle={`${t[preferences.level]} · ${preferences.minutes} ${t.min}`}
        icon="slider.horizontal.3" onPress={() => router.push('/preferences')} />
    </View>
    <View style={vertical}>
      <Type variant="heading" accessibilityRole="header">{t.language}</Type>
      {(['en', 'es'] as const).map(locale => <Row key={locale} title={locale === 'en' ? 'English' : 'Español'}
        selected={preferences.locale === locale} disabled={busy} testID={`profile-${locale}`}
        onPress={() => void apply({ ...preferences, locale })} />)}
    </View>
    <View style={vertical}>
      <Type variant="heading" accessibilityRole="header">{t.appearance}</Type>
      {appearances.map(appearance => <Row key={appearance} title={t[appearance]} selected={preferences.appearance === appearance}
        disabled={busy} testID={`appearance-${appearance}`} onPress={() => void apply({ ...preferences, appearance })} />)}
    </View>
    {failed && <Type tone="error" accessibilityRole="alert">{t.saveError}</Type>}
  </Page>;
}

const styles = StyleSheet.create({
  masthead: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  hero: { overflow: 'hidden', borderRadius: radius.feature, borderCurve: 'continuous', padding: space.inset, gap: space.inset },
  heroCopy: { gap: space.sm, width: '58%', minHeight: 121, justifyContent: 'center' },
  art: { position: 'absolute', right: 4, top: 0, bottom: 64, width: '47%', alignItems: 'center' },
  skeleton: { width: 104, height: 202, position: 'absolute', top: 5, opacity: 0.94, transform: [{ rotate: '8deg' }] },
  ring: { position: 'absolute', top: 19, width: 136, height: 136, borderRadius: 68, borderWidth: 1 },
  innerRing: { top: 35, width: 104, height: 104, borderRadius: 52 },
  line: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  metrics: { flexDirection: 'row', flexWrap: 'wrap', gap: space.md }
});

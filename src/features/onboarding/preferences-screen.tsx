import { useState } from 'react';
import { TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { strings } from '@/core/localization/strings';
import { durations, goals, interests, levels, validDate } from '@/core/progress';
import { useStudy } from '@/core/study-store';
import { Button, Header, Meter, Page, Row, Type, vertical } from '@/shared/ui';
import { radius, space } from '@/shared/theme';

export function PreferencesScreen({ editing = false }: { editing?: boolean }) {
  const { preferences, savePreferences, colors } = useStudy();
  const [draft, setDraft] = useState(preferences);
  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const t = strings[draft.locale];
  const titles = [t.welcome, t.level, t.interests, t.goal, t.pace, t.exam];
  const final = step === titles.length - 1;
  const dateInvalid = final && !validDate(draft.exam);

  async function advance() {
    if (busy || dateInvalid) return;
    if (!final) {
      setStep(step + 1);
      return;
    }
    setBusy(true);
    setFailed(false);
    try {
      await savePreferences(draft);
      if (editing) router.back();
      else router.replace('/today');
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  return <Page footer={<>
    {failed && <Type tone="error" accessibilityRole="alert">{t.saveError}</Type>}
    <Button label={final ? (editing ? t.save : t.done) : t.next} onPress={() => void advance()}
      disabled={busy || dateInvalid || (step === 2 && !draft.interests.length)} testID="setup-next" />
    {(step > 0 || editing) && <Button secondary label={step > 0 ? t.back : t.cancel}
      onPress={() => step > 0 ? setStep(step - 1) : router.back()} />}
  </>}>
    <View style={vertical}><Type variant="eyebrow" tone="primary">MEDORA</Type>
      <Meter value={(step + 1) / titles.length} label={`${step + 1} / ${titles.length}`} />
    </View>
    <Header title={titles[step]} subtitle={step === 0 ? t.chooseLanguage : step === 2 ? t.selectMany : undefined} />
    <View style={vertical}>
      {step === 0 && (['en', 'es'] as const).map(locale => <Row key={locale} testID={`locale-${locale}`}
        title={locale === 'en' ? 'English' : 'Español'} icon="globe" selected={locale === draft.locale}
        onPress={() => setDraft({ ...draft, locale })} />)}
      {step === 1 && levels.map(level => <Row key={level} testID={`level-${level}`} title={t[level]}
        selected={level === draft.level} onPress={() => setDraft({ ...draft, level })} />)}
      {step === 2 && interests.map(interest => <Row key={interest} testID={`interest-${interest}`} title={t[interest]}
        selected={draft.interests.includes(interest)} onPress={() => setDraft({ ...draft,
          interests: draft.interests.includes(interest) ? draft.interests.filter(item => item !== interest) : [...draft.interests, interest]
        })} />)}
      {step === 3 && goals.map(goal => <Row key={goal} testID={`goal-${goal}`} title={t[goal]}
        selected={goal === draft.goal} onPress={() => setDraft({ ...draft, goal })} />)}
      {step === 4 && durations.map(minutes => <Row key={minutes} testID={`minutes-${minutes}`} title={`${minutes} ${t.min}`}
        selected={minutes === draft.minutes} onPress={() => setDraft({ ...draft, minutes })} />)}
      {final && <>
        <Type tone="muted">{t.optional}</Type>
        <TextInput value={draft.exam} onChangeText={exam => setDraft({ ...draft, exam })}
          testID="exam-input" accessibilityLabel={t.exam} placeholder={draft.locale === 'es' ? 'AAAA-MM-DD' : 'YYYY-MM-DD'}
          placeholderTextColor={colors.muted} autoCorrect={false} autoCapitalize="none" maxLength={10}
          style={{ backgroundColor: colors.surface, color: colors.text, borderColor: colors.line, borderWidth: 1,
            borderRadius: radius.control, padding: space.base, minHeight: 52, fontSize: 17 }} />
        {dateInvalid && <Type tone="error" variant="small" accessibilityRole="alert">{t.invalidDate}</Type>}
      </>}
    </View>
  </Page>;
}

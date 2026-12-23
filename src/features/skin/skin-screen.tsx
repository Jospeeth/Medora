import { registeredBodySource } from '@/content/registered-body-catalog';
import { useAtlasTarget } from '@/features/anatomy/use-atlas-target';
import { useState } from 'react';
import { View } from 'react-native';
import { Redirect, router } from 'expo-router';
import { skinStructures } from '@/content/skin';
import { useStudy } from '@/core/study-store';
import { HeartViewer } from '@/features/study/heart/heart-viewer';
import { Button, Card, Header, Page, Type } from '@/shared/ui';
import { skinResponse, type ThermalCondition } from './thermoregulation';

const conditions = [
  { id: 'cold', en: 'Cold', es: 'Frío' },
  { id: 'neutral', en: 'Neutral', es: 'Neutro' },
  { id: 'heat', en: 'Heat', es: 'Calor' }
] as const;

export function SkinScreen() {
  const { target: initialTarget, mode: initialMode } = useAtlasTarget('/skin');
  const { preferences, colors, t } = useStudy();
  const locale = preferences.locale;
  const es = locale === 'es';
  const [selected, setSelected] = useState<(typeof skinStructures)[number]['id']>(skinStructures.find(item => item.id === initialTarget)?.id ?? 'epidermis');
  const [mode, setMode] = useState<'anatomy' | 'simulation' | 'registered'>(initialMode === 'simulation' ? 'simulation' : 'anatomy');
  const simulation = mode === 'simulation';
  const registered = mode === 'registered';
  const [condition, setCondition] = useState<ThermalCondition>('neutral');
  const [humid, setHumid] = useState(false);
  const response = skinResponse(condition, humid);
  const readings = [
    { label: es ? 'Flujo cutáneo' : 'Skin blood flow', value: response.bloodFlow },
    { label: es ? 'Sudoración reguladora' : 'Thermoregulatory sweating', value: response.sweat },
    { label: es ? 'Enfriamiento por evaporación' : 'Evaporative cooling', value: response.evaporation }
  ];

  if (!__DEV__) return <Redirect href="/" />;
  return <Page fixed={!simulation} footer={<Button secondary label={t.back} onPress={() => router.back()} />}>
    <Header title={es ? 'Piel en 3D' : '3D skin'} subtitle={registered ? (es ? 'Piel, sacro y cóccix del mismo sujeto' : 'Skin, sacrum and coccyx from one subject')
      : (es ? 'Corte didáctico sin escala' : 'Teaching cutaway, not to scale')} />
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      <Button label={es ? 'Anatomía' : 'Anatomy'} secondary={mode !== 'anatomy'} onPress={() => setMode('anatomy')} />
      <Button label={es ? 'Termorregulación' : 'Thermoregulation'} secondary={!simulation}
        testID="skin-simulation" onPress={() => setMode('simulation')} />
      {__DEV__ && process.env.EXPO_PUBLIC_MEDORA_REPORT_QA === '1' && <Button
        label={es ? 'Capas corporales · QA' : 'Body layers · QA'} secondary={!registered}
        testID="skin-body-layers" onPress={() => setMode('registered')} />}
    </View>
    {registered ? <><HeartViewer key="registered" fill registeredBody />
      <Type variant="small" tone="muted">{registeredBodySource}</Type></> : <HeartViewer fill={!simulation} onSelect={simulation ? undefined : id => { const item = skinStructures.find(structure => structure.id === id); if (item) setSelected(item.id); }} key={simulation ? 'simulation' : 'anatomy'} skin target={simulation
      ? condition === 'heat' ? 'eccrine' : 'vessels' : selected} />}
    {simulation ? <Card>
      <Type variant="heading">{es ? 'Respuesta térmica' : 'Thermal response'}</Type>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {conditions.map(item => <Button key={item.id} testID={`skin-${item.id}`}
          label={item[locale]} secondary={condition !== item.id} onPress={() => setCondition(item.id)} />)}
        <Button secondary={!humid} label={es ? 'Humedad alta' : 'High humidity'}
          testID="skin-humidity" accessibilityLabel={humid ? (es ? "Humedad alta activada" : "High humidity enabled") : (es ? "Humedad alta desactivada" : "High humidity disabled")} onPress={() => setHumid(!humid)} />
      </View>
      {readings.map(({ label, value }, index) => <View key={label} style={{ gap: 4 }}>
        <Type testID={`skin-reading-${index}`}>{label} · {Math.round(100 * value)} / 100</Type>
        <View style={{ height: 6, borderRadius: 3, backgroundColor: colors.line }}>
          <View style={{ height: 6, borderRadius: 3, width: `${value * 100}%`, backgroundColor: colors.primary }} />
        </View>
      </View>)}
      <Type>{condition === 'cold'
        ? (es ? 'La vasoconstricción reduce el flujo hacia la piel y ayuda a conservar calor.' : 'Vasoconstriction reduces skin blood flow and helps conserve heat.')
        : condition === 'heat'
          ? (es ? 'La vasodilatación aumenta el flujo cutáneo. El sudor enfría al evaporarse y la humedad alta dificulta esa evaporación.'
            : 'Vasodilation increases skin blood flow. Sweat cools as it evaporates, and high humidity limits evaporation.')
          : (es ? 'Compara el estado neutro con frío o calor.' : 'Compare the neutral state with cold or heat.')}</Type>
      <Type variant="small" tone="muted">{es ? 'Índices didácticos, sin unidades clínicas.' : 'Teaching indices without clinical units.'}</Type>
    </Card> : null}
  </Page>;
}

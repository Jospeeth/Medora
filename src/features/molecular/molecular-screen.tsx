import { useState } from 'react';
import { Linking, TextInput, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { aminoAcids } from '@/content/amino-acids';
import { molecularLesson } from '@/content/lessons';
import { useStudy } from '@/core/study-store';
import { Button, Card, Header, Page, Row, Type, vertical } from '@/shared/ui';
import { MoleculePlate } from './molecule-plate';
import { AlanineViewer } from './alanine-viewer';

const labels = {
  en: {
    intro: 'Explore the 20 standard amino acids and practice recognizing their structures.',
    search: 'Search by name or code', noResults: 'No amino acids match your search.', formula: 'Molecular formula',
    sideChain: 'Side chain', nonpolar: 'Nonpolar', polar: 'Polar, uncharged', basic: 'Basic', acidic: 'Acidic',
    nonessential: 'Nonessential', essential: 'Essential', conditional: 'Conditionally essential',
    structure: '2D structure', model: 'Explore L-alanine in 3D', conformer: 'PubChem conformer · ball-and-stick model',
    neutral: 'Conventional neutral form', start: 'Identify amino acids'
  },
  es: {
    intro: 'Explora los 20 aminoácidos estándar y practica cómo distinguir sus estructuras.',
    search: 'Buscar por nombre o código', noResults: 'No hay aminoácidos que coincidan con tu búsqueda.', formula: 'Fórmula molecular',
    sideChain: 'Cadena lateral', nonpolar: 'No polar', polar: 'Polar sin carga', basic: 'Básico', acidic: 'Ácido',
    nonessential: 'No esencial', essential: 'Esencial', conditional: 'Condicionalmente esencial',
    structure: 'Estructura 2D', model: 'Explorar L-alanina en 3D', conformer: 'Confórmero de PubChem · modelo de bolas y varillas',
    neutral: 'Representación en forma neutra', start: 'Identificar aminoácidos'
  }
};

const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

export function MolecularScreen() {
  const { acid } = useLocalSearchParams<{ acid?: string }>();
  const { t, preferences, colors, checkpoints } = useStudy();
  const [query, setQuery] = useState('');
  const locale = preferences.locale;
  const copy = labels[locale];
  const molecule = aminoAcids.find(item => item.id === acid);

  if (molecule) return <Page footer={<Button secondary label={t.back} onPress={() => router.back()} testID="molecule-back" />}>
    <Header title={molecule.name[locale]} overline={`${molecule.short} · ${molecule.code}`} subtitle={`${copy[molecule.group]} · ${copy[molecule.nutrition]}`} />
    <View style={vertical}>
      <Type variant="heading" accessibilityRole="header">{copy.structure}</Type>
      <MoleculePlate molecule={molecule} />
      <Type variant="small" tone="muted">{copy.neutral}</Type>
    </View>
    {molecule.code === 'A' && <Row title={copy.model} icon="cube" testID="open-alanine-model" onPress={() => router.push('/alanine-3d')} />}
    <Card>
      <Type variant="small" tone="muted">{copy.formula}</Type>
      <Type variant="title">{molecule.formula}</Type>
      <Type variant="small" tone="muted">{copy.sideChain}</Type>
      <Type selectable>{molecule.chain[locale]}</Type>
    </Card>
    <Row title="PubChem" subtitle={`CID ${molecule.cid}`} onPress={() => void Linking.openURL(molecule.source).catch(() => undefined)} />
    <Type variant="small" tone="muted">{t.contentStatus}</Type>
  </Page>;

  const search = normalize(query);
  const results = aminoAcids.filter(item => [item.name[locale], item.short, item.formula].some(value => normalize(value).includes(search))
    || normalize(item.code) === search);

  return <Page footer={<Button secondary label={t.back} onPress={() => router.back()} testID="molecular-back" />}>
    <Header title="Molecular Lab" subtitle={copy.intro} />
    <Button label={checkpoints[molecularLesson.id] ? t.resume : copy.start} icon="scope" testID="molecular-identify"
      onPress={() => router.push({ pathname: '/session', params: { lesson: molecularLesson.id } })} />
    <TextInput value={query} onChangeText={setQuery} autoCapitalize="none" autoCorrect={false}
      clearButtonMode="while-editing" placeholder={copy.search} placeholderTextColor={colors.muted}
      accessibilityLabel={copy.search} testID="molecular-search"
      style={{ minHeight: 48, paddingHorizontal: 14, paddingVertical: 10, color: colors.text, backgroundColor: colors.surface,
        borderColor: colors.line, borderWidth: 1, borderRadius: 12, fontSize: 17 }} />
    {results.length ? <View style={vertical}>
      {results.map(item => <Row key={item.id} title={item.name[locale]} subtitle={`${item.short} · ${item.code} · ${item.formula}`}
        testID={item.id} onPress={() => router.push({ pathname: '/molecular', params: { acid: item.id } })} />)}
    </View> : <Type tone="muted">{copy.noResults}</Type>}
  </Page>;
}

export function AlanineScreen() {
  const { t, preferences } = useStudy();
  const copy = labels[preferences.locale];
  return <Page footer={<Button secondary label={t.back} onPress={() => router.back()} testID="alanine-back" />}>
    <Header title={copy.model} subtitle={copy.conformer} />
    <AlanineViewer />
    <Row title="PubChem" subtitle="CID 5950" onPress={() => void Linking.openURL('https://pubchem.ncbi.nlm.nih.gov/compound/5950').catch(() => undefined)} />
  </Page>;
}

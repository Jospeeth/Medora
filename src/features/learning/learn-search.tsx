import { useEffect, useMemo, useState } from 'react';
import { TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useStudy } from '@/core/study-store';
import { Button, Disclosure, Row, Type, vertical } from '@/shared/ui';
import { interaction, radius, space } from '@/shared/theme';
import { searchIndex, searchTypes } from './search-catalog';
import { normalizeSearch, searchScore } from './search-ranking';

const facets = ['kind', 'system', 'organ', 'region'] as const;
type Facet = typeof facets[number];
const labels = {
  en: { kind: 'Content type', system: 'System', organ: 'Organ', region: 'Region' },
  es: { kind: 'Tipo de contenido', system: 'Sistema', organ: 'Órgano', region: 'Región' },
};

export function LearnSearch() {
  const { preferences: { locale }, colors } = useStudy();
  const db = useSQLiteContext();
  const es = locale === 'es';
  const [value, setValue] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [filters, setFilters] = useState<Partial<Record<Facet, string>>>({});
  const [limit, setLimit] = useState(12);
  const index = useMemo(() => searchIndex(locale), [locale]);
  const query = normalizeSearch(value);
  const facetValue = (item: typeof index[number], facet: Facet) =>
    facet === 'kind' ? searchTypes[item.kind][locale] : item[facet]?.[locale];
  const candidates = query ? index.map(item => ({ item, score: searchScore(query, item.normalizedTitle, item.context) }))
    .filter(result => result.score > 0).sort((a, b) => b.score - a.score || a.item.title[locale].localeCompare(b.item.title[locale], locale)) : [];
  const results = candidates.filter(({ item }) => facets.every(facet => !filters[facet] || filters[facet] === facetValue(item, facet)));

  useEffect(() => {
    let active = true;
    void db.getAllAsync<{ query: string }>('SELECT query FROM learn_search_history ORDER BY used_at DESC LIMIT 6')
      .then(rows => { if (active) setHistory(rows.map(row => row.query)); }).catch(() => undefined);
    return () => { active = false; };
  }, [db]);

  function change(next: string) {
    setValue(next);
    setFilters({});
    setLimit(12);
  }

  function remember() {
    if (!query) return;
    const display = value.trim();
    setHistory(previous => [display, ...previous.filter(item => normalizeSearch(item) !== query)].slice(0, 6));
    void db.withExclusiveTransactionAsync(async tx => {
      await tx.runAsync('INSERT OR REPLACE INTO learn_search_history (key, query, used_at) VALUES (?, ?, ?)', query, display, Date.now());
      await tx.runAsync('DELETE FROM learn_search_history WHERE key NOT IN (SELECT key FROM learn_search_history ORDER BY used_at DESC, rowid DESC LIMIT 6)');
    }).catch(() => undefined);
  }

  return <View style={vertical}>
    <TextInput testID="learn-search" accessibilityLabel={es ? 'Buscar en Aprender' : 'Search Learn'}
      placeholder={es ? 'Busca un órgano, estructura o lección' : 'Search for an organ, structure or lesson'}
      placeholderTextColor={colors.muted} value={value} onChangeText={change} onSubmitEditing={remember}
      returnKeyType="search" maxLength={120} clearButtonMode="while-editing"
      style={{ color: colors.text, backgroundColor: colors.surface, borderColor: colors.line, borderWidth: 1,
        borderRadius: radius.floating, minHeight: interaction.target, padding: space.md, fontSize: 17 }} />
    {!query && <Disclosure title={history.length ? (es ? 'Recientes' : 'Recent searches') : (es ? 'Sugerencias' : 'Suggestions')}>
      {(history.length ? history : es ? ['Corazón', 'Columna', 'Pulmones'] : ['Heart', 'Spine', 'Lungs'])
        .map(item => <Row key={item} title={item} onPress={() => change(item)} />)}
    </Disclosure>}
    {!!query && <>
      <Type variant="small" accessibilityLiveRegion="polite">{es ? `Resultados: ${results.length}` : `Results: ${results.length}`}</Type>
      {candidates.length > 0 && <Disclosure title={es ? 'Filtros' : 'Filters'}>
        {facets.map(facet => {
          const options = [...new Set(candidates.map(({ item }) => facetValue(item, facet)).filter((name): name is string => Boolean(name)))];
          return options.length > 0 && <Disclosure key={facet} title={labels[locale][facet]} subtitle={filters[facet]}>
            {options.sort((a, b) => a.localeCompare(b, locale)).map(name => <Row key={name} title={name}
              selected={filters[facet] === name} onPress={() => {
                setFilters(current => ({ ...current, [facet]: current[facet] === name ? undefined : name }));
                setLimit(12);
              }} />)}
          </Disclosure>;
        })}
      </Disclosure>}
      {results.length === 0 && <Type>{es ? 'Prueba con otro término o ajusta los filtros.' : 'Try another term or adjust the filters.'}</Type>}
      {results.slice(0, limit).map(({ item }) => <Row key={item.id} title={item.title[locale]}
        titleContent={item.title[locale].split(/(\s+)/u).map((word, index) =>
          normalizeSearch(word) && query.split(' ').some(token => normalizeSearch(word).startsWith(token))
            ? <Type key={index} variant="heading" tone="primary">{word}</Type> : word)}
        subtitle={[searchTypes[item.kind][locale], item.system?.[locale]].filter(Boolean).join(' · ')}
        testID={`learn-search-result-${item.id}`} onPress={() => { remember(); router.push(item.href); }} />)}
      {results.length > limit && <Button secondary label={es ? 'Más resultados' : 'More results'} onPress={() => setLimit(limit + 12)} />}
    </>}
  </View>;
}

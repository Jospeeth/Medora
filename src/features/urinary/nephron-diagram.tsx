import { View } from 'react-native';
import { useStudy } from '@/core/study-store';
import { Type } from '@/shared/ui';

export function NephronDiagram({ tubular, progress }: { tubular: boolean; progress: number }) {
  const { colors, preferences } = useStudy();
  const es = preferences.locale === 'es';
  // The schematic separates the two compartments. The blue marker represents
  // water/small solutes, and the red marker stays in the vascular compartment.
  const y = tubular ? 64 - 47 * progress : 17 + 47 * progress;
  const x = (tubular ? 22 : 15) + 65 * progress;
  const width = `${x}%` as const;

  return <View accessible accessibilityRole="image" accessibilityLabel={tubular
    ? (es ? 'Esquema. En la reabsorción, agua y solutos pasan del túbulo a la sangre. En la secreción, otras sustancias siguen el sentido inverso.'
      : 'Schematic. In reabsorption, water and solutes move from the tubule to blood. In secretion, other substances move in the reverse direction.')
    : (es ? 'Esquema. Agua y solutos pequeños atraviesan la barrera hacia el espacio de Bowman. Las células pasan de largo por el capilar.'
      : 'Schematic. Water and small solutes cross into Bowman’s space. Blood cells continue through the capillary.')}
    style={{ gap: 6 }} testID="urinary-nephron">
    <Type variant="small">{es ? (tubular ? 'Sangre capilar' : 'Capilar glomerular') : (tubular ? 'Capillary blood' : 'Glomerular capillary')}</Type>
    <View style={{ height: 88, borderRadius: 12, borderWidth: 1, overflow: 'hidden', borderColor: colors.line }}>
      <View style={{ flex: 1, backgroundColor: '#82394333', borderBottomWidth: 1, borderStyle: 'dashed', borderColor: colors.line }} />
      <View style={{ flex: 1, backgroundColor: '#2776A933' }} />
      <View style={{ position: 'absolute', left: width, top: 12, width: 12, height: 12, borderRadius: 6, backgroundColor: '#C74757' }} />
      <View style={{ position: 'absolute', left: width, top: y, width: 10, height: 10, borderRadius: 5, backgroundColor: '#32B3E7' }} />
      {tubular && <View style={{ position: 'absolute', left: `${90 - 63 * progress}%`, top: 17 + 47 * progress,
        width: 8, height: 8, borderRadius: 4, backgroundColor: '#DB912D' }} />}
    </View>
    <Type variant="small">{es ? (tubular ? 'Líquido tubular' : 'Espacio de Bowman') : (tubular ? 'Tubular fluid' : 'Bowman’s space')}</Type>
    <Type variant="small" tone="muted">{es ? 'Esquema ampliado de la nefrona' : 'Magnified nephron schematic'}</Type>
  </View>;
}

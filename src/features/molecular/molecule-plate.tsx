import { Image, View } from 'react-native';
import type { AminoAcid } from '@/content/amino-acids';
import { useStudy } from '@/core/study-store';
import { radius } from '@/shared/theme';
import { depictions } from './depictions';

export function MoleculePlate({ molecule, quiz = false, compact = false }: { molecule: AminoAcid; quiz?: boolean; compact?: boolean }) {
  const { colors, preferences } = useStudy();
  const en = preferences.locale === 'en';
  const label = quiz ? (en ? 'Unlabeled structural formula' : 'Fórmula estructural sin nombre')
    : `${en ? 'Structural formula' : 'Fórmula estructural'} · ${molecule.name[preferences.locale]}`;
  return <View style={{ borderRadius: radius.card, borderWidth: 1, borderColor: colors.line, overflow: 'hidden', backgroundColor: '#FFFFFF' }}>
    <Image accessible accessibilityLabel={label} testID="molecule-2d" resizeMode="contain" source={depictions[molecule.cid]}
      style={{ width: '100%', height: quiz || compact ? 156 : 228 }} />
  </View>;
}

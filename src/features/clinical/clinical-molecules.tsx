import { useState } from 'react';
import { aminoAcids } from '@/content/amino-acids';
import { useStudy } from '@/core/study-store';
import { MoleculePlate } from '@/features/molecular/molecule-plate';
import { Card, Row, Type } from '@/shared/ui';

const aromaticMolecules = aminoAcids.filter(acid => acid.short === 'Phe' || acid.short === 'Tyr');

const branchedMolecules = aminoAcids.filter(acid => acid.short === 'Leu' || acid.short === 'Ile' || acid.short === 'Val');

const renalMolecules = aminoAcids.filter(acid => acid.short === 'Gln' || acid.short === 'Glu');
const sulfurMolecules = aminoAcids.filter(acid => acid.short === 'Cys' || acid.short === 'Met');
const collagenMolecules = aminoAcids.filter(acid => acid.short === 'Gly' || acid.short === 'Ala');
const comparisons = {
  collagen: { molecules: collagenMolecules, title: { es: 'Compara el tamaño de las cadenas laterales', en: 'Compare side-chain size' } },
  sulfur: { molecules: sulfurMolecules, title: { es: 'Compara los grupos con azufre', en: 'Compare sulfur-containing groups' } },
  aromatic: { molecules: aromaticMolecules, title: { es: 'Compara los anillos aromáticos', en: 'Compare the aromatic rings' } },
  branched: { molecules: branchedMolecules, title: { es: 'Compara las cadenas ramificadas', en: 'Compare branched side chains' } },
  renal: { molecules: renalMolecules, title: { es: 'Compara los grupos terminales', en: 'Compare terminal groups' } }
};

export function ClinicalMolecules({ comparison = 'aromatic' }: { comparison?: keyof typeof comparisons }) {
  const { preferences } = useStudy();
  const locale = preferences.locale;
  const { molecules, title } = comparisons[comparison];
  const [selected, setSelected] = useState(molecules[0]);

  return <Card>
    <Type variant="heading">{title[locale]}</Type>
    {molecules.map(acid => <Row key={acid.id} title={acid.name[locale]} subtitle={acid.short}
      selected={selected.id === acid.id} onPress={() => setSelected(acid)} testID={`clinical-${acid.id}`} />)}
    <MoleculePlate molecule={selected} compact />
    <Type testID="clinical-molecule-chain">{selected.name[locale]} · {selected.chain[locale]}</Type>
  </Card>;
}

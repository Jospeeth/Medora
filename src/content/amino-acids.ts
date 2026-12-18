import data from './amino-acid-data.json';
import conformer from './alanine-conformer.json';

const entries = [
  [5950, 'A', 'Ala', 'Alanine', 'Alanina', 'nonpolar', 'nonessential', '–CH₃'],
  [6322, 'R', 'Arg', 'Arginine', 'Arginina', 'basic', 'conditional', '–(CH₂)₃–NH–C(=NH)–NH₂'],
  [6267, 'N', 'Asn', 'Asparagine', 'Asparagina', 'polar', 'nonessential', '–CH₂–CONH₂'],
  [5960, 'D', 'Asp', 'Aspartic acid', 'Ácido aspártico', 'acidic', 'nonessential', '–CH₂–COOH'],
  [5862, 'C', 'Cys', 'Cysteine', 'Cisteína', 'polar', 'conditional', '–CH₂–SH'],
  [33032, 'E', 'Glu', 'Glutamic acid', 'Ácido glutámico', 'acidic', 'nonessential', '–(CH₂)₂–COOH'],
  [5961, 'Q', 'Gln', 'Glutamine', 'Glutamina', 'polar', 'conditional', '–(CH₂)₂–CONH₂'],
  [750, 'G', 'Gly', 'Glycine', 'Glicina', 'nonpolar', 'conditional', '–H'],
  [6274, 'H', 'His', 'Histidine', 'Histidina', 'basic', 'essential', '–CH₂–imidazole'],
  [6306, 'I', 'Ile', 'Isoleucine', 'Isoleucina', 'nonpolar', 'essential', '–CH(CH₃)–CH₂–CH₃'],
  [6106, 'L', 'Leu', 'Leucine', 'Leucina', 'nonpolar', 'essential', '–CH₂–CH(CH₃)₂'],
  [5962, 'K', 'Lys', 'Lysine', 'Lisina', 'basic', 'essential', '–(CH₂)₄–NH₂'],
  [6137, 'M', 'Met', 'Methionine', 'Metionina', 'nonpolar', 'essential', '–(CH₂)₂–S–CH₃'],
  [6140, 'F', 'Phe', 'Phenylalanine', 'Fenilalanina', 'nonpolar', 'essential', '–CH₂–C₆H₅'],
  [145742, 'P', 'Pro', 'Proline', 'Prolina', 'nonpolar', 'conditional', '–(CH₂)₃–N'],
  [5951, 'S', 'Ser', 'Serine', 'Serina', 'polar', 'nonessential', '–CH₂–OH'],
  [6288, 'T', 'Thr', 'Threonine', 'Treonina', 'polar', 'essential', '–CH(OH)–CH₃'],
  [6305, 'W', 'Trp', 'Tryptophan', 'Triptófano', 'nonpolar', 'essential', '–CH₂–indole'],
  [6057, 'Y', 'Tyr', 'Tyrosine', 'Tirosina', 'polar', 'conditional', '–CH₂–C₆H₄–OH'],
  [6287, 'V', 'Val', 'Valine', 'Valina', 'nonpolar', 'essential', '–CH(CH₃)₂']
] as const;

export const aminoAcids = entries.map(([cid, code, short, en, es, group, nutrition, chain]) => ({
  cid, id: `amino-${short.toLowerCase()}`, code, short, name: { en, es }, group, nutrition,
  chain: { en: chain, es: chain.replace('imidazole', 'imidazol').replace('indole', 'indol') },
  ...data[cid],
  source: `https://pubchem.ncbi.nlm.nih.gov/compound/${cid}`
}));

export type AminoAcid = (typeof aminoAcids)[number];
export const alanineConformer = conformer;

export function identificationChoices(index: number, count: number) {
  const choices = [0, 3, 7, 13].map(offset => (index + offset) % count);
  const shift = index % choices.length;
  return [...choices.slice(shift), ...choices.slice(0, shift)];
}

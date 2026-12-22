export const normalizeSearch = (value: string) => value.normalize('NFD')
  .replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

const synonyms = [
  ['corazon', 'cardiaco', 'cardiovascular', 'heart', 'cardiac'],
  ['hueso', 'bone', 'oseo', 'osteologia', 'osteology', 'skeleton', 'esqueleto'],
  ['renal', 'rinon', 'rinones', 'kidney', 'kidneys'],
  ['pulmon', 'pulmones', 'lung', 'lungs', 'pulmonary', 'pulmonar'],
  ['cubito', 'ulna'], ['rotula', 'patella'], ['encefalo', 'brain'],
] as const;

// A single substitution, insertion, deletion or adjacent transposition.
function closeWord(query: string, word: string) {
  if (query.length < 4 || Math.abs(query.length - word.length) > 1) return false;
  let first = 0;
  while (first < query.length && query[first] === word[first]) first++;
  if (query.length === word.length) {
    return query.slice(first + 1) === word.slice(first + 1)
      || (query[first] === word[first + 1] && query[first + 1] === word[first]
        && query.slice(first + 2) === word.slice(first + 2));
  }
  const [longer, shorter] = query.length > word.length ? [query, word] : [word, query];
  return longer.slice(first + 1) === shorter.slice(first);
}

export function searchScore(query: string, title: string, context: string) {
  if (!query) return 0;
  if (title === query) return 1000;
  if (title.startsWith(query)) return 800;
  if (title.includes(query)) return 650;
  const titleWords = title.split(' ');
  const words = context.split(' ');
  let score = 0;
  for (const token of query.split(' ')) {
    const alternatives: readonly string[] | undefined = synonyms.find(group => (group as readonly string[]).includes(token));
    if (titleWords.some(word => word.startsWith(token))) score += 50;
    else if (words.some(word => word.startsWith(token))) score += 25;
    else if (alternatives?.some(term => titleWords.includes(term))) score += 20;
    else if (alternatives?.some(term => words.includes(term))) score += 12;
    else if (titleWords.some(word => closeWord(token, word))) score += 10;
    else if (words.some(word => closeWord(token, word))) score += 5;
    else return 0;
  }
  return score / query.split(' ').length;
}

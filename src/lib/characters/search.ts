import type { CharacterSummary } from './types';

// minúsculas y sin tildes, así "obi wan" encuentra "Obi-Wan" y "padme" a "Padmé"
export function normalizeText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[-_]/g, ' ')
    .toLowerCase()
    .trim();
}

export function filterCharactersByName(
  characters: readonly CharacterSummary[],
  term: string,
): CharacterSummary[] {
  const needle = normalizeText(term);
  if (!needle) return [...characters];

  return characters.filter((character) => normalizeText(character.name ?? '').includes(needle));
}

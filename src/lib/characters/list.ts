import type { CharacterSummary } from './types';

// Las listas de GraphQL vienen tipadas como (T | null)[] | null, acá las limpiamos
export function compactPeople(
  people: ReadonlyArray<CharacterSummary | null> | null | undefined,
): CharacterSummary[] {
  return (people ?? []).filter((person): person is CharacterSummary => person != null);
}

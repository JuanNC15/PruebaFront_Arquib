import type { CharacterCardFieldsFragment } from '@/gql/graphql';

export type CharacterSummary = CharacterCardFieldsFragment;

export type FilmBadge = {
  id: string;
  title: string;
  episodeID: number | null;
};

/** id de personaje -> películas donde aparece */
export type FilmsByCharacter = ReadonlyMap<string, readonly FilmBadge[]>;

'use client';

import { useMemo } from 'react';
import { useQuery } from '@apollo/client/react';
import { GetFilmsIndexQuery } from '@/graphql/queries';
import { buildFilmsByCharacter } from '@/lib/characters/filmsIndex';
import type { FilmsByCharacter } from '@/lib/characters/types';

// Si esta query falla no rompemos nada, las tarjetas simplemente
// se muestran sin las películas.
export function useFilmsIndex(): FilmsByCharacter {
  const { data } = useQuery(GetFilmsIndexQuery);
  return useMemo(() => buildFilmsByCharacter(data), [data]);
}

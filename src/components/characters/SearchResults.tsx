'use client';

import { useMemo } from 'react';
import { NetworkStatus } from '@apollo/client';
import { useQuery } from '@apollo/client/react';
import { Button } from 'antd';
import { SearchCharactersQuery } from '@/graphql/queries';
import { compactPeople } from '@/lib/characters/list';
import { filterCharactersByName } from '@/lib/characters/search';
import type { FilmsByCharacter } from '@/lib/characters/types';
import { EmptyState, ErrorState } from '@/components/ui/StatusMessage';
import { CharacterGrid } from './CharacterGrid';
import styles from './CharacterList.module.css';

type Props = {
  term: string;
  onClear: () => void;
  filmsByCharacter?: FilmsByCharacter;
};

export function SearchResults({ term, onClear, filmsByCharacter }: Props) {
  const { data, error, refetch, networkStatus } = useQuery(SearchCharactersQuery, {
    notifyOnNetworkStatusChange: true,
  });

  const results = useMemo(
    () => filterCharactersByName(compactPeople(data?.allPeople?.people), term),
    [data, term],
  );

  if (!data && !error) {
    return (
      <div aria-busy="true">
        <p className="sr-only" role="status">
          Buscando personajes…
        </p>
        <CharacterGrid characters={[]} loadingCount={6} />
      </div>
    );
  }

  if (error && !data) {
    return (
      <ErrorState
        title="La búsqueda falló"
        description="No pudimos traer los personajes para buscar. Inténtalo otra vez."
        onRetry={() => void refetch().catch(() => undefined)}
        retrying={networkStatus === NetworkStatus.refetch}
      />
    );
  }

  if (results.length === 0) {
    return (
      <EmptyState
        title={`Nada por aquí para “${term}”`}
        description="Revisa cómo lo escribiste o prueba con otra parte del nombre."
        action={<Button onClick={onClear}>Limpiar búsqueda</Button>}
      />
    );
  }

  return (
    <div className={styles.wrapper}>
      <p className={styles.counter} role="status">
        {results.length === 1 ? '1 personaje encontrado' : `${results.length} personajes encontrados`}
      </p>
      <CharacterGrid characters={results} filmsByCharacter={filmsByCharacter} />
    </div>
  );
}

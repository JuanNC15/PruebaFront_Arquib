'use client';

import { useCallback, useState } from 'react';
import { NetworkStatus } from '@apollo/client';
import { useQuery } from '@apollo/client/react';
import { Alert, Button } from 'antd';
import { GetCharactersQuery } from '@/graphql/queries';
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';
import { compactPeople } from '@/lib/characters/list';
import type { FilmsByCharacter } from '@/lib/characters/types';
import { EmptyState, ErrorState } from '@/components/ui/StatusMessage';
import { CharacterGrid } from './CharacterGrid';
import styles from './CharacterList.module.css';

export const PAGE_SIZE = 12;

type Props = {
  filmsByCharacter?: FilmsByCharacter;
};

export function PaginatedCharacters({ filmsByCharacter }: Props) {
  const { data, error, fetchMore, refetch, networkStatus } = useQuery(GetCharactersQuery, {
    variables: { first: PAGE_SIZE },
    notifyOnNetworkStatusChange: true,
  });
  // fetchMore no deja el error en `error`, así que lo manejamos aparte
  const [loadMoreFailed, setLoadMoreFailed] = useState(false);

  const connection = data?.allPeople;
  const people = compactPeople(connection?.people);
  const total = connection?.totalCount ?? people.length;
  const endCursor = connection?.pageInfo.endCursor ?? null;
  const hasNextPage = connection?.pageInfo.hasNextPage ?? false;
  const isFetchingMore = networkStatus === NetworkStatus.fetchMore;

  const loadMore = useCallback(() => {
    if (!hasNextPage || isFetchingMore) return;
    setLoadMoreFailed(false);
    fetchMore({ variables: { after: endCursor } }).catch(() => setLoadMoreFailed(true));
  }, [endCursor, fetchMore, hasNextPage, isFetchingMore]);

  const sentinelRef = useInfiniteScroll<HTMLDivElement>({
    enabled: hasNextPage && !isFetchingMore && !loadMoreFailed,
    onLoadMore: loadMore,
  });

  // Primera carga
  if (!data && !error) {
    return (
      <div aria-busy="true">
        <p className="sr-only" role="status">
          Cargando personajes…
        </p>
        <CharacterGrid characters={[]} loadingCount={PAGE_SIZE} />
      </div>
    );
  }

  if (error && !data) {
    return (
      <ErrorState
        title="No pudimos conectar con el archivo"
        description="Hubo un problema consultando la API de Star Wars. Revisa tu conexión e inténtalo de nuevo."
        onRetry={() => void refetch().catch(() => undefined)}
        retrying={networkStatus === NetworkStatus.refetch}
      />
    );
  }

  if (people.length === 0) {
    return (
      <EmptyState
        title="No hay personajes para mostrar"
        description="La API respondió, pero sin resultados. Prueba recargar en unos minutos."
      />
    );
  }

  return (
    <div className={styles.wrapper}>
      <CharacterGrid
        characters={people}
        filmsByCharacter={filmsByCharacter}
        loadingCount={isFetchingMore ? 3 : 0}
      />

      <div ref={sentinelRef} aria-hidden="true" />

      <div className={styles.footer}>
        <p className={styles.counter} aria-live="polite">
          Mostrando {people.length} de {total} personajes
        </p>

        {loadMoreFailed && (
          <Alert
            type="error"
            showIcon
            title="No se pudieron cargar más personajes."
            action={
              <Button size="small" onClick={loadMore}>
                Reintentar
              </Button>
            }
          />
        )}

        {hasNextPage && !loadMoreFailed && (
          <Button onClick={loadMore} loading={isFetchingMore} size="large">
            {isFetchingMore ? 'Cargando…' : 'Cargar más personajes'}
          </Button>
        )}

        {!hasNextPage && <p className={styles.end}>Llegaste al final del archivo.</p>}
      </div>
    </div>
  );
}

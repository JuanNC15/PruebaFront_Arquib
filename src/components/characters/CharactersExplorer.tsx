'use client';

import { useState } from 'react';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { useFilmsIndex } from '@/hooks/useFilmsIndex';
import { PaginatedCharacters } from './PaginatedCharacters';
import { SearchBar } from './SearchBar';
import { SearchResults } from './SearchResults';
import styles from './CharactersExplorer.module.css';

export function CharactersExplorer() {
  const filmsByCharacter = useFilmsIndex();
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebouncedValue(search.trim(), 350);
  const isSearching = debouncedSearch.length > 0;

  return (
    <section aria-labelledby="explorer-title" className={styles.explorer}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Base de datos de la galaxia</p>
        <h1 id="explorer-title" className={styles.title}>
          Personajes
        </h1>
        <p className={styles.lead}>
          Elige un personaje para ver en qué películas aparece, quién las dirigió y qué planetas se
          visitan en ellas.
        </p>
      </header>

      <SearchBar value={search} onChange={setSearch} pending={search.trim() !== debouncedSearch} />

      {/* Al buscar se cambia a la lista completa filtrada. Las páginas que ya
          se habían cargado siguen en el caché de Apollo, así que al limpiar
          la búsqueda el listado vuelve tal como estaba. */}
      {isSearching ? (
        <SearchResults
          term={debouncedSearch}
          onClear={() => setSearch('')}
          filmsByCharacter={filmsByCharacter}
        />
      ) : (
        <PaginatedCharacters filmsByCharacter={filmsByCharacter} />
      )}
    </section>
  );
}

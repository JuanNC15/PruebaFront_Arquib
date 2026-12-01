'use client';

import { useFilmsIndex } from '@/hooks/useFilmsIndex';
import { PaginatedCharacters } from './PaginatedCharacters';
import styles from './CharactersExplorer.module.css';

export function CharactersExplorer() {
  const filmsByCharacter = useFilmsIndex();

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

      <PaginatedCharacters filmsByCharacter={filmsByCharacter} />
    </section>
  );
}

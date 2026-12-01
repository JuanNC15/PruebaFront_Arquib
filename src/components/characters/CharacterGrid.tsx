import type { CharacterSummary, FilmsByCharacter } from '@/lib/characters/types';
import { CharacterCard } from './CharacterCard';
import { CharacterCardSkeleton } from './CharacterCardSkeleton';
import styles from './CharacterGrid.module.css';

type Props = {
  characters: readonly CharacterSummary[];
  filmsByCharacter?: FilmsByCharacter;
  /** cuántas tarjetas fantasma agregar al final mientras carga */
  loadingCount?: number;
};

export function CharacterGrid({ characters, filmsByCharacter, loadingCount = 0 }: Props) {
  return (
    <ul className={styles.grid}>
      {characters.map((character) => (
        <li key={character.id}>
          <CharacterCard character={character} films={filmsByCharacter?.get(character.id)} />
        </li>
      ))}
      {Array.from({ length: loadingCount }, (_, index) => (
        <li key={`skeleton-${index}`}>
          <CharacterCardSkeleton />
        </li>
      ))}
    </ul>
  );
}

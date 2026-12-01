import Link from 'next/link';
import { formatEpisode, formatGender, getInitials, hasValue } from '@/lib/characters/format';
import { characterPath } from '@/lib/characters/routes';
import type { CharacterSummary, FilmBadge } from '@/lib/characters/types';
import styles from './CharacterCard.module.css';

type Props = {
  character: CharacterSummary;
  films?: readonly FilmBadge[];
};

export function CharacterCard({ character, films = [] }: Props) {
  const name = character.name ?? 'Personaje sin nombre';
  const titleId = `character-${character.id}`;

  // la API a veces no manda estos datos, solo mostramos lo que haya
  const details = [
    hasValue(character.gender) ? formatGender(character.gender) : null,
    hasValue(character.birthYear) ? character.birthYear : null,
    character.homeworld?.name ?? null,
  ].filter(Boolean);

  return (
    <article className={styles.card} aria-labelledby={titleId}>
      <div className={styles.avatar} aria-hidden="true">
        {getInitials(name)}
      </div>

      <div className={styles.body}>
        <h3 id={titleId} className={styles.name}>
          {name}
        </h3>
        {details.length > 0 && <p className={styles.details}>{details.join(' · ')}</p>}

        {films.length > 0 ? (
          <>
            <p className={styles.filmCount}>
              Aparece en {films.length} {films.length === 1 ? 'película' : 'películas'}
            </p>
            <ul className={styles.episodes} aria-label={`Películas de ${name}`}>
              {films.map((film) => (
                <li key={film.id} className={styles.episode} title={film.title}>
                  {formatEpisode(film.episodeID)}
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className={styles.filmCount}>Ficha disponible</p>
        )}
      </div>

      {/* El link se estira sobre toda la tarjeta con CSS, pero sigue siendo
          un único elemento enfocable para teclado y lectores de pantalla */}
      <Link href={characterPath(character.id)} scroll={false} className={styles.cta}>
        Ver detalle<span className="sr-only"> de {name}</span>
      </Link>
    </article>
  );
}

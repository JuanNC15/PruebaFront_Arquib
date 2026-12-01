'use client';

import { Tag } from 'antd';
import { EnvironmentOutlined, VideoCameraOutlined } from '@ant-design/icons';
import type { CharacterDetail } from '@/lib/characters/detail';
import {
  formatEpisode,
  formatGender,
  formatMeasure,
  formatText,
  getInitials,
  hasValue,
} from '@/lib/characters/format';
import { ShareButton } from './ShareButton';
import styles from './CharacterDetail.module.css';

type Props = {
  character: CharacterDetail;
};

function plural(count: number, singular: string, pluralWord: string) {
  return count === 1 ? singular : pluralWord;
}

export function CharacterDetailView({ character }: Props) {
  const bio = [
    { label: 'Género', value: character.gender, text: formatGender(character.gender) },
    { label: 'Año de nacimiento', value: character.birthYear, text: formatText(character.birthYear) },
    { label: 'Altura', value: character.height, text: formatMeasure(character.height, 'cm') },
    { label: 'Peso', value: character.mass, text: formatMeasure(character.mass, 'kg') },
    { label: 'Planeta natal', value: character.homeworld, text: formatText(character.homeworld) },
    { label: 'Especie', value: character.species, text: formatText(character.species) },
    { label: 'Color de pelo', value: character.hairColor, text: formatText(character.hairColor) },
    { label: 'Color de ojos', value: character.eyeColor, text: formatText(character.eyeColor) },
    { label: 'Color de piel', value: character.skinColor, text: formatText(character.skinColor) },
  ];
  const hasBio = bio.some((item) => hasValue(item.value));
  const extras = [...character.starships, ...character.vehicles];

  return (
    <article className={styles.detail} aria-labelledby="character-name">
      <header className={styles.hero}>
        <div className={styles.avatar} aria-hidden="true">
          {getInitials(character.name)}
        </div>
        <div className={styles.heroText}>
          <h2 id="character-name" className={styles.name}>
            {character.name}
          </h2>
          <ul className={styles.stats} aria-label="Resumen">
            <li>
              <strong>{character.films.length}</strong>{' '}
              {plural(character.films.length, 'película', 'películas')}
            </li>
            <li>
              <strong>{character.planets.length}</strong>{' '}
              {plural(character.planets.length, 'planeta', 'planetas')}
            </li>
            <li>
              <strong>{character.directors.length}</strong>{' '}
              {plural(character.directors.length, 'director', 'directores')}
            </li>
          </ul>
        </div>
        <ShareButton name={character.name} />
      </header>

      <section aria-labelledby="bio-title" className={styles.section}>
        <h3 id="bio-title" className={styles.sectionTitle}>
          Datos
        </h3>
        {hasBio ? (
          <dl className={styles.bio}>
            {bio.map((item) => (
              <div key={item.label} className={styles.bioItem}>
                <dt>{item.label}</dt>
                <dd className={hasValue(item.value) ? undefined : styles.muted}>{item.text}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className={styles.muted}>
            La API no tiene datos biográficos de este personaje por ahora (género, altura, planeta
            natal…).
          </p>
        )}
      </section>

      <section aria-labelledby="films-title" className={styles.section}>
        <h3 id="films-title" className={styles.sectionTitle}>
          Películas
        </h3>
        {character.films.length === 0 ? (
          <p className={styles.muted}>No encontramos películas asociadas a este personaje.</p>
        ) : (
          <ol className={styles.films}>
            {character.films.map((film) => (
              <li key={film.id} className={styles.film}>
                <div className={styles.filmHeader}>
                  <span className={styles.episode}>{formatEpisode(film.episodeID)}</span>
                  <h4 className={styles.filmTitle}>
                    {film.title}
                    {film.year && <span className={styles.year}> ({film.year})</span>}
                  </h4>
                </div>
                <p className={styles.director}>
                  <VideoCameraOutlined aria-hidden /> Dirigida por{' '}
                  <strong>{film.director ?? 'director desconocido'}</strong>
                </p>
                {film.planets.length > 0 && (
                  <ul className={styles.tags} aria-label={`Planetas que aparecen en ${film.title}`}>
                    {film.planets.map((planet) => (
                      <li key={planet.id}>
                        <Tag className={styles.planetTag} icon={<EnvironmentOutlined aria-hidden />}>
                          {planet.name}
                        </Tag>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        )}
      </section>

      {character.planets.length > 0 && (
        <section aria-labelledby="planets-title" className={styles.section}>
          <h3 id="planets-title" className={styles.sectionTitle}>
            Todos los planetas de sus películas
          </h3>
          <ul className={styles.tags}>
            {character.planets.map((planet) => (
              <li key={planet.id}>
                <Tag className={styles.summaryTag}>{planet.name}</Tag>
              </li>
            ))}
          </ul>
        </section>
      )}

      {extras.length > 0 && (
        <section aria-labelledby="ships-title" className={styles.section}>
          <h3 id="ships-title" className={styles.sectionTitle}>
            Naves y vehículos
          </h3>
          <ul className={styles.tags}>
            {extras.map((item) => (
              <li key={item.id}>
                <Tag>{item.name}</Tag>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}

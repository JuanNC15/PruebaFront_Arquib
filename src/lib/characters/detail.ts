import type { FilmFieldsFragment, GetCharacterDetailQuery } from '@/gql/graphql';
import { formatYear } from './format';

export type NamedEntity = { id: string; name: string };

export type CharacterFilm = {
  id: string;
  title: string;
  episodeID: number | null;
  year: string | null;
  director: string | null;
  planets: NamedEntity[];
};

export type CharacterDetail = {
  id: string;
  name: string;
  gender: string | null;
  birthYear: string | null;
  height: number | null;
  mass: number | null;
  hairColor: string | null;
  skinColor: string | null;
  eyeColor: string | null;
  homeworld: string | null;
  species: string | null;
  films: CharacterFilm[];
  /** planetas sin repetir de todas sus películas */
  planets: NamedEntity[];
  directors: string[];
  starships: NamedEntity[];
  vehicles: NamedEntity[];
};

type Maybe<T> = T | null | undefined;

function toNamedList(items: Maybe<ReadonlyArray<Maybe<{ id: string; name: string | null }>>>): NamedEntity[] {
  return (items ?? [])
    .filter((item): item is { id: string; name: string | null } => item != null)
    .map((item) => ({ id: item.id, name: item.name ?? 'Sin nombre' }));
}

function toFilm(film: FilmFieldsFragment): CharacterFilm {
  return {
    id: film.id,
    title: film.title ?? 'Película sin título',
    episodeID: film.episodeID,
    year: formatYear(film.releaseDate),
    director: film.director,
    planets: toNamedList(film.planetConnection?.planets),
  };
}

function uniqueById<T extends { id: string }>(items: T[]): T[] {
  const seen = new Map<string, T>();
  for (const item of items) {
    if (!seen.has(item.id)) seen.set(item.id, item);
  }
  return [...seen.values()];
}

/**
 * Pasa la respuesta de GraphQL a un objeto plano y fácil de pintar.
 *
 * Ojo con las películas: lo normal sería usar person.filmConnection, pero hoy
 * el endpoint lo devuelve vacío. Si pasa eso, las buscamos al revés: en
 * allFilms nos quedamos con las que tienen a este personaje en su reparto.
 */
export function toCharacterDetail(data: GetCharacterDetailQuery): CharacterDetail | null {
  const person = data.person;
  if (!person) return null;

  const ownFilms = (person.filmConnection?.films ?? []).filter((film) => film != null);
  const filmsFromIndex = (data.allFilms?.films ?? []).filter(
    (film) => film?.characterConnection?.characters?.some((character) => character?.id === person.id) ?? false,
  );
  const rawFilms = ownFilms.length > 0 ? ownFilms : filmsFromIndex;

  const films = rawFilms
    .filter((film) => film != null)
    .map(toFilm)
    .sort((a, b) => (a.episodeID ?? 99) - (b.episodeID ?? 99));

  const directors = [...new Set(films.map((film) => film.director).filter((d): d is string => !!d))];

  return {
    id: person.id,
    name: person.name ?? 'Personaje sin nombre',
    gender: person.gender,
    birthYear: person.birthYear,
    height: person.height,
    mass: person.mass,
    hairColor: person.hairColor,
    skinColor: person.skinColor,
    eyeColor: person.eyeColor,
    homeworld: person.homeworld?.name ?? null,
    species: person.species?.name ?? null,
    films,
    planets: uniqueById(films.flatMap((film) => film.planets)).sort((a, b) => a.name.localeCompare(b.name)),
    directors,
    starships: toNamedList(person.starshipConnection?.starships),
    vehicles: toNamedList(person.vehicleConnection?.vehicles),
  };
}

export function describeCharacter(character: CharacterDetail): string {
  if (character.films.length === 0) {
    return `Ficha de ${character.name} en el archivo de personajes de Star Wars.`;
  }
  const titles = character.films.map((film) => film.title).join(', ');
  return `${character.name} aparece en ${character.films.length} películas de Star Wars: ${titles}.`;
}

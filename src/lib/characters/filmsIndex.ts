import type { GetFilmsIndexQuery } from '@/gql/graphql';
import type { FilmBadge, FilmsByCharacter } from './types';

// Arma un mapa personaje -> películas a partir de allFilms.
// Lo hacemos así porque el endpoint no está devolviendo person.filmConnection.
export function buildFilmsByCharacter(data: GetFilmsIndexQuery | undefined): FilmsByCharacter {
  const index = new Map<string, FilmBadge[]>();
  const films = data?.allFilms?.films ?? [];

  for (const film of films) {
    if (!film) continue;
    const badge: FilmBadge = {
      id: film.id,
      title: film.title ?? 'Película sin título',
      episodeID: film.episodeID,
    };

    for (const character of film.characterConnection?.characters ?? []) {
      if (!character) continue;
      const list = index.get(character.id) ?? [];
      list.push(badge);
      index.set(character.id, list);
    }
  }

  // ordenadas por episodio, se lee más natural
  for (const list of index.values()) {
    list.sort((a, b) => (a.episodeID ?? 99) - (b.episodeID ?? 99));
  }

  return index;
}

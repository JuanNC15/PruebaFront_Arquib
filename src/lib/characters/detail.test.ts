import { describe, expect, it } from 'vitest';
import { lukeDetailResponse } from '@/test/fixtures';
import { describeCharacter, toCharacterDetail } from './detail';

describe('toCharacterDetail', () => {
  it('saca las películas de allFilms cuando filmConnection viene vacío', () => {
    const detail = toCharacterDetail(lukeDetailResponse);

    expect(detail?.films.map((film) => film.title)).toEqual([
      'A New Hope',
      'The Empire Strikes Back',
    ]);
  });

  it('prefiere filmConnection si la API sí lo manda', () => {
    const detail = toCharacterDetail({
      ...lukeDetailResponse,
      person: {
        ...lukeDetailResponse.person!,
        filmConnection: {
          films: [
            {
              id: 'f6',
              title: 'Return of the Jedi',
              episodeID: 6,
              releaseDate: '1983-05-25',
              director: 'Richard Marquand',
              planetConnection: { planets: [] },
            },
          ],
        },
      },
    });

    expect(detail?.films).toHaveLength(1);
    expect(detail?.directors).toEqual(['Richard Marquand']);
  });

  it('junta planetas y directores sin repetir', () => {
    const detail = toCharacterDetail(lukeDetailResponse);

    expect(detail?.planets.map((planet) => planet.name)).toEqual(['Dagobah', 'Hoth', 'Tatooine']);
    expect(detail?.directors).toEqual(['George Lucas', 'Irvin Kershner']);
  });

  it('devuelve null si no hay personaje', () => {
    expect(toCharacterDetail({ person: null, allFilms: null })).toBeNull();
  });

  it('arma una descripción para los metadatos', () => {
    const detail = toCharacterDetail(lukeDetailResponse)!;

    expect(describeCharacter(detail)).toBe(
      'Luke Skywalker aparece en 2 películas de Star Wars: A New Hope, The Empire Strikes Back.',
    );
  });
});

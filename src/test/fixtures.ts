import type { GetCharacterDetailQuery } from '@/gql/graphql';
import type { CharacterSummary } from '@/lib/characters/types';

export const luke: CharacterSummary = {
  id: 'cGVvcGxlOjE=',
  name: 'Luke Skywalker',
  gender: 'male',
  birthYear: '19BBY',
  homeworld: { id: 'cGxhbmV0czox', name: 'Tatooine' },
  species: null,
};

// Así responde hoy el endpoint: el personaje sin datos y filmConnection vacío,
// pero allFilms con el reparto completo.
export const lukeDetailResponse: GetCharacterDetailQuery = {
  person: {
    id: 'cGVvcGxlOjE=',
    name: 'Luke Skywalker',
    gender: null,
    birthYear: null,
    height: null,
    mass: null,
    hairColor: null,
    skinColor: null,
    eyeColor: null,
    homeworld: null,
    species: null,
    filmConnection: { films: [] },
    starshipConnection: { starships: [] },
    vehicleConnection: { vehicles: [] },
  },
  allFilms: {
    films: [
      {
        id: 'ZmlsbXM6Mg==',
        title: 'The Empire Strikes Back',
        episodeID: 5,
        releaseDate: '1980-05-17',
        director: 'Irvin Kershner',
        planetConnection: {
          planets: [
            { id: 'p-hoth', name: 'Hoth' },
            { id: 'p-dagobah', name: 'Dagobah' },
          ],
        },
        characterConnection: { characters: [{ id: 'cGVvcGxlOjE=' }] },
      },
      {
        id: 'ZmlsbXM6MQ==',
        title: 'A New Hope',
        episodeID: 4,
        releaseDate: '1977-05-25',
        director: 'George Lucas',
        planetConnection: {
          planets: [
            { id: 'p-tatooine', name: 'Tatooine' },
            { id: 'p-dagobah', name: 'Dagobah' },
          ],
        },
        characterConnection: { characters: [{ id: 'cGVvcGxlOjE=' }, { id: 'otro' }] },
      },
      {
        id: 'ZmlsbXM6NA==',
        title: 'The Phantom Menace',
        episodeID: 1,
        releaseDate: '1999-05-19',
        director: 'George Lucas',
        planetConnection: { planets: [{ id: 'p-naboo', name: 'Naboo' }] },
        // Luke no sale en esta, no debería aparecer
        characterConnection: { characters: [{ id: 'otro' }] },
      },
    ],
  },
};

import { graphql } from '@/gql';

export const CharacterCardFieldsFragment = graphql(`
  fragment CharacterCardFields on Person {
    id
    name
    gender
    birthYear
    homeworld {
      id
      name
    }
    species {
      id
      name
    }
  }
`);

export const FilmFieldsFragment = graphql(`
  fragment FilmFields on Film {
    id
    title
    episodeID
    releaseDate
    director
    planetConnection {
      planets {
        id
        name
      }
    }
  }
`);

import { graphql } from '@/gql';

// Listado paginado, es la query base del enunciado más los campos de la tarjeta
export const GetCharactersQuery = graphql(`
  query GetCharacters($first: Int, $after: String) {
    allPeople(first: $first, after: $after) {
      totalCount
      pageInfo {
        hasNextPage
        endCursor
      }
      people {
        ...CharacterCardFields
      }
    }
  }
`);

// La API no tiene filtro por nombre, así que para buscar se traen todos
// (son 82) y se filtra en el cliente. Apollo la deja en caché, entonces
// solo se pide una vez.
export const SearchCharactersQuery = graphql(`
  query SearchCharacters {
    allPeople {
      totalCount
      people {
        ...CharacterCardFields
      }
    }
  }
`);

// Índice liviano de películas -> personajes. Lo usamos porque hoy el
// endpoint devuelve vacío person.filmConnection, pero film.characterConnection sí viene.
export const GetFilmsIndexQuery = graphql(`
  query GetFilmsIndex {
    allFilms {
      films {
        id
        title
        episodeID
        characterConnection {
          characters {
            id
          }
        }
      }
    }
  }
`);

export const GetCharacterDetailQuery = graphql(`
  query GetCharacterDetail($id: ID!) {
    person(id: $id) {
      ...CharacterCardFields
      height
      mass
      hairColor
      skinColor
      eyeColor
      filmConnection {
        films {
          ...FilmFields
        }
      }
      starshipConnection {
        starships {
          id
          name
        }
      }
      vehicleConnection {
        vehicles {
          id
          name
        }
      }
    }
    allFilms {
      films {
        ...FilmFields
        characterConnection {
          characters {
            id
          }
        }
      }
    }
  }
`);

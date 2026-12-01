export const GRAPHQL_URL =
  process.env.NEXT_PUBLIC_GRAPHQL_URL ?? 'https://swapi-graphql.netlify.app/graphql';

// La data de SWAPI prácticamente no cambia, así que en el servidor
// cacheamos las respuestas una hora.
export const SERVER_REVALIDATE_SECONDS = 3600;

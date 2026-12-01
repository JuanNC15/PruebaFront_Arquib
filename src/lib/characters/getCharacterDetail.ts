import 'server-only';
import { CombinedGraphQLErrors } from '@apollo/client';
import { GetCharacterDetailQuery } from '@/graphql/queries';
import { query } from '@/lib/apollo/server';
import { toCharacterDetail, type CharacterDetail } from './detail';

/**
 * Trae el detalle desde el servidor. Devuelve null si el personaje no existe.
 *
 * Con errorPolicy "all" separamos dos casos: si la API dice que el id no existe
 * llega un error de GraphQL con person en null (eso es un 404 para nosotros),
 * pero si se cae la red o el servidor lanzamos el error para que lo
 * capture error.tsx y se pueda reintentar.
 */
export async function getCharacterDetail(id: string): Promise<CharacterDetail | null> {
  const { data, error } = await query({
    query: GetCharacterDetailQuery,
    variables: { id },
    errorPolicy: 'all',
  });

  if (data?.person) {
    return toCharacterDetail(data);
  }

  if (error && !CombinedGraphQLErrors.is(error)) {
    throw error;
  }

  return null;
}

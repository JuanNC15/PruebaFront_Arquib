import type { FieldPolicy, Reference, TypePolicies } from '@apollo/client';

type PeopleConnectionInCache = {
  people?: ReadonlyArray<Reference | null> | null;
  [field: string]: unknown;
};

// allPeople se usa de dos formas: paginado (con `first`) para el listado
// y sin argumentos para el buscador. Las separo en dos entradas del caché para
// que la búsqueda no pise las páginas que ya se cargaron.
const allPeoplePolicy: FieldPolicy<PeopleConnectionInCache> = {
  keyArgs: (args) => (args?.first == null ? 'todos' : 'paginado'),
  merge(existing, incoming, { args }) {
    // sin cursor es la primera página (o un refetch), se reemplaza todo
    if (!existing || !args?.after) {
      return incoming;
    }

    return {
      ...incoming,
      people: [...(existing.people ?? []), ...(incoming.people ?? [])],
    };
  },
};

export const typePolicies: TypePolicies = {
  Query: {
    fields: {
      allPeople: allPeoplePolicy,
    },
  },
};

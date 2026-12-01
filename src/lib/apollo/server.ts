import 'server-only';
import { HttpLink } from '@apollo/client';
import {
  ApolloClient,
  InMemoryCache,
  registerApolloClient,
} from '@apollo/client-integration-nextjs';
import { GRAPHQL_URL, SERVER_REVALIDATE_SECONDS } from './config';
import { typePolicies } from './typePolicies';

// Cliente para Server Components. registerApolloClient crea una instancia
// por request, así generateMetadata y la página comparten el mismo caché.
export const { getClient, query } = registerApolloClient(() => {
  return new ApolloClient({
    cache: new InMemoryCache({ typePolicies }),
    link: new HttpLink({
      uri: GRAPHQL_URL,
      fetchOptions: {
        next: { revalidate: SERVER_REVALIDATE_SECONDS },
      },
    }),
  });
});

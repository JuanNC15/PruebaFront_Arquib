import { InMemoryCache } from '@apollo/client';
import { MockedProvider } from '@apollo/client/testing/react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { GetCharactersQuery } from '@/graphql/queries';
import { typePolicies } from '@/lib/apollo/typePolicies';
import { PAGE_SIZE, PaginatedCharacters } from './PaginatedCharacters';

function person(id: string, name: string) {
  return {
    __typename: 'Person' as const,
    id,
    name,
    gender: null,
    birthYear: null,
    homeworld: null,
    species: null,
  };
}

const firstPage = {
  allPeople: {
    __typename: 'PeopleConnection' as const,
    totalCount: 82,
    pageInfo: { __typename: 'PageInfo' as const, hasNextPage: true, endCursor: 'cursor-2' },
    people: [person('1', 'Luke Skywalker'), person('2', 'C-3PO')],
  },
};

const request = { query: GetCharactersQuery, variables: { first: PAGE_SIZE } };

function renderList(mocks: React.ComponentProps<typeof MockedProvider>['mocks']) {
  return render(
    <MockedProvider mocks={mocks} cache={new InMemoryCache({ typePolicies })}>
      <PaginatedCharacters />
    </MockedProvider>,
  );
}

describe('PaginatedCharacters', () => {
  it('muestra skeletons mientras carga y luego los personajes', async () => {
    renderList([{ request, result: { data: firstPage } }]);

    expect(screen.getByRole('status')).toHaveTextContent('Cargando personajes');

    expect(await screen.findByRole('heading', { name: 'Luke Skywalker' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'C-3PO' })).toBeInTheDocument();
    expect(screen.getByText('Mostrando 2 de 82 personajes')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Cargar más personajes' })).toBeInTheDocument();
  });

  it('si falla deja reintentar y se recupera', async () => {
    renderList([
      { request, error: new Error('se cayó la red') },
      { request, result: { data: firstPage } },
    ]);

    const retry = await screen.findByRole('button', { name: /reintentar/i });
    expect(screen.getByRole('alert')).toHaveTextContent('No pudimos conectar con el archivo');

    await userEvent.click(retry);

    expect(await screen.findByRole('heading', { name: 'Luke Skywalker' })).toBeInTheDocument();
  });

  it('muestra el estado vacío si la API no devuelve personajes', async () => {
    renderList([
      {
        request,
        result: {
          data: {
            allPeople: {
              ...firstPage.allPeople,
              totalCount: 0,
              pageInfo: { ...firstPage.allPeople.pageInfo, hasNextPage: false },
              people: [],
            },
          },
        },
      },
    ]);

    expect(await screen.findByText('No hay personajes para mostrar')).toBeInTheDocument();
  });
});

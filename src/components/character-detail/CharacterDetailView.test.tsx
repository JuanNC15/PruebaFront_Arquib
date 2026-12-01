import { render, screen, within } from '@testing-library/react';
import { App } from 'antd';
import { describe, expect, it } from 'vitest';
import { toCharacterDetail, type CharacterDetail } from '@/lib/characters/detail';
import { lukeDetailResponse } from '@/test/fixtures';
import { CharacterDetailView } from './CharacterDetailView';

function renderDetail(character: CharacterDetail) {
  return render(
    <App>
      <CharacterDetailView character={character} />
    </App>,
  );
}

const luke = toCharacterDetail(lukeDetailResponse)!;

describe('CharacterDetailView', () => {
  it('muestra cada película con su director', () => {
    renderDetail(luke);

    expect(screen.getByRole('heading', { level: 2, name: 'Luke Skywalker' })).toBeInTheDocument();

    const films = screen.getAllByRole('heading', { level: 4 });
    // ordenadas por episodio, no en el orden en que llegan
    expect(films.map((film) => film.textContent)).toEqual([
      'A New Hope (1977)',
      'The Empire Strikes Back (1980)',
    ]);

    expect(screen.getByText('George Lucas')).toBeInTheDocument();
    expect(screen.getByText('Irvin Kershner')).toBeInTheDocument();
  });

  it('muestra los planetas de cada película como chips', () => {
    renderDetail(luke);

    const empirePlanets = screen.getByRole('list', {
      name: 'Planetas que aparecen en The Empire Strikes Back',
    });
    expect(within(empirePlanets).getAllByRole('listitem')).toHaveLength(2);
    expect(empirePlanets).toHaveTextContent('Hoth');
    expect(empirePlanets).toHaveTextContent('Dagobah');
  });

  it('avisa cuando la API no trae datos biográficos', () => {
    renderDetail(luke);

    expect(screen.getByText(/no tiene datos biográficos/)).toBeInTheDocument();
  });

  it('muestra un mensaje si el personaje no tiene películas', () => {
    renderDetail({ ...luke, films: [], planets: [], directors: [] });

    expect(screen.getByText('No encontramos películas asociadas a este personaje.')).toBeInTheDocument();
  });
});

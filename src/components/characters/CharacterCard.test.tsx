import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { luke } from '@/test/fixtures';
import { CharacterCard } from './CharacterCard';

describe('CharacterCard', () => {
  it('muestra el nombre y un CTA que lleva a la URL del personaje', () => {
    render(<CharacterCard character={luke} />);

    expect(screen.getByRole('heading', { name: 'Luke Skywalker' })).toBeInTheDocument();

    const cta = screen.getByRole('link', { name: 'Ver detalle de Luke Skywalker' });
    expect(cta).toHaveAttribute('href', '/characters/cGVvcGxlOjE=');
  });

  it('traduce los datos que vienen de la API', () => {
    render(<CharacterCard character={luke} />);

    expect(screen.getByText('Masculino · 19BBY · Tatooine')).toBeInTheDocument();
  });

  it('lista los episodios en los que aparece', () => {
    render(
      <CharacterCard
        character={luke}
        films={[
          { id: 'f1', title: 'A New Hope', episodeID: 4 },
          { id: 'f2', title: 'The Empire Strikes Back', episodeID: 5 },
        ]}
      />,
    );

    expect(screen.getByText('Aparece en 2 películas')).toBeInTheDocument();
    const episodes = screen.getByRole('list', { name: 'Películas de Luke Skywalker' });
    expect(episodes).toHaveTextContent('Ep. IV');
    expect(episodes).toHaveTextContent('Ep. V');
  });

  it('no muestra la línea de datos si la API no mandó nada', () => {
    render(
      <CharacterCard
        character={{ ...luke, gender: null, birthYear: null, homeworld: null }}
      />,
    );

    expect(screen.queryByText(/Masculino/)).not.toBeInTheDocument();
    expect(screen.getByText('Ficha disponible')).toBeInTheDocument();
  });
});

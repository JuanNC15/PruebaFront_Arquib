import { describe, expect, it } from 'vitest';
import { luke } from '@/test/fixtures';
import { filterCharactersByName } from './search';

const people = [
  luke,
  { ...luke, id: '2', name: 'Obi-Wan Kenobi' },
  { ...luke, id: '3', name: 'Padmé Amidala' },
];

describe('filterCharactersByName', () => {
  it('no distingue mayúsculas, tildes ni guiones', () => {
    expect(filterCharactersByName(people, 'obi wan').map((p) => p.name)).toEqual(['Obi-Wan Kenobi']);
    expect(filterCharactersByName(people, 'PADME').map((p) => p.name)).toEqual(['Padmé Amidala']);
  });

  it('devuelve todo si el término está vacío', () => {
    expect(filterCharactersByName(people, '   ')).toHaveLength(3);
  });

  it('devuelve vacío si nadie coincide', () => {
    expect(filterCharactersByName(people, 'jar jar')).toEqual([]);
  });
});

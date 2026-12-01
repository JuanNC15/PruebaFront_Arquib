import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CharacterDetailView } from '@/components/character-detail/CharacterDetailView';
import { describeCharacter } from '@/lib/characters/detail';
import { getCharacterDetail } from '@/lib/characters/getCharacterDetail';
import { decodeCharacterId } from '@/lib/characters/routes';

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;

  // si falla acá no queremos tumbar la página, el error real lo maneja el page
  const character = await getCharacterDetail(decodeCharacterId(id)).catch(() => null);
  if (!character) {
    return { title: 'Personaje no encontrado' };
  }

  const description = describeCharacter(character);
  return {
    title: character.name,
    description,
    openGraph: {
      title: `${character.name} | Archivo Galáctico`,
      description,
      type: 'profile',
    },
    twitter: {
      card: 'summary',
      title: character.name,
      description,
    },
  };
}

// Se renderiza en el servidor: si alguien comparte el link, la ficha llega
// completa en el HTML sin esperar a que cargue el JS.
export default async function CharacterPage({ params }: Props) {
  const { id } = await params;
  const character = await getCharacterDetail(decodeCharacterId(id));

  if (!character) {
    notFound();
  }

  return <CharacterDetailView character={character} />;
}

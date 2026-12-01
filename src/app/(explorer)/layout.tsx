import { CharactersExplorer } from '@/components/characters/CharactersExplorer';

// Este layout se mantiene montado entre "/" y "/characters/[id]".
// Gracias a eso el scroll, las páginas cargadas y la búsqueda no se pierden
// cuando se abre o se cierra el modal del detalle.
export default function ExplorerLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <CharactersExplorer />
      {children}
    </>
  );
}

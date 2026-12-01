import { CharacterModalShell } from '@/components/character-detail/CharacterModalShell';

// El listado sigue renderizado detrás (viene del layout padre) y acá solo
// montamos el modal. loading, error y not-found se muestran dentro de él.
export default function CharacterLayout({ children }: { children: React.ReactNode }) {
  return <CharacterModalShell>{children}</CharacterModalShell>;
}

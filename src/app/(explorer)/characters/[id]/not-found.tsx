import Link from 'next/link';
import { EmptyState } from '@/components/ui/StatusMessage';

export default function CharacterNotFound() {
  return (
    <EmptyState
      title="Este personaje no está en el archivo"
      description="Puede que el enlace esté mal escrito o que el personaje no exista en la API."
      action={
        <Link href="/" className="button-link">
          Volver al listado
        </Link>
      }
    />
  );
}

'use client';

import { useEffect } from 'react';
import { ErrorState } from '@/components/ui/StatusMessage';

type Props = {
  error: unknown;
  retry: () => void;
};

export default function CharacterError({ error, retry }: Props) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ErrorState
      title="No pudimos cargar este personaje"
      description="La API no respondió como esperábamos. Puede ser algo temporal, prueba otra vez."
      onRetry={retry}
    />
  );
}

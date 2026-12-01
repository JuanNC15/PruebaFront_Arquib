'use client';

import { useEffect, useRef } from 'react';

type Options = {
  enabled: boolean;
  onLoadMore: () => void;
  /** cuánto antes del final empezar a cargar */
  rootMargin?: string;
};

// Observa un elemento "centinela" al final de la lista y pide más
// cuando entra en pantalla.
export function useInfiniteScroll<T extends Element>({ enabled, onLoadMore, rootMargin = '400px' }: Options) {
  const sentinelRef = useRef<T | null>(null);
  // guardamos el callback en un ref para no recrear el observer en cada render
  const callbackRef = useRef(onLoadMore);

  useEffect(() => {
    callbackRef.current = onLoadMore;
  }, [onLoadMore]);

  useEffect(() => {
    const node = sentinelRef.current;
    if (!enabled || !node || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          callbackRef.current();
        }
      },
      { rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [enabled, rootMargin]);

  return sentinelRef;
}

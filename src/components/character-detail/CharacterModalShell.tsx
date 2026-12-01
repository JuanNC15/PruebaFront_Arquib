'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Modal } from 'antd';
import styles from './CharacterDetail.module.css';

type Props = {
  children: React.ReactNode;
};

/**
 * El "marco" del modal. Vive en el layout de /characters/[id], así que no se
 * desmonta mientras se pasa de loading -> detalle -> error. Por eso la
 * animación de apertura se ve una sola vez y no parpadea.
 */
export function CharacterModalShell({ children }: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(true);

  return (
    <Modal
      open={open}
      title={<span className={styles.modalTitle}>Ficha del personaje</span>}
      onCancel={() => setOpen(false)}
      // primero dejamos que termine la animación de cierre y después volvemos al listado
      afterClose={() => router.push('/', { scroll: false })}
      footer={null}
      width={{ xs: '100%', sm: 640, md: 760 }}
      centered
      destroyOnHidden
      focusable={{ trap: true, focusTriggerAfterClose: true }}
      closable={{ 'aria-label': 'Cerrar ficha y volver al listado' }}
    >
      {children}
    </Modal>
  );
}

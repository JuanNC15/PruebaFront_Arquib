'use client';

import { App, Button } from 'antd';
import { LinkOutlined } from '@ant-design/icons';

// Copia la URL actual, que ya apunta al personaje
export function ShareButton({ name }: { name: string }) {
  const { message } = App.useApp();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      message.success('Enlace copiado');
    } catch {
      message.error('No se pudo copiar el enlace');
    }
  };

  return (
    <Button icon={<LinkOutlined />} onClick={copy} aria-label={`Copiar enlace de ${name}`}>
      Copiar enlace
    </Button>
  );
}

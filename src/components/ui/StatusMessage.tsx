// los íconos de antd no traen 'use client', y estos estados también se usan
// desde archivos del servidor como not-found.tsx
'use client';

import { Button } from 'antd';
import { ExclamationCircleOutlined, InboxOutlined, ReloadOutlined } from '@ant-design/icons';
import styles from './StatusMessage.module.css';

type BaseProps = {
  title: string;
  description?: React.ReactNode;
};

type ErrorStateProps = BaseProps & {
  onRetry?: () => void;
  retrying?: boolean;
};

export function ErrorState({ title, description, onRetry, retrying = false }: ErrorStateProps) {
  return (
    <div className={styles.box} role="alert">
      <ExclamationCircleOutlined className={`${styles.icon} ${styles.error}`} aria-hidden />
      <h2 className={styles.title}>{title}</h2>
      {description && <p className={styles.description}>{description}</p>}
      {onRetry && (
        <Button type="primary" icon={<ReloadOutlined />} onClick={onRetry} loading={retrying}>
          Reintentar
        </Button>
      )}
    </div>
  );
}

type EmptyStateProps = BaseProps & {
  action?: React.ReactNode;
};

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className={styles.box} role="status">
      <InboxOutlined className={styles.icon} aria-hidden />
      <h2 className={styles.title}>{title}</h2>
      {description && <p className={styles.description}>{description}</p>}
      {action}
    </div>
  );
}

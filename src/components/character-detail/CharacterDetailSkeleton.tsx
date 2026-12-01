// Tiene que ser client: desde un Server Component, Skeleton.Avatar llega
// como undefined porque las sub-propiedades no cruzan la frontera de RSC
'use client';

import { Skeleton } from 'antd';
import styles from './CharacterDetail.module.css';

export function CharacterDetailSkeleton() {
  return (
    <div className={styles.detail} aria-busy="true">
      <p className="sr-only" role="status">
        Cargando información del personaje…
      </p>
      <div className={styles.hero} aria-hidden="true">
        <Skeleton.Avatar active size={72} />
        <div className={styles.heroText}>
          <Skeleton active title={{ width: '50%' }} paragraph={{ rows: 1, width: '70%' }} />
        </div>
      </div>
      <div aria-hidden="true">
        <Skeleton active paragraph={{ rows: 3 }} />
        <Skeleton active paragraph={{ rows: 4 }} />
      </div>
    </div>
  );
}

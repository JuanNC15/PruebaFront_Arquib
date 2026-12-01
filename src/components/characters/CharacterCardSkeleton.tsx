'use client';

import { Skeleton } from 'antd';
import styles from './CharacterCard.module.css';

export function CharacterCardSkeleton() {
  return (
    <div className={styles.card} aria-hidden="true">
      <Skeleton.Avatar active size={48} />
      <Skeleton active title={{ width: '70%' }} paragraph={{ rows: 2, width: ['50%', '80%'] }} />
      <Skeleton.Button active />
    </div>
  );
}

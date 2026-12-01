'use client';

import { Skeleton } from 'antd';
import styles from './CharacterCard.module.css';

export function CharacterCardSkeleton() {
  return (
    <div className={styles.card} aria-hidden="true">
      <div className={styles.skeletonBanner}>
        <span className={styles.skeletonAvatar}>
          <Skeleton.Avatar active size={84} />
        </span>
      </div>
      <div className={styles.body}>
        <Skeleton active title={{ width: '70%' }} paragraph={{ rows: 2, width: ['50%', '80%'] }} />
      </div>
      <div className={styles.footer}>
        <Skeleton.Button active block size="large" />
      </div>
    </div>
  );
}

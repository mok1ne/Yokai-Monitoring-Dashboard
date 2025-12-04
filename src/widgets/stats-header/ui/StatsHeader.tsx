import type { Yokai } from '@/shared/types/yokai.types';
import styles from './StatsHeader.module.scss';

interface StatsHeaderProps {
  yokais: Yokai[];
}

export function StatsHeader({ yokais }: StatsHeaderProps) {
  const activeCount = yokais.filter((y) => y.status === 'Active').length;
  const capturedCount = yokais.filter((y) => y.status === 'Captured').length;

  return (
    <header className={styles.header}>
      <h1 className={styles.title}>🏮 Yokai Monitoring System</h1>
      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.label}>Активных:</span>
          <span className={`${styles.value} ${styles.active}`}>{activeCount}</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.label}>Поймано:</span>
          <span className={`${styles.value} ${styles.captured}`}>{capturedCount}</span>
        </div>
      </div>
    </header>
  );
}
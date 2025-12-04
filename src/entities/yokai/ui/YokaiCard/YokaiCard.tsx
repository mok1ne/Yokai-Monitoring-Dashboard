import { Badge } from '@/shared/ui/Badge/Badge';
import type { Yokai } from '@/shared/types/yokai.types';
import styles from './YokaiCard.module.scss';

interface YokaiCardProps {
  yokai: Yokai;
  children?: React.ReactNode;
}

export function YokaiCard({ yokai, children }: YokaiCardProps) {
  return (
    <div className={`${styles.card} ${yokai.status === 'Captured' ? styles.captured : ''}`}>
      <div className={styles.header}>
        <h3 className={styles.name}>{yokai.name}</h3>
        <Badge threatLevel={yokai.threatLevel} />
      </div>

      <div className={styles.info}>
        <div className={styles.row}>
          <span className={styles.label}>Локация:</span>
          <span className={styles.value}>{yokai.location}</span>
        </div>
        <div className={styles.row}>
          <span className={styles.label}>Статус:</span>
          <span className={`${styles.status} ${styles[yokai.status.toLowerCase()]}`}>
            {yokai.status === 'Active' ? 'Активен' : 'Пойман'}
          </span>
        </div>
      </div>

      {children && <div className={styles.actions}>{children}</div>}
    </div>
  );
}
import styles from './Badge.module.scss';
import type { ThreatLevel } from '@/shared/types/yokai.types';

interface BadgeProps {
  threatLevel: ThreatLevel;
}

export function Badge({ threatLevel }: BadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[threatLevel.toLowerCase()]}`}>
      {threatLevel}
    </span>
  );
}
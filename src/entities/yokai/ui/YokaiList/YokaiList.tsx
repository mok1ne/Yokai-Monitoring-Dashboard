import styles from './YokaiList.module.scss';

interface YokaiListProps {
  children: React.ReactNode;
}

export function YokaiList({ children }: YokaiListProps) {
  return <div className={styles.grid}>{children}</div>;
}
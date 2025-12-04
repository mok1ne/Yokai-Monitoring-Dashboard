import { Button } from '@/shared/ui/Button/Button';
import styles from './CaptureButton.module.scss';

interface CaptureButtonProps {
  onCapture: () => void;
  isLoading?: boolean;
}

export function CaptureButton({ onCapture, isLoading }: CaptureButtonProps) {
  return (
    <Button
      variant="primary"
      onClick={onCapture}
      isLoading={isLoading}
      className={styles.button}
    >
      Поймать
    </Button>
  );
}
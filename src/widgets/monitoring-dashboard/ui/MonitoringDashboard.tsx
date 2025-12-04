'use client';

import { useEffect } from 'react';
import { useYokais } from '@/entities/yokai/api/yokai.queries';
import { YokaiCard } from '@/entities/yokai/ui/YokaiCard/YokaiCard';
import { YokaiList } from '@/entities/yokai/ui/YokaiList/YokaiList';
import { CaptureButton } from '@/features/capture-yokai/ui';
import { useCapture } from '@/features/capture-yokai/model/use-capture';
import { StatsHeader } from '@/widgets/stats-header';
import { Notification } from '@/shared/ui/Notification/Notification';
import styles from './MonitoringDashboard.module.scss';

export function MonitoringDashboard() {
  const { data: yokais = [], isLoading, refetch } = useYokais();
  const { capture, isPending, notification, clearNotification } = useCapture();
  useEffect(() => {
    const eventSource = new EventSource('/api/sse');

    eventSource.onmessage = () => {
      refetch();
    };

    eventSource.onerror = () => {
      eventSource.close();
    };

    return () => {
      eventSource.close();
    };
  }, [refetch]);

  if (isLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Загрузка данных...</div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <StatsHeader yokais={yokais} />

      <main className={styles.main}>
        <YokaiList>
          {yokais.map((yokai) => (
            <YokaiCard key={yokai.id} yokai={yokai}>
              {yokai.status === 'Active' && (
                <CaptureButton
                  onCapture={() => capture(yokai.id)}
                  isLoading={isPending}
                />
              )}
            </YokaiCard>
          ))}
        </YokaiList>
      </main>

      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={clearNotification}
        />
      )}
    </div>
  );
}
'use client';

import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useCaptureYokaiMutation, YOKAI_QUERY_KEY } from '@/entities/yokai/api/yokai.queries';
import type { Yokai } from '@/shared/types/yokai.types';

export function useCapture() {
  const [notification, setNotification] = useState<{
    message: string;
    type: 'success' | 'error';
  } | null>(null);

  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useCaptureYokaiMutation();

  const capture = async (yokaiId: string) => {
    const previousYokais = queryClient.getQueryData<Yokai[]>(YOKAI_QUERY_KEY);

    queryClient.setQueryData<Yokai[]>(YOKAI_QUERY_KEY, (old) =>
      old?.map((y) =>
        y.id === yokaiId ? { ...y, status: 'Captured' as const } : y
      )
    );

    try {
      await mutateAsync(yokaiId);
      setNotification({
        message: '✅ Дух успешно пойман!',
        type: 'success',
      });
    } catch (error) {
      queryClient.setQueryData(YOKAI_QUERY_KEY, previousYokais);
      setNotification({
        message: '❌ Ошибка захвата! Дух слишком силён.',
        type: 'error',
      });
    }
  };

  return {
    capture,
    isPending,
    notification,
    clearNotification: () => setNotification(null),
  };
}
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { yokaiApi } from './yokai.api';

export const YOKAI_QUERY_KEY = ['yokais'];

export function useYokais() {
  return useQuery({
    queryKey: YOKAI_QUERY_KEY,
    queryFn: yokaiApi.getAll,
  });
}

export function useCaptureYokaiMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: yokaiApi.capture,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: YOKAI_QUERY_KEY });
    },
  });
}
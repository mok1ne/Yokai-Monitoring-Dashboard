import { fetcher } from '@/shared/api/base';
import { yokaiSchema } from '@/shared/lib/schemas/yokai.schema';
import type { Yokai } from '@/shared/types/yokai.types';

export const yokaiApi = {
  getAll: async (): Promise<Yokai[]> => {
    const data = await fetcher<Yokai[]>('/yokai');
    return data.map((yokai) => yokaiSchema.parse(yokai));
  },

  capture: async (id: string): Promise<Yokai> => {
    const data = await fetcher<Yokai>(`/yokai/${id}/capture`, {
      method: 'POST',
    });
    return yokaiSchema.parse(data);
  },
};
import { z } from 'zod';

export const yokaiSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  threatLevel: z.enum(['Low', 'Medium', 'High', 'Critical']),
  location: z.string().min(1),
  status: z.enum(['Active', 'Captured']),
});

export type YokaiSchema = z.infer<typeof yokaiSchema>;
import { z } from 'zod';

export const createDayBodySchema = z.object({
  date: z.string(),
  notes: z.string().optional(),
});

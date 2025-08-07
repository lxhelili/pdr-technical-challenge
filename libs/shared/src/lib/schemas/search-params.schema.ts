import { z } from 'zod';

export const SearchParamsSchema = z
  .object({
    search: z.string().optional(),
    page: z.coerce
      .number()
      .int()
      .positive()
      .min(1, 'Page must be at least 1')
      .optional()
      .default(1),
    limit: z.coerce
      .number()
      .int()
      .positive()
      .min(1, 'Limit must be at least 1')
      .max(100, 'Limit must be at most 100')
      .optional()
      .default(25),
  })
  .describe('Search parameters');

import { z } from 'zod';
import { UserSchema } from './user.schema';

export const PaginatedUsersResponseSchema = z.object({
  users: z.array(UserSchema),
  total: z.number().int().min(0),
  page: z.number().int().min(1),
  limit: z.number().int().min(1),
});

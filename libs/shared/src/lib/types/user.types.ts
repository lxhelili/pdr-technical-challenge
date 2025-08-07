import { z } from 'zod';
import { CreateUserSchema, UserSchema } from '../schemas/user.schema';
import { SearchParamsSchema } from '../schemas/search-params.schema';
import { PaginatedUsersResponseSchema } from '../schemas/paginated-users-response.schema';

export type CreateUserDto = z.infer<typeof CreateUserSchema>;
export type User = z.infer<typeof UserSchema>;
export type SearchParams = z.infer<typeof SearchParamsSchema>;
export type PaginatedUsersResponse = z.infer<
  typeof PaginatedUsersResponseSchema
>;

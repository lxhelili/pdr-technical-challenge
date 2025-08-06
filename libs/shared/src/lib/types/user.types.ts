import { z } from 'zod';
import { CreateUserSchema, UserSchema } from '../schemas/user.schema';

export type CreateUserDto = z.infer<typeof CreateUserSchema>;
export type User = z.infer<typeof UserSchema>;

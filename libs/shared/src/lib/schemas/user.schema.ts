import { z } from 'zod';

const USER_ROLES = {
  ADMIN: 'admin',
  EDITOR: 'editor',
  VIEWER: 'viewer',
} as const;

const userIdField = z
  .number()
  .int()
  .positive('User ID must be a positive integer')
  .describe('User ID');

const firstNameField = z
  .string()
  .min(1, 'First name is required')
  .max(50, 'First name must be less than 50 characters')
  .regex(
    /^[a-zA-Z\s-']+$/,
    'First name can only contain letters, spaces, hyphens, and apostrophes'
  )
  .describe('First name');

const lastNameField = z
  .string()
  .min(1, 'Last name is required')
  .max(50, 'Last name must be less than 50 characters')
  .regex(
    /^[a-zA-Z\s-']+$/,
    'Last name can only contain letters, spaces, hyphens, and apostrophes'
  )
  .describe('Last name');

const phoneNumberField = z
  .string()
  .regex(/^[+]?[1-9][\d]{0,15}$/, 'Please enter a valid phone number')
  .min(10, 'Phone number must be at least 10 digits')
  .max(20, 'Phone number must be less than 20 digits')
  .describe('Phone number');

const birthDateField = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Birth date must be in YYYY-MM-DD format')
  .refine((date) => {
    const parsedDate = new Date(date);
    const now = new Date();
    const minDate = new Date('1900-01-01');

    return parsedDate <= now && parsedDate >= minDate;
  }, 'Birth date must be a valid date between 1900 and today')
  .describe('Birth date');

const emailField = z
  .string()
  .email('Please enter a valid email address')
  .max(100, 'Email must be less than 100 characters')
  .describe('Email');

const baseFields = {
  firstName: firstNameField,
  lastName: lastNameField,
  email: emailField,
};

export const CreateUserSchema = z.discriminatedUnion('role', [
  z.object({
    ...baseFields,
    role: z.literal(USER_ROLES.ADMIN),
    phoneNumber: phoneNumberField,
    birthDate: birthDateField,
  }),
  z.object({
    ...baseFields,
    role: z.literal(USER_ROLES.EDITOR),
    phoneNumber: phoneNumberField,
    birthDate: birthDateField.optional(),
  }),
  z.object({
    ...baseFields,
    role: z.literal(USER_ROLES.VIEWER),
    phoneNumber: phoneNumberField.optional(),
    birthDate: birthDateField.optional(),
  }),
]);

export const UserSchema = z.discriminatedUnion('role', [
  z.object({
    id: userIdField,
    ...baseFields,
    role: z.literal(USER_ROLES.ADMIN),
    phoneNumber: phoneNumberField,
    birthDate: birthDateField,
  }),
  z.object({
    id: userIdField,
    ...baseFields,
    role: z.literal(USER_ROLES.EDITOR),
    phoneNumber: phoneNumberField,
    birthDate: birthDateField.optional(),
  }),
  z.object({
    id: userIdField,
    ...baseFields,
    role: z.literal(USER_ROLES.VIEWER),
    phoneNumber: phoneNumberField.optional(),
    birthDate: birthDateField.optional(),
  }),
]);

export const UserRoleTypeSchema = z.enum([
  USER_ROLES.ADMIN,
  USER_ROLES.EDITOR,
  USER_ROLES.VIEWER,
]);

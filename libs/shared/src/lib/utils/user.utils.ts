import { UserRole } from '../types/user.types';

export function getRequiredFieldsForRole(role: UserRole): string[] {
  switch (role) {
    case 'admin':
      return [
        'firstName',
        'lastName',
        'email',
        'phoneNumber',
        'birthDate',
        'role',
      ];
    case 'editor':
      return ['firstName', 'lastName', 'email', 'phoneNumber', 'role'];
    case 'viewer':
      return ['firstName', 'lastName', 'email', 'role'];
    default:
      return ['firstName', 'lastName', 'email', 'role'];
  }
}

export function isFieldRequiredForRole(field: string, role: UserRole): boolean {
  return getRequiredFieldsForRole(role).includes(field);
}

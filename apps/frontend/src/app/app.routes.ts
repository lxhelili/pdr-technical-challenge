import { Route } from '@angular/router';

export const appRoutes: Route[] = [
  {
    path: '',
    redirectTo: '/user-management',
    pathMatch: 'full',
  },
  {
    path: 'user-management',
    loadComponent: () =>
      import('./features/user-management/user-management.component').then(
        (m) => m.UserManagementComponent
      ),
  },
  {
    path: 'smiley',
    loadComponent: () =>
      import('./features/smiley/smiley.component').then(
        (m) => m.SmileyComponent
      ),
  },
  {
    path: '**',
    redirectTo: '/user-management',
  },
];

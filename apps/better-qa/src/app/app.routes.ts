import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./features/users/users-page.component').then((m) => m.UsersPageComponent) },
  { path: '**', redirectTo: '' },
];

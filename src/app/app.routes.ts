import { Routes } from '@angular/router';
import { AdminLayout } from './layout/admin-layout/admin-layout';

export const routes: Routes = [
  {
    path: '',
    component: AdminLayout,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./pages/dashboard/dashboard').then(m => m.Dashboard),
      },
      // Future pages — add new routes here as lazy-loaded components:
      // { path: 'audit',    loadComponent: () => import('./pages/audit/audit').then(m => m.Audit) },
      // { path: 'risks',    loadComponent: () => import('./pages/risks/risks').then(m => m.Risks) },
      // { path: 'tasks',    loadComponent: () => import('./pages/tasks/tasks').then(m => m.Tasks) },
      // { path: 'reports',  loadComponent: () => import('./pages/reports/reports').then(m => m.Reports) },
      // { path: 'settings', loadComponent: () => import('./pages/settings/settings').then(m => m.Settings) },
    ],
  },
  {
    path: '**',
    redirectTo: 'dashboard',
  },
];


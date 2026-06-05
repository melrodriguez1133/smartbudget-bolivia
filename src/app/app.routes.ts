import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard.page').then( m => m.DashboardPage)
  },
  {
    path: 'movements',
    loadComponent: () => import('./pages/movements/movements.page').then( m => m.MovementsPage)
  },
  {
    path: 'commitments',
    loadComponent: () => import('./pages/commitments/commitments.page').then( m => m.CommitmentsPage)
  },
  {
    path: 'savings',
    loadComponent: () => import('./pages/savings/savings.page').then( m => m.SavingsPage)
  },
  {
    path: 'reports',
    loadComponent: () => import('./pages/reports/reports.page').then( m => m.ReportsPage)
  },
  {
    path: 'settings',
    loadComponent: () => import('./pages/settings/settings.page').then( m => m.SettingsPage)
  },

];

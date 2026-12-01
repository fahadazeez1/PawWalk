import { Routes } from '@angular/router';
import { RoutePath } from './core/constants/routes';

export const routes: Routes = [
  {
    path: RoutePath.signup,
    title: 'Sign up · PawWalk',
    loadComponent: () => import('./features/auth/signup-page/signup-page').then((m) => m.SignupPage),
  },
  {
    path: RoutePath.login,
    title: 'Log in · PawWalk',
    loadComponent: () => import('./features/auth/login-page/login-page').then((m) => m.LoginPage),
  },
  {
    path: RoutePath.health,
    title: 'System health · PawWalk',
    loadComponent: () => import('./features/system/health-page/health-page').then((m) => m.HealthPage),
  },
  {
    path: RoutePath.home,
    loadComponent: () => import('./layouts/public-layout/public-layout').then((m) => m.PublicLayout),
    children: [
      {
        path: '',
        title: 'PawWalk · Trusted dog walkers near you',
        loadComponent: () => import('./features/landing/landing-page/landing-page').then((m) => m.LandingPage),
      },
    ],
  },
  { path: '**', redirectTo: RoutePath.home },
];

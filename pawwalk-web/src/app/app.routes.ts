import { Routes } from '@angular/router';
import { RoutePath } from './core/constants/routes';
import { authGuard, guestGuard } from './core/guards/auth.guards';

export const routes: Routes = [
  {
    path: RoutePath.signup,
    title: 'Sign up · PawWalk',
    canActivate: [guestGuard],
    loadComponent: () => import('./features/auth/signup-page/signup-page').then((m) => m.SignupPage),
  },
  {
    path: RoutePath.login,
    title: 'Log in · PawWalk',
    canActivate: [guestGuard],
    loadComponent: () => import('./features/auth/login-page/login-page').then((m) => m.LoginPage),
  },
  {
    path: RoutePath.health,
    title: 'System health · PawWalk',
    loadComponent: () => import('./features/system/health-page/health-page').then((m) => m.HealthPage),
  },
  {
    path: RoutePath.owner,
    canActivate: [authGuard], // role check (owner vs walker) arrives with the backend
    loadChildren: () => import('./features/owner/owner.routes').then((m) => m.OWNER_ROUTES),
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

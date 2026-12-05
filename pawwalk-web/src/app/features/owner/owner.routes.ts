import { Routes } from '@angular/router';
import { RoutePath } from '../../core/constants/routes';

// Signed-in check lives on the parent route (authGuard in app.routes.ts).
// TODO(backend phase): add roleGuard(UserRole.Owner) once roles come from our API.
export const OWNER_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('../../layouts/owner-layout/owner-layout').then((m) => m.OwnerLayout),
    children: [
      {
        path: '',
        title: 'Home · PawWalk',
        loadComponent: () => import('./pages/owner-home/owner-home').then((m) => m.OwnerHome),
      },
      {
        path: RoutePath.ownerSearch,
        title: 'Find walkers · PawWalk',
        loadComponent: () => import('./pages/walker-search/walker-search').then((m) => m.WalkerSearch),
      },
      {
        path: RoutePath.ownerNotifications,
        title: 'Notifications · PawWalk',
        loadComponent: () => import('./pages/notifications/notifications').then((m) => m.Notifications),
      },
      {
        path: RoutePath.ownerProfile,
        title: 'My profile · PawWalk',
        loadComponent: () => import('./pages/owner-profile/owner-profile').then((m) => m.OwnerProfilePage),
      },
    ],
  },
];

export const RoutePath = {
  home: '',
  signup: 'signup',
  login: 'login',
  health: 'health',
  owner: 'owner',
  ownerSearch: 'search',
  ownerNotifications: 'notifications',
  ownerProfile: 'profile',
} as const;

export const RouteUrl = {
  home: '/',
  signup: '/signup',
  login: '/login',
  health: '/health',
  owner: {
    home: '/owner',
    search: '/owner/search',
    notifications: '/owner/notifications',
    profile: '/owner/profile',
  },
} as const;

export const QueryParam = {
  role: 'role',
  query: 'q',
  service: 'service',
  returnUrl: 'returnUrl',
} as const;

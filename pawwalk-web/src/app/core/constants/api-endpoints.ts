import { environment } from '../../../environments/environment';

export const ApiEndpoints = {
  health: `${environment.apiBaseUrl}/health`,
  auth: {
    register: `${environment.apiBaseUrl}/auth/register`,
    login: `${environment.apiBaseUrl}/auth/login`,
  },
} as const;

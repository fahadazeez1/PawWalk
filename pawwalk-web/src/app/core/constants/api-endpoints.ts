import { environment } from '../../../environments/environment';

export const ApiEndpoints = {
  health: `${environment.apiBaseUrl}/health`,
} as const;

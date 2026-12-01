import { UserRole } from './user-role';

export interface RegisterRequest {
  role: UserRole;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  password: string;
}

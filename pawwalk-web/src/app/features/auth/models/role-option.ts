import { UserRole } from '../../../core/models/user-role';

export interface RoleOption {
  value: UserRole;
  emoji: string;
  title: string;
  description: string;
}

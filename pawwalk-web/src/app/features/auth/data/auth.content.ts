import { UserRole } from '../../../core/models/user-role';
import { AuthShellContent } from '../models/auth-shell-content';
import { RoleOption } from '../models/role-option';

export const ROLE_OPTIONS: RoleOption[] = [
  { value: UserRole.Owner, emoji: '🐶', title: "I'm a pet parent", description: 'Book trusted walks' },
  { value: UserRole.Walker, emoji: '🦮', title: "I'm a walker", description: 'Earn walking dogs' },
];

export const OWNER_SIGNUP_SHELL: AuthShellContent = {
  emoji: '🐕',
  title: 'Happy walks start here.',
  subtitle: 'Create your free PawWalk account and find verified walkers near you.',
  perks: ['🪪 ID-verified walkers only', '📍 Live tracking during walks', '📸 Photo report after every walk', '💸 Walks from ₹69'],
  tone: 'yellow',
};

export const WALKER_SIGNUP_SHELL: AuthShellContent = {
  emoji: '🦮',
  title: 'Turn dog time into income.',
  subtitle: 'Join our verified walker crew. Set your hours, pick your area, and start earning.',
  perks: ['⏰ Flexible hours', '📍 Choose your service area', '💸 Track every rupee', '🐶 Make new furry friends'],
  tone: 'green',
};

export const LOGIN_SHELL: AuthShellContent = {
  emoji: '🐾',
  title: 'Welcome back!',
  subtitle: 'Your pup has been waiting by the door. Log in to manage walks.',
  perks: ['📅 See upcoming walks', '📍 Track live walks', '⭐ Rate your walkers'],
  tone: 'pink',
};

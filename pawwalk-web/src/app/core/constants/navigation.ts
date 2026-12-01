import { FooterColumn } from '../../shared/models/footer-column';
import { NavAction } from '../../shared/models/nav-action';
import { NavLink } from '../../shared/models/nav-link';
import { UserRole } from '../models/user-role';
import { QueryParam, RouteUrl } from './routes';

export const PUBLIC_NAV_LINKS: NavLink[] = [
  { label: 'Services', path: RouteUrl.home, fragment: 'services' },
  { label: 'How it works', path: RouteUrl.home, fragment: 'how-it-works' },
  { label: 'Pricing', path: RouteUrl.home, fragment: 'pricing' },
  { label: 'Safety', path: RouteUrl.home, fragment: 'safety' },
  { label: 'FAQ', path: RouteUrl.home, fragment: 'faq' },
];

export const PUBLIC_NAV_ACTIONS: NavAction[] = [
  { label: 'Log in', path: RouteUrl.login, variant: 'outline' },
  { label: 'Sign up', path: RouteUrl.signup, variant: 'primary' },
];

export const PUBLIC_FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'Explore',
    links: [
      { label: 'Services', path: RouteUrl.home, fragment: 'services' },
      { label: 'How it works', path: RouteUrl.home, fragment: 'how-it-works' },
      { label: 'Pricing', path: RouteUrl.home, fragment: 'pricing' },
      { label: 'FAQ', path: RouteUrl.home, fragment: 'faq' },
    ],
  },
  {
    title: 'Get started',
    links: [
      { label: 'Book a walk', path: RouteUrl.signup },
      { label: 'Become a walker', path: RouteUrl.signup, queryParams: { [QueryParam.role]: UserRole.Walker } },
      { label: 'Log in', path: RouteUrl.login },
    ],
  },
  {
    title: 'Now walking in',
    links: [],
    notes: ['Noida 🏙️', 'Gurugram 🌆', 'More cities soon 👀'],
  },
];

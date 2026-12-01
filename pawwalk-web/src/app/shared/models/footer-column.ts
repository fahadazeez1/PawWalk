import { NavLink } from './nav-link';

export interface FooterColumn {
  title: string;
  links: NavLink[];
  notes?: string[];
}

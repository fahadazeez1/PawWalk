import { ButtonVariant } from './button-variant';
import { NavLink } from './nav-link';

export interface NavAction extends NavLink {
  variant: ButtonVariant;
}

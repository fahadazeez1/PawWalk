export interface AppNavItem {
  label: string;
  emoji: string;
  path: string;
  /** Match the URL exactly (use for "home"-style routes). */
  exact: boolean;
  badge?: number;
}

export interface NavLink {
  label: string;
  path: string;
  fragment?: string;
  queryParams?: Record<string, string>;
}

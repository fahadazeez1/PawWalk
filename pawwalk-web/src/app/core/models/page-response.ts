/** Mirrors Spring Data's Page JSON so the backend can return Page<T> directly. */
export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  /** Zero-based page index. */
  number: number;
  size: number;
}

/** Generic label/value pair for chip filters and selects in the owner area. */
export interface FilterOption<T> {
  value: T;
  label: string;
  emoji?: string;
}

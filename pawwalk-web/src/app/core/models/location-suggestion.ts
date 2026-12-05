export type LocationSuggestionType = 'CURRENT' | 'SAVED' | 'RECENT' | 'POPULAR';

export interface LocationSuggestion {
  id: string;
  label: string;
  subtitle: string;
  /** Text placed in the search box / sent to the API when chosen. */
  value: string;
  type: LocationSuggestionType;
}

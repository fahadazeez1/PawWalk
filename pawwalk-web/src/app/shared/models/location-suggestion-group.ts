import { LocationSuggestion, LocationSuggestionType } from '../../core/models/location-suggestion';

export interface LocationSuggestionGroup {
  type: LocationSuggestionType;
  label: string;
  emoji: string;
  items: LocationSuggestion[];
}

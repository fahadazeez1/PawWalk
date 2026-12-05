import { LocationSuggestion } from '../models/location-suggestion';

// Static suggestions until a geocoding / places API is wired in.
export const LOCATION_SUGGESTIONS_MOCK: LocationSuggestion[] = [
  { id: 'current', label: 'Use my current location', subtitle: 'Sector 74, Noida (detected)', value: 'Sector 74', type: 'CURRENT' },
  { id: 'saved-1', label: 'Home', subtitle: 'Sector 74, Noida', value: 'Sector 74', type: 'SAVED' },
  { id: 'saved-2', label: "Parents' place", subtitle: 'Sector 62, Noida', value: 'Sector 62', type: 'SAVED' },
  { id: 'recent-1', label: 'Sector 75, Noida', subtitle: 'Searched yesterday', value: 'Sector 75', type: 'RECENT' },
  { id: 'recent-2', label: 'Sector 50, Noida', subtitle: 'Searched 3 days ago', value: 'Sector 50', type: 'RECENT' },
  { id: 'pop-1', label: 'Sector 62, Noida', subtitle: 'Popular · 24 walkers', value: 'Sector 62', type: 'POPULAR' },
  { id: 'pop-2', label: 'Sector 137, Noida', subtitle: 'Popular · 18 walkers', value: 'Sector 137', type: 'POPULAR' },
  { id: 'pop-3', label: 'Sector 18, Noida', subtitle: 'Popular · 21 walkers', value: 'Sector 18', type: 'POPULAR' },
  { id: 'pop-4', label: 'DLF Phase 3, Gurugram', subtitle: 'Coming soon', value: 'DLF Phase 3', type: 'POPULAR' },
];

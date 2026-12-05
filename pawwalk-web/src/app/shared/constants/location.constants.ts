import { LocationSuggestionType } from '../../core/models/location-suggestion';

export const LOCATION_GROUP_META: Record<LocationSuggestionType, { label: string; emoji: string }> = {
  CURRENT: { label: 'Quick pick', emoji: '🎯' },
  SAVED: { label: 'Saved places', emoji: '⭐' },
  RECENT: { label: 'Recent searches', emoji: '🕑' },
  POPULAR: { label: 'Popular near you', emoji: '🔥' },
};

export const LOCATION_GROUP_ORDER: LocationSuggestionType[] = ['CURRENT', 'SAVED', 'RECENT', 'POPULAR'];

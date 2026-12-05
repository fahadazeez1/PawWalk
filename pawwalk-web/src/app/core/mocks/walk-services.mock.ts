import { WalkService } from '../models/walk-service';

// Placeholder catalog. Replace with GET /api/services when the backend exposes it.
export const WALK_SERVICES_MOCK: WalkService[] = [
  { code: 'POTTY_BREAK', name: 'Potty Break', emoji: '🌳', description: 'Quick sniff-and-go', durationMinutes: 15, startingPriceInr: 69, tone: 'sky' },
  { code: 'QUICK_STROLL', name: 'Quick Stroll', emoji: '🐕', description: 'Around the block', durationMinutes: 30, startingPriceInr: 99, tone: 'yellow' },
  { code: 'LONG_ADVENTURE', name: 'Long Adventure', emoji: '🦮', description: 'For zoomie machines', durationMinutes: 60, startingPriceInr: 179, tone: 'green' },
  { code: 'PUPPY_PLAY', name: 'Puppy Playtime', emoji: '🐶', description: 'Gentle walk + play', durationMinutes: 30, startingPriceInr: 99, tone: 'pink' },
  { code: 'SENIOR_CARE', name: 'Senior Pup Care', emoji: '🐕‍🦺', description: 'Slow & patient', durationMinutes: 30, startingPriceInr: 99, tone: 'purple' },
];

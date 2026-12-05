import { minutesAgo } from '../../../core/mocks/mock-time';
import { ActivityItem } from '../models/activity-item';

// Static feed until GET /api/owner/activity exists.
export const ACTIVITY_MOCK: ActivityItem[] = [
  { id: 1, type: 'BOOKING_ACCEPTED', emoji: '✅', tone: 'green', title: 'Rahul accepted your booking', description: "Bruno's Quick Stroll is confirmed for today.", occurredAt: minutesAgo(25) },
  { id: 2, type: 'WALK_COMPLETED', emoji: '🎉', tone: 'yellow', title: 'Walk completed', description: 'Bruno walked 4.3 km with Sneha. Very happy pup!', occurredAt: minutesAgo(60 * 20) },
  { id: 3, type: 'REVIEW_POSTED', emoji: '⭐', tone: 'purple', title: 'You rated Sneha 5 stars', description: '"Bruno came back exhausted and happy!"', occurredAt: minutesAgo(60 * 19) },
  { id: 4, type: 'PAYMENT', emoji: '💸', tone: 'sky', title: 'Payment successful', description: '₹179 paid for Long Adventure.', occurredAt: minutesAgo(60 * 21) },
  { id: 5, type: 'PET_UPDATED', emoji: '🐩', tone: 'pink', title: "Mochi's profile updated", description: 'Walking instructions changed.', occurredAt: minutesAgo(60 * 50) },
  { id: 6, type: 'PROFILE', emoji: '📍', tone: 'orange', title: 'New address added', description: "Parents' place, Sector 62.", occurredAt: minutesAgo(60 * 96) },
];

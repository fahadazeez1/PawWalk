import { minutesAgo } from '../../../core/mocks/mock-time';
import { OwnerNotification } from '../models/owner-notification';

// Static notifications until GET /api/notifications exists.
export const NOTIFICATIONS_MOCK: OwnerNotification[] = [
  { id: 1, category: 'BOOKING', emoji: '✅', title: 'Booking confirmed!', message: "Rahul will pick up Bruno at today's slot. Leash ready?", createdAt: minutesAgo(25), read: false },
  { id: 2, category: 'WALK', emoji: '⏰', title: 'Walk in 2 hours', message: "Quick Stroll with Rahul. We'll ping you when he arrives.", createdAt: minutesAgo(40), read: false },
  { id: 3, category: 'ACCOUNT', emoji: '🆘', title: 'Add an emergency contact', message: "It takes 20 seconds and helps us if we can't reach you.", createdAt: minutesAgo(180), read: false },
  { id: 4, category: 'WALK', emoji: '📸', title: 'Pupdate is here!', message: "Sneha shared 3 photos from Bruno's Long Adventure.", createdAt: minutesAgo(60 * 20), read: true },
  { id: 5, category: 'OFFER', emoji: '🎁', title: 'Weekend treat', message: 'Long Adventures are extra fun on weekends. Book one for Saturday!', createdAt: minutesAgo(60 * 30), read: true },
  { id: 6, category: 'BOOKING', emoji: '⭐', title: 'Rate your walk', message: "How was Mochi's walk with Arjun? Your review helps others.", createdAt: minutesAgo(60 * 45), read: true },
  { id: 7, category: 'ACCOUNT', emoji: '📱', title: 'Phone verified', message: "You're all set to get walk updates by SMS.", createdAt: minutesAgo(60 * 100), read: true },
];

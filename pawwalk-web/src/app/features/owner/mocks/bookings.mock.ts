import { minutesAgo, minutesFromNow } from '../../../core/mocks/mock-time';
import { BookingStatus } from '../../../core/models/booking-status';
import { RecentWalk } from '../models/recent-walk';
import { UpcomingWalk } from '../models/upcoming-walk';

// Static bookings until GET /api/bookings/my-bookings exists.
export const UPCOMING_WALK_MOCK: UpcomingWalk = {
  bookingId: 9001,
  status: BookingStatus.Scheduled,
  serviceCode: 'QUICK_STROLL',
  serviceName: 'Quick Stroll',
  petName: 'Bruno',
  petEmoji: '🐕',
  walkerName: 'Rahul Verma',
  walkerEmoji: '🧑🏽',
  walkerTone: 'yellow',
  walkerRating: 4.9,
  scheduledAt: minutesFromNow(95),
  durationMinutes: 30,
  priceInr: 99,
  pickupLabel: 'Home · Sector 74',
};

export const RECENT_WALKS_MOCK: RecentWalk[] = [
  {
    bookingId: 8994, status: BookingStatus.Completed, serviceCode: 'LONG_ADVENTURE', serviceName: 'Long Adventure',
    serviceEmoji: '🦮', tone: 'green', petName: 'Bruno', walkerId: 204, walkerName: 'Sneha Kapoor',
    completedAt: minutesAgo(60 * 20), durationMinutes: 62, distanceKm: 4.3, priceInr: 179, ownerRating: 5,
  },
  {
    bookingId: 8987, status: BookingStatus.Completed, serviceCode: 'SENIOR_CARE', serviceName: 'Senior Pup Care',
    serviceEmoji: '🐕‍🦺', tone: 'purple', petName: 'Mochi', walkerId: 203, walkerName: 'Arjun Singh',
    completedAt: minutesAgo(60 * 46), durationMinutes: 28, distanceKm: 1.2, priceInr: 89, ownerRating: null,
  },
  {
    bookingId: 8979, status: BookingStatus.Completed, serviceCode: 'QUICK_STROLL', serviceName: 'Quick Stroll',
    serviceEmoji: '🐕', tone: 'yellow', petName: 'Bruno', walkerId: 201, walkerName: 'Rahul Verma',
    completedAt: minutesAgo(60 * 72), durationMinutes: 31, distanceKm: 2.1, priceInr: 99, ownerRating: 5,
  },
  {
    bookingId: 8970, status: BookingStatus.Cancelled, serviceCode: 'POTTY_BREAK', serviceName: 'Potty Break',
    serviceEmoji: '🌳', tone: 'sky', petName: 'Mochi', walkerId: 205, walkerName: 'Imran Khan',
    completedAt: minutesAgo(60 * 120), durationMinutes: 15, distanceKm: null, priceInr: 79, ownerRating: null,
  },
];

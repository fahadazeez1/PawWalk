import { BookingStatus } from '../../../core/models/booking-status';
import { WalkServiceCode } from '../../../core/models/walk-service-code';
import { AccentTone } from '../../../shared/models/accent-tone';

export interface RecentWalk {
  bookingId: number;
  status: BookingStatus;
  serviceCode: WalkServiceCode;
  serviceName: string;
  serviceEmoji: string;
  tone: AccentTone;
  petName: string;
  walkerId: number;
  walkerName: string;
  completedAt: string;
  durationMinutes: number;
  distanceKm: number | null;
  priceInr: number;
  ownerRating: number | null;
}

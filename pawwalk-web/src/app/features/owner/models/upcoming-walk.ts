import { BookingStatus } from '../../../core/models/booking-status';
import { WalkServiceCode } from '../../../core/models/walk-service-code';
import { AccentTone } from '../../../shared/models/accent-tone';

export interface UpcomingWalk {
  bookingId: number;
  status: BookingStatus;
  serviceCode: WalkServiceCode;
  serviceName: string;
  petName: string;
  petEmoji: string;
  walkerName: string;
  walkerEmoji: string;
  walkerTone: AccentTone;
  walkerRating: number;
  scheduledAt: string;
  durationMinutes: number;
  priceInr: number;
  pickupLabel: string;
}

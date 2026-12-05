import { AccentTone } from '../../../shared/models/accent-tone';

export type ActivityType = 'WALK_COMPLETED' | 'BOOKING_ACCEPTED' | 'REVIEW_POSTED' | 'PET_UPDATED' | 'PAYMENT' | 'PROFILE';

export interface ActivityItem {
  id: number;
  type: ActivityType;
  emoji: string;
  tone: AccentTone;
  title: string;
  description: string;
  occurredAt: string;
}

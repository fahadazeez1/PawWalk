import { BookingStatus } from '../../../core/models/booking-status';
import { RouteUrl } from '../../../core/constants/routes';
import { AccentTone } from '../../../shared/models/accent-tone';
import { AppNavItem } from '../../../shared/models/app-nav-item';
import { FilterOption } from '../models/filter-option';
import { NotificationCategory } from '../models/owner-notification';
import { EnergyLevel } from '../models/pet-profile';
import { WalkProgressStep } from '../models/walk-progress-step';
import { WalkerSkill } from '../models/walker-skill';
import { WalkerSortOption } from '../models/walker-sort-option';

export const OwnerConstant = {
  nearbyWalkerLimit: 6,
  drawerNotificationLimit: 5,
  homeSkeletonCount: 3,
  searchSkeletonCount: 6,
} as const;

export const OWNER_NAV_ITEMS: AppNavItem[] = [
  { label: 'Home', emoji: '🏠', path: RouteUrl.owner.home, exact: true },
  { label: 'Find walkers', emoji: '🔍', path: RouteUrl.owner.search, exact: false },
  { label: 'Notifications', emoji: '🔔', path: RouteUrl.owner.notifications, exact: false },
  { label: 'Profile', emoji: '🐶', path: RouteUrl.owner.profile, exact: false },
];

export const WALKER_SKILL_LABELS: Record<WalkerSkill, string> = {
  LARGE_DOGS: 'Large dogs',
  PUPPIES: 'Puppies',
  SENIOR_DOGS: 'Senior dogs',
  REACTIVE_DOGS: 'Reactive dogs',
  MEDICATION: 'Gives medication',
  MULTI_DOG: 'Multi-dog homes',
};

export const WALKER_SKILL_OPTIONS: FilterOption<WalkerSkill>[] = (
  Object.keys(WALKER_SKILL_LABELS) as WalkerSkill[]
).map((skill) => ({ value: skill, label: WALKER_SKILL_LABELS[skill] }));

export const WALKER_SORT_OPTIONS: FilterOption<WalkerSortOption>[] = [
  { value: 'NEAREST', label: 'Nearest first', emoji: '📍' },
  { value: 'TOP_RATED', label: 'Top rated', emoji: '⭐' },
  { value: 'LOWEST_PRICE', label: 'Lowest price', emoji: '💸' },
  { value: 'MOST_WALKS', label: 'Most walks', emoji: '🐾' },
];

export const RATING_FILTER_OPTIONS: FilterOption<number>[] = [
  { value: 0, label: 'Any rating' },
  { value: 4, label: '4.0+', emoji: '⭐' },
  { value: 4.5, label: '4.5+', emoji: '🌟' },
];

export const NOTIFICATION_FILTER_OPTIONS: FilterOption<NotificationCategory | null>[] = [
  { value: null, label: 'All', emoji: '✨' },
  { value: 'WALK', label: 'Walks', emoji: '🦮' },
  { value: 'BOOKING', label: 'Bookings', emoji: '📅' },
  { value: 'OFFER', label: 'Offers', emoji: '🎁' },
  { value: 'ACCOUNT', label: 'Account', emoji: '👤' },
];

export interface StatusMeta {
  label: string;
  tone: AccentTone;
}

export const BOOKING_STATUS_META: Record<BookingStatus, StatusMeta> = {
  [BookingStatus.Requested]: { label: 'Requested', tone: 'orange' },
  [BookingStatus.Accepted]: { label: 'Accepted', tone: 'sky' },
  [BookingStatus.Scheduled]: { label: 'Scheduled', tone: 'purple' },
  [BookingStatus.Arrived]: { label: 'Walker arrived', tone: 'yellow' },
  [BookingStatus.InProgress]: { label: 'Walking now', tone: 'green' },
  [BookingStatus.Completed]: { label: 'Completed', tone: 'green' },
  [BookingStatus.Cancelled]: { label: 'Cancelled', tone: 'pink' },
  [BookingStatus.Rejected]: { label: 'Declined', tone: 'pink' },
};

export const NOTIFICATION_CATEGORY_TONE: Record<NotificationCategory, AccentTone> = {
  WALK: 'green',
  BOOKING: 'yellow',
  OFFER: 'pink',
  ACCOUNT: 'purple',
};

/** Happy-path booking lifecycle shown on the upcoming-walk tracker. */
export const WALK_PROGRESS_STEPS: WalkProgressStep[] = [
  { status: BookingStatus.Requested, label: 'Requested', emoji: '📝' },
  { status: BookingStatus.Accepted, label: 'Accepted', emoji: '✅' },
  { status: BookingStatus.Scheduled, label: 'Scheduled', emoji: '📅' },
  { status: BookingStatus.Arrived, label: 'Arrived', emoji: '🚪' },
  { status: BookingStatus.InProgress, label: 'Walking', emoji: '🦮' },
  { status: BookingStatus.Completed, label: 'Done', emoji: '🎉' },
];

export const ENERGY_LEVEL_LABELS: Record<EnergyLevel, string> = {
  LOW: '🐢 Chill',
  MEDIUM: '🐕 Balanced',
  HIGH: '⚡ Zoomies',
};

export const PUP_TIPS: string[] = [
  'Walk before 9 AM in summer. Hot pavement burns paws. 🔥🐾',
  'Sniffing is enrichment! Let them stop and smell the roses. 🌹',
  'Carry water on walks longer than 30 minutes. 💧',
  'Reflective collars make evening walks safer. ✨',
];

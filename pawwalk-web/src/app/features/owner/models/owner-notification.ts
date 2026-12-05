export type NotificationCategory = 'WALK' | 'BOOKING' | 'OFFER' | 'ACCOUNT';

export interface OwnerNotification {
  id: number;
  category: NotificationCategory;
  emoji: string;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
}

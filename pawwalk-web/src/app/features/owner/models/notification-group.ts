import { OwnerNotification } from './owner-notification';

export interface NotificationGroup {
  label: string;
  items: OwnerNotification[];
}

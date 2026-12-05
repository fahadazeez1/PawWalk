import { Component, computed, input, output } from '@angular/core';
import { RelativeTimePipe } from '../../../../shared/pipes/relative-time.pipe';
import { NOTIFICATION_CATEGORY_TONE } from '../../constants/owner.constants';
import { OwnerNotification } from '../../models/owner-notification';

@Component({
  selector: 'app-notification-item',
  imports: [RelativeTimePipe],
  templateUrl: './notification-item.html',
  styleUrl: './notification-item.scss',
})
export class NotificationItem {
  readonly notification = input.required<OwnerNotification>();
  readonly compact = input(false);
  readonly open = output<OwnerNotification>();

  protected readonly tone = computed(() => NOTIFICATION_CATEGORY_TONE[this.notification().category]);
}

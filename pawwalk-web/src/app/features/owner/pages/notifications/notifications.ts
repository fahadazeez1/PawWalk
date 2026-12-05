import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HelperService } from '../../../../core/services/helper.service';
import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { Skeleton } from '../../../../shared/components/skeleton/skeleton';
import { RevealOnScroll } from '../../../../shared/directives/reveal-on-scroll';
import { NotificationItem } from '../../components/notification-item/notification-item';
import { NOTIFICATION_FILTER_OPTIONS, OwnerConstant } from '../../constants/owner.constants';
import { NotificationGroup } from '../../models/notification-group';
import { NotificationCategory, OwnerNotification } from '../../models/owner-notification';
import { OwnerNotificationService } from '../../services/owner-notification.service';

@Component({
  selector: 'app-notifications',
  imports: [EmptyState, Skeleton, RevealOnScroll, NotificationItem],
  templateUrl: './notifications.html',
  styleUrl: './notifications.scss',
})
export class Notifications implements OnInit {
  private readonly notificationService = inject(OwnerNotificationService);
  private readonly helper = inject(HelperService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly filterOptions = NOTIFICATION_FILTER_OPTIONS;
  protected readonly skeletons = this.helper.range(OwnerConstant.homeSkeletonCount);
  protected readonly loaded = this.notificationService.loaded;
  protected readonly unreadCount = this.notificationService.unreadCount;
  protected readonly activeFilter = signal<NotificationCategory | null>(null);

  private readonly filtered = computed(() => {
    const category = this.activeFilter();
    const all = this.notificationService.notifications();
    return category ? all.filter((item) => item.category === category) : all;
  });

  protected readonly groups = computed<NotificationGroup[]>(() => {
    const items = this.filtered();
    return [
      { label: 'Today', items: items.filter((item) => this.helper.isToday(item.createdAt)) },
      { label: 'Earlier', items: items.filter((item) => !this.helper.isToday(item.createdAt)) },
    ].filter((group) => group.items.length > 0);
  });

  protected readonly subtitle = computed(() =>
    this.unreadCount() ? `You have ${this.unreadCount()} unread. Fresh pupdates! 🐶` : "You're all caught up ✨",
  );

  ngOnInit(): void {
    if (!this.loaded()) {
      this.notificationService.load().pipe(takeUntilDestroyed(this.destroyRef)).subscribe();
    }
  }

  protected setFilter(category: NotificationCategory | null): void {
    this.activeFilter.set(category);
  }

  protected open(notification: OwnerNotification): void {
    this.notificationService.markAsRead(notification.id);
  }

  protected markAllAsRead(): void {
    this.notificationService.markAllAsRead();
  }
}

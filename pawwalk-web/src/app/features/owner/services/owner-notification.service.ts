import { Injectable, computed, signal } from '@angular/core';
import { Observable, delay, of, tap } from 'rxjs';
import { AppConstant } from '../../../core/constants/app.constants';
import { NOTIFICATIONS_MOCK } from '../mocks/notifications.mock';
import { OwnerNotification } from '../models/owner-notification';

/** Shared notification state: the top-bar panel and the notifications page read the same list. */
@Injectable({ providedIn: 'root' })
export class OwnerNotificationService {
  private readonly notificationsState = signal<OwnerNotification[]>([]);
  private readonly loadedState = signal(false);

  readonly notifications = this.notificationsState.asReadonly();
  readonly loaded = this.loadedState.asReadonly();
  readonly unreadCount = computed(() => this.notificationsState().filter((item) => !item.read).length);

  // Backend swap: this.http.get<OwnerNotification[]>(ApiEndpoints.notifications.list)
  load(): Observable<OwnerNotification[]> {
    return of(structuredClone(NOTIFICATIONS_MOCK)).pipe(
      delay(AppConstant.mockLatencyMs),
      tap((items) => {
        this.notificationsState.set(items);
        this.loadedState.set(true);
      }),
    );
  }

  /** Forget cached notifications (call on logout). */
  clear(): void {
    this.notificationsState.set([]);
    this.loadedState.set(false);
  }

  // Backend swap: this.http.patch(ApiEndpoints.notifications.read(id), {})
  markAsRead(id: number): void {
    this.notificationsState.update((items) => items.map((item) => (item.id === id ? { ...item, read: true } : item)));
  }

  // Backend swap: this.http.patch(ApiEndpoints.notifications.readAll, {})
  markAllAsRead(): void {
    this.notificationsState.update((items) => items.map((item) => ({ ...item, read: true })));
  }
}

import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { RouteUrl } from '../../core/constants/routes';
import { FirebaseAuthService } from '../../core/services/firebase-auth.service';
import { HelperService } from '../../core/services/helper.service';
import { NotificationItem } from '../../features/owner/components/notification-item/notification-item';
import { OWNER_NAV_ITEMS, OwnerConstant, PUP_TIPS } from '../../features/owner/constants/owner.constants';
import { OwnerNotification } from '../../features/owner/models/owner-notification';
import { OwnerNotificationService } from '../../features/owner/services/owner-notification.service';
import { OwnerProfileService } from '../../features/owner/services/owner-profile.service';
import { AppSidebar } from '../../shared/components/app-sidebar/app-sidebar';
import { Avatar } from '../../shared/components/avatar/avatar';
import { BottomNav } from '../../shared/components/bottom-nav/bottom-nav';
import { BrandLogo } from '../../shared/components/brand-logo/brand-logo';
import { EmptyState } from '../../shared/components/empty-state/empty-state';
import { SideDrawer } from '../../shared/components/side-drawer/side-drawer';
import { AppNavItem } from '../../shared/models/app-nav-item';

@Component({
  selector: 'app-owner-layout',
  imports: [RouterOutlet, RouterLink, AppSidebar, BottomNav, BrandLogo, Avatar, SideDrawer, EmptyState, NotificationItem],
  templateUrl: './owner-layout.html',
  styleUrl: './owner-layout.scss',
})
export class OwnerLayout implements OnInit {
  private readonly firebaseAuth = inject(FirebaseAuthService);
  private readonly profileService = inject(OwnerProfileService);
  private readonly notificationService = inject(OwnerNotificationService);
  private readonly helper = inject(HelperService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly profile = this.profileService.profile;
  protected readonly unreadCount = this.notificationService.unreadCount;
  protected readonly notificationsOpen = signal(false);
  protected readonly profileUrl = RouteUrl.owner.profile;
  protected readonly notificationsUrl = RouteUrl.owner.notifications;
  protected readonly pupTip = this.helper.pickForToday(PUP_TIPS);

  protected readonly navItems = computed<AppNavItem[]>(() =>
    OWNER_NAV_ITEMS.map((item) =>
      item.path === RouteUrl.owner.notifications ? { ...item, badge: this.unreadCount() } : item,
    ),
  );
  protected readonly latestNotifications = computed(() =>
    this.notificationService.notifications().slice(0, OwnerConstant.drawerNotificationLimit),
  );
  protected readonly locationLabel = computed(() => {
    const address = this.profileService.defaultAddress();
    return address ? `${address.label} · ${address.area}` : 'Add pickup address';
  });
  protected readonly bellLabel = computed(() => `Notifications, ${this.unreadCount()} unread`);

  ngOnInit(): void {
    if (!this.profile()) {
      this.profileService.load().pipe(takeUntilDestroyed(this.destroyRef)).subscribe();
    }
    if (!this.notificationService.loaded()) {
      this.notificationService.load().pipe(takeUntilDestroyed(this.destroyRef)).subscribe();
    }
  }

  protected openNotifications(): void {
    this.notificationsOpen.set(true);
  }

  protected closeNotifications(): void {
    this.notificationsOpen.set(false);
  }

  protected openNotification(notification: OwnerNotification): void {
    this.notificationService.markAsRead(notification.id);
    this.closeNotifications();
    this.router.navigateByUrl(this.notificationsUrl);
  }

  /** Sign out of Firebase, wipe cached user data, then leave the protected area. */
  protected logout(): void {
    this.firebaseAuth
      .signOut()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.profileService.clear();
        this.notificationService.clear();
        this.router.navigateByUrl(RouteUrl.home);
      });
  }
}

import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { finalize, forkJoin } from 'rxjs';
import { QueryParam, RouteUrl } from '../../../../core/constants/routes';
import { WalkService } from '../../../../core/models/walk-service';
import { WalkServiceCode } from '../../../../core/models/walk-service-code';
import { HelperService } from '../../../../core/services/helper.service';
import { WalkServiceCatalogService } from '../../../../core/services/walk-service-catalog.service';
import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { LocationSearch } from '../../../../shared/components/location-search/location-search';
import { Skeleton } from '../../../../shared/components/skeleton/skeleton';
import { SwipeCarousel } from '../../../../shared/components/swipe-carousel/swipe-carousel';
import { RevealOnScroll } from '../../../../shared/directives/reveal-on-scroll';
import { ActivityTimeline } from '../../components/activity-timeline/activity-timeline';
import { PetCard } from '../../components/pet-card/pet-card';
import { ProfileCompletionCard } from '../../components/profile-completion-card/profile-completion-card';
import { RecentWalkItem } from '../../components/recent-walk-item/recent-walk-item';
import { ServicePicker } from '../../components/service-picker/service-picker';
import { UpcomingWalkCard } from '../../components/upcoming-walk-card/upcoming-walk-card';
import { WalkerCard } from '../../components/walker-card/walker-card';
import { OwnerConstant } from '../../constants/owner.constants';
import { ActivityItem } from '../../models/activity-item';
import { RecentWalk } from '../../models/recent-walk';
import { UpcomingWalk } from '../../models/upcoming-walk';
import { WalkerSummary } from '../../models/walker-summary';
import { OwnerActivityService } from '../../services/owner-activity.service';
import { OwnerBookingService } from '../../services/owner-booking.service';
import { OwnerProfileService } from '../../services/owner-profile.service';
import { WalkerDiscoveryService } from '../../services/walker-discovery.service';

@Component({
  selector: 'app-owner-home',
  imports: [
    RouterLink,
    LocationSearch,
    SwipeCarousel,
    Skeleton,
    EmptyState,
    RevealOnScroll,
    ServicePicker,
    UpcomingWalkCard,
    WalkerCard,
    RecentWalkItem,
    ActivityTimeline,
    PetCard,
    ProfileCompletionCard,
  ],
  templateUrl: './owner-home.html',
  styleUrl: './owner-home.scss',
})
export class OwnerHome implements OnInit {
  private readonly catalogService = inject(WalkServiceCatalogService);
  private readonly discoveryService = inject(WalkerDiscoveryService);
  private readonly bookingService = inject(OwnerBookingService);
  private readonly activityService = inject(OwnerActivityService);
  private readonly profileService = inject(OwnerProfileService);
  private readonly helper = inject(HelperService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly searchUrl = RouteUrl.owner.search;
  protected readonly profileUrl = RouteUrl.owner.profile;
  protected readonly greeting = this.helper.getGreeting();
  protected readonly skeletons = this.helper.range(OwnerConstant.homeSkeletonCount);

  protected readonly loading = signal(true);
  protected readonly services = signal<WalkService[]>([]);
  protected readonly nearbyWalkers = signal<WalkerSummary[]>([]);
  protected readonly upcomingWalk = signal<UpcomingWalk | null>(null);
  protected readonly recentWalks = signal<RecentWalk[]>([]);
  protected readonly activity = signal<ActivityItem[]>([]);

  protected readonly profile = this.profileService.profile;
  protected readonly completionPercent = this.profileService.completionPercent;
  protected readonly firstName = computed(() => this.profile()?.firstName ?? 'there');
  protected readonly heroPet = computed(() => this.profile()?.pets[0] ?? null);
  protected readonly heroLine = computed(() => {
    const pet = this.heroPet();
    return pet ? `${pet.name} is giving you the look. Walkies?` : 'Ready to book a walk?';
  });
  protected readonly heroStats = computed(() => {
    const profile = this.profile();
    return profile
      ? [
          { emoji: '🐾', label: `${profile.totalWalks} walks booked` },
          { emoji: '🐶', label: `${profile.pets.length} pets in your pack` },
          { emoji: '📍', label: `${profile.addresses.length} saved places` },
        ]
      : [];
  });

  ngOnInit(): void {
    forkJoin({
      services: this.catalogService.getServices(),
      nearby: this.discoveryService.getNearbyWalkers(OwnerConstant.nearbyWalkerLimit),
      upcoming: this.bookingService.getUpcomingWalk(),
      recent: this.bookingService.getRecentWalks(),
      activity: this.activityService.getRecentActivity(),
    })
      .pipe(
        finalize(() => this.loading.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(({ services, nearby, upcoming, recent, activity }) => {
        this.services.set(services);
        this.nearbyWalkers.set(nearby);
        this.upcomingWalk.set(upcoming);
        this.recentWalks.set(recent);
        this.activity.set(activity);
      });
  }

  protected onSearch(query: string): void {
    this.router.navigate([this.searchUrl], { queryParams: { [QueryParam.query]: query || null } });
  }

  protected onServiceSelect(code: WalkServiceCode): void {
    this.router.navigate([this.searchUrl], { queryParams: { [QueryParam.service]: code } });
  }
}

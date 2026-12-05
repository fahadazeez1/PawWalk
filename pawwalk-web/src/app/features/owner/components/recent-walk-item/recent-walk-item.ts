import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppConstant } from '../../../../core/constants/app.constants';
import { QueryParam, RouteUrl } from '../../../../core/constants/routes';
import { BookingStatus } from '../../../../core/models/booking-status';
import { RelativeTimePipe } from '../../../../shared/pipes/relative-time.pipe';
import { ComingSoonService } from '../../../../shared/services/coming-soon.service';
import { BOOKING_STATUS_META } from '../../constants/owner.constants';
import { RecentWalk } from '../../models/recent-walk';

@Component({
  selector: 'app-recent-walk-item',
  imports: [CurrencyPipe, RouterLink, RelativeTimePipe],
  templateUrl: './recent-walk-item.html',
  styleUrl: './recent-walk-item.scss',
})
export class RecentWalkItem {
  private readonly comingSoon = inject(ComingSoonService);

  readonly walk = input.required<RecentWalk>();

  protected readonly currency = AppConstant.currency;
  protected readonly searchUrl = RouteUrl.owner.search;
  protected readonly statusMeta = computed(() => BOOKING_STATUS_META[this.walk().status]);
  protected readonly isCompleted = computed(() => this.walk().status === BookingStatus.Completed);
  protected readonly canRate = computed(() => this.isCompleted() && this.walk().ownerRating === null);
  protected readonly stars = computed(() => '★'.repeat(this.walk().ownerRating ?? 0));
  protected readonly bookAgainParams = computed(() => ({ [QueryParam.service]: this.walk().serviceCode }));

  protected rate(): void {
    this.comingSoon.notify('Rating walks');
  }
}

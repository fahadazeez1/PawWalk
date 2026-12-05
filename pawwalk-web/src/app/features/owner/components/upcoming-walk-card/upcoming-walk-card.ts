import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { AppConstant } from '../../../../core/constants/app.constants';
import { Avatar } from '../../../../shared/components/avatar/avatar';
import { RelativeTimePipe } from '../../../../shared/pipes/relative-time.pipe';
import { ComingSoonService } from '../../../../shared/services/coming-soon.service';
import { BOOKING_STATUS_META, WALK_PROGRESS_STEPS } from '../../constants/owner.constants';
import { UpcomingWalk } from '../../models/upcoming-walk';
import { WalkProgressStepView } from '../../models/walk-progress-step';

@Component({
  selector: 'app-upcoming-walk-card',
  imports: [CurrencyPipe, DatePipe, RelativeTimePipe, Avatar],
  templateUrl: './upcoming-walk-card.html',
  styleUrl: './upcoming-walk-card.scss',
})
export class UpcomingWalkCard {
  private readonly comingSoon = inject(ComingSoonService);

  readonly walk = input.required<UpcomingWalk>();

  protected readonly currency = AppConstant.currency;
  protected readonly statusMeta = computed(() => BOOKING_STATUS_META[this.walk().status]);
  protected readonly steps = computed<WalkProgressStepView[]>(() => {
    const currentIndex = WALK_PROGRESS_STEPS.findIndex((step) => step.status === this.walk().status);
    return WALK_PROGRESS_STEPS.map((step, index) => ({
      ...step,
      state: index < currentIndex ? 'done' : index === currentIndex ? 'current' : 'todo',
    }));
  });

  protected notify(feature: string): void {
    this.comingSoon.notify(feature);
  }
}

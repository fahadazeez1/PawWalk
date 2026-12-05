import { Component, input } from '@angular/core';
import { RevealOnScroll } from '../../../../shared/directives/reveal-on-scroll';
import { RelativeTimePipe } from '../../../../shared/pipes/relative-time.pipe';
import { ActivityItem } from '../../models/activity-item';

@Component({
  selector: 'app-activity-timeline',
  imports: [RevealOnScroll, RelativeTimePipe],
  templateUrl: './activity-timeline.html',
  styleUrl: './activity-timeline.scss',
})
export class ActivityTimeline {
  readonly items = input.required<ActivityItem[]>();
}

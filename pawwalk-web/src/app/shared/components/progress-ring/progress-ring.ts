import { Component, computed, input } from '@angular/core';
import { AccentTone } from '../../models/accent-tone';

/** Animated circular progress (SVG). Project content into the centre. */
@Component({
  selector: 'app-progress-ring',
  templateUrl: './progress-ring.html',
  styleUrl: './progress-ring.scss',
  host: {
    '[attr.data-tone]': 'tone()',
    '[style.width.px]': 'size()',
    '[style.height.px]': 'size()',
  },
})
export class ProgressRing {
  readonly percent = input.required<number>();
  readonly size = input(120);
  readonly stroke = input(12);
  readonly tone = input<AccentTone>('green');

  protected readonly center = computed(() => this.size() / 2);
  protected readonly radius = computed(() => (this.size() - this.stroke()) / 2);
  protected readonly circumference = computed(() => 2 * Math.PI * this.radius());
  protected readonly circumferenceCss = computed(() => `${this.circumference()}px`);
  protected readonly dashOffset = computed(() => {
    const clamped = Math.min(Math.max(this.percent(), 0), 100);
    return this.circumference() * (1 - clamped / 100);
  });
  protected readonly viewBox = computed(() => `0 0 ${this.size()} ${this.size()}`);
}

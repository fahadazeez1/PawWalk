import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-marquee',
  templateUrl: './marquee.html',
  styleUrl: './marquee.scss',
  host: {
    '[attr.data-variant]': 'variant()',
    '[style.--marquee-duration]': 'durationCss()',
    '[style.--marquee-tilt]': 'tiltCss()',
  },
})
export class Marquee {
  readonly items = input.required<string[]>();
  readonly variant = input<'ink' | 'yellow' | 'green' | 'pink'>('ink');
  readonly durationSeconds = input(28);
  readonly tiltDeg = input(-2);

  protected readonly durationCss = computed(() => `${this.durationSeconds()}s`);
  protected readonly tiltCss = computed(() => `${this.tiltDeg()}deg`);
}

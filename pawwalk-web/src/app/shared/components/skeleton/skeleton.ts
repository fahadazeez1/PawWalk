import { Component, input } from '@angular/core';

/** Shimmer placeholder shown while data loads. */
@Component({
  selector: 'app-skeleton',
  template: '',
  styleUrl: './skeleton.scss',
  host: {
    'aria-hidden': 'true',
    '[style.height.px]': 'height()',
    '[style.border-radius.px]': 'radius()',
  },
})
export class Skeleton {
  readonly height = input(16);
  readonly radius = input(12);
}

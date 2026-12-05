import { Component, computed, input } from '@angular/core';
import { AccentTone } from '../../models/accent-tone';

@Component({
  selector: 'app-avatar',
  templateUrl: './avatar.html',
  styleUrl: './avatar.scss',
  host: {
    '[attr.data-tone]': 'tone()',
    '[style.--avatar-size]': 'sizeCss()',
  },
})
export class Avatar {
  readonly emoji = input.required<string>();
  readonly tone = input<AccentTone>('yellow');
  readonly size = input(48);
  readonly online = input(false);
  readonly verified = input(false);

  protected readonly sizeCss = computed(() => `${this.size()}px`);
}

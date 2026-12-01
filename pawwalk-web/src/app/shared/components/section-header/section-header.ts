import { Component, computed, input } from '@angular/core';
import { RevealOnScroll } from '../../directives/reveal-on-scroll';

@Component({
  selector: 'app-section-header',
  imports: [RevealOnScroll],
  templateUrl: './section-header.html',
  styleUrl: './section-header.scss',
  host: { '[class]': 'hostClass()' },
})
export class SectionHeader {
  readonly eyebrow = input('');
  readonly title = input.required<string>();
  readonly highlight = input('');
  readonly subtitle = input('');
  readonly align = input<'center' | 'left'>('center');
  readonly tone = input<'dark' | 'light'>('dark');

  protected readonly hostClass = computed(() => `align-${this.align()} tone-${this.tone()}`);
}

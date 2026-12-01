import { Component, input, linkedSignal } from '@angular/core';
import { RevealOnScroll } from '../../directives/reveal-on-scroll';
import { FaqItem } from '../../models/faq-item';

let nextFaqId = 0;

@Component({
  selector: 'app-faq-accordion',
  imports: [RevealOnScroll],
  templateUrl: './faq-accordion.html',
  styleUrl: './faq-accordion.scss',
})
export class FaqAccordion {
  readonly items = input.required<FaqItem[]>();
  readonly initiallyOpen = input<number | null>(0);

  protected readonly openIndex = linkedSignal<number | null>(() => this.initiallyOpen());
  protected readonly baseId = `faq-${nextFaqId++}`;

  protected toggle(index: number): void {
    this.openIndex.update((current) => (current === index ? null : index));
  }
}

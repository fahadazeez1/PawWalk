import { Component, input } from '@angular/core';
import { SectionHeader } from '../../../../shared/components/section-header/section-header';
import { RevealOnScroll } from '../../../../shared/directives/reveal-on-scroll';
import { TrustPoint } from '../../models/landing.models';

@Component({
  selector: 'app-trust-section',
  imports: [SectionHeader, RevealOnScroll],
  templateUrl: './trust-section.html',
  styleUrl: './trust-section.scss',
})
export class TrustSection {
  readonly points = input.required<TrustPoint[]>();
}

import { Component, input } from '@angular/core';
import { SectionHeader } from '../../../../shared/components/section-header/section-header';
import { RevealOnScroll } from '../../../../shared/directives/reveal-on-scroll';
import { JourneyStep } from '../../models/landing.models';

@Component({
  selector: 'app-how-it-works-section',
  imports: [SectionHeader, RevealOnScroll],
  templateUrl: './how-it-works-section.html',
  styleUrl: './how-it-works-section.scss',
})
export class HowItWorksSection {
  readonly steps = input.required<JourneyStep[]>();
}

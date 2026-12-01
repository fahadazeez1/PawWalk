import { Component, input } from '@angular/core';
import { SectionHeader } from '../../../../shared/components/section-header/section-header';
import { RevealOnScroll } from '../../../../shared/directives/reveal-on-scroll';
import { ServiceTile } from '../../models/landing.models';

@Component({
  selector: 'app-services-section',
  imports: [SectionHeader, RevealOnScroll],
  templateUrl: './services-section.html',
  styleUrl: './services-section.scss',
})
export class ServicesSection {
  readonly tiles = input.required<ServiceTile[]>();
}

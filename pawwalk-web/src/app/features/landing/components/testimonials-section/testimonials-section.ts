import { Component, input } from '@angular/core';
import { SectionHeader } from '../../../../shared/components/section-header/section-header';
import { SwipeCarousel } from '../../../../shared/components/swipe-carousel/swipe-carousel';
import { Testimonial } from '../../models/landing.models';

@Component({
  selector: 'app-testimonials-section',
  imports: [SectionHeader, SwipeCarousel],
  templateUrl: './testimonials-section.html',
  styleUrl: './testimonials-section.scss',
})
export class TestimonialsSection {
  readonly testimonials = input.required<Testimonial[]>();
}

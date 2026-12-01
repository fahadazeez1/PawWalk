import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RouteUrl } from '../../../../core/constants/routes';
import { SectionHeader } from '../../../../shared/components/section-header/section-header';
import { RevealOnScroll } from '../../../../shared/directives/reveal-on-scroll';
import { PricingPlan } from '../../models/landing.models';

@Component({
  selector: 'app-pricing-section',
  imports: [RouterLink, SectionHeader, RevealOnScroll],
  templateUrl: './pricing-section.html',
  styleUrl: './pricing-section.scss',
})
export class PricingSection {
  readonly plans = input.required<PricingPlan[]>();
  protected readonly signupUrl = RouteUrl.signup;
}

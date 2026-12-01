import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RouteUrl } from '../../../../core/constants/routes';
import { FaqAccordion } from '../../../../shared/components/faq-accordion/faq-accordion';
import { SectionHeader } from '../../../../shared/components/section-header/section-header';
import { FaqItem } from '../../../../shared/models/faq-item';

@Component({
  selector: 'app-faq-section',
  imports: [RouterLink, FaqAccordion, SectionHeader],
  templateUrl: './faq-section.html',
  styleUrl: './faq-section.scss',
})
export class FaqSection {
  readonly items = input.required<FaqItem[]>();
  protected readonly signupUrl = RouteUrl.signup;
}

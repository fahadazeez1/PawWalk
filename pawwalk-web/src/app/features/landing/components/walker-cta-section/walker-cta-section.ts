import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { QueryParam, RouteUrl } from '../../../../core/constants/routes';
import { UserRole } from '../../../../core/models/user-role';
import { RevealOnScroll } from '../../../../shared/directives/reveal-on-scroll';
import { WalkerPerk } from '../../models/landing.models';

@Component({
  selector: 'app-walker-cta-section',
  imports: [RouterLink, RevealOnScroll],
  templateUrl: './walker-cta-section.html',
  styleUrl: './walker-cta-section.scss',
})
export class WalkerCtaSection {
  readonly perks = input.required<WalkerPerk[]>();

  protected readonly signupUrl = RouteUrl.signup;
  protected readonly walkerQueryParams = { [QueryParam.role]: UserRole.Walker };
}

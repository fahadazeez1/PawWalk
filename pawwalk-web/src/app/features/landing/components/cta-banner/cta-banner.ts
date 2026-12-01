import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { QueryParam, RouteUrl } from '../../../../core/constants/routes';
import { UserRole } from '../../../../core/models/user-role';
import { RevealOnScroll } from '../../../../shared/directives/reveal-on-scroll';

@Component({
  selector: 'app-cta-banner',
  imports: [RouterLink, RevealOnScroll],
  templateUrl: './cta-banner.html',
  styleUrl: './cta-banner.scss',
})
export class CtaBanner {
  protected readonly signupUrl = RouteUrl.signup;
  protected readonly walkerQueryParams = { [QueryParam.role]: UserRole.Walker };
}

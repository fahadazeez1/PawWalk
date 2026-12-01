import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RouteUrl } from '../../../core/constants/routes';

@Component({
  selector: 'app-brand-logo',
  imports: [RouterLink],
  templateUrl: './brand-logo.html',
  styleUrl: './brand-logo.scss',
  host: { '[class.brand-logo--light]': "tone() === 'light'" },
})
export class BrandLogo {
  readonly tone = input<'dark' | 'light'>('dark');
  protected readonly homeUrl = RouteUrl.home;
}

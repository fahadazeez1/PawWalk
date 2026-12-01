import { Component, computed, input } from '@angular/core';
import { BrandLogo } from '../../../../shared/components/brand-logo/brand-logo';
import { AuthShellContent } from '../../models/auth-shell-content';

/** Split-screen layout shared by login and signup: colourful story panel + form panel. */
@Component({
  selector: 'app-auth-shell',
  imports: [BrandLogo],
  templateUrl: './auth-shell.html',
  styleUrl: './auth-shell.scss',
})
export class AuthShell {
  readonly content = input.required<AuthShellContent>();

  protected readonly storyList = computed(() => [this.content()]);
}

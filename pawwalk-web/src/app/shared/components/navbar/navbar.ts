import { Component, computed, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavAction } from '../../models/nav-action';
import { NavLink } from '../../models/nav-link';
import { BrandLogo } from '../brand-logo/brand-logo';
import { SideDrawer } from '../side-drawer/side-drawer';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, BrandLogo, SideDrawer],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
  host: { '(window:scroll)': 'onWindowScroll()' },
})
export class Navbar {
  readonly links = input.required<NavLink[]>();
  readonly actions = input<NavAction[]>([]);

  protected readonly menuOpen = signal(false);
  protected readonly scrolled = signal(false);
  protected readonly actionItems = computed(() =>
    this.actions().map((action) => ({ ...action, cssClass: `pw-btn pw-btn--sm pw-btn--${action.variant}` })),
  );
  protected readonly drawerActionItems = computed(() =>
    this.actions().map((action) => ({ ...action, cssClass: `pw-btn pw-btn--block pw-btn--${action.variant}` })),
  );

  protected onWindowScroll(): void {
    this.scrolled.set(window.scrollY > 8);
  }

  protected openMenu(): void {
    this.menuOpen.set(true);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}

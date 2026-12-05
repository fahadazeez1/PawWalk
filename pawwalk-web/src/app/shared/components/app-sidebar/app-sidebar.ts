import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AppNavItem } from '../../models/app-nav-item';
import { BrandLogo } from '../brand-logo/brand-logo';

/** Desktop app navigation (logged-in areas). Project extra content into the footer. */
@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive, BrandLogo],
  templateUrl: './app-sidebar.html',
  styleUrl: './app-sidebar.scss',
})
export class AppSidebar {
  readonly items = input.required<AppNavItem[]>();
}

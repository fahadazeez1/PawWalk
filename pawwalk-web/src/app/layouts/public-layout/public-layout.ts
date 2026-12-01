import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PUBLIC_FOOTER_COLUMNS, PUBLIC_NAV_ACTIONS, PUBLIC_NAV_LINKS } from '../../core/constants/navigation';
import { Footer } from '../../shared/components/footer/footer';
import { Navbar } from '../../shared/components/navbar/navbar';

@Component({
  selector: 'app-public-layout',
  imports: [RouterOutlet, Navbar, Footer],
  templateUrl: './public-layout.html',
})
export class PublicLayout {
  protected readonly navLinks = PUBLIC_NAV_LINKS;
  protected readonly navActions = PUBLIC_NAV_ACTIONS;
  protected readonly footerColumns = PUBLIC_FOOTER_COLUMNS;
  protected readonly footerTagline = 'Trusted, budget-friendly dog walks in Noida & Gurugram. Happy dogs, stress-free humans.';
}

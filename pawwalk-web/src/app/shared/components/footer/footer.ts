import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FooterColumn } from '../../models/footer-column';
import { BrandLogo } from '../brand-logo/brand-logo';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, BrandLogo],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  readonly columns = input.required<FooterColumn[]>();
  readonly tagline = input('');

  protected readonly year = new Date().getFullYear();
}

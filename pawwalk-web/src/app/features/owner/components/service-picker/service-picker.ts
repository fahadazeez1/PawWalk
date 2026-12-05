import { CurrencyPipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { AppConstant } from '../../../../core/constants/app.constants';
import { WalkService } from '../../../../core/models/walk-service';
import { WalkServiceCode } from '../../../../core/models/walk-service-code';
import { RevealOnScroll } from '../../../../shared/directives/reveal-on-scroll';

/** Service selector: big tiles (home) or compact chips (search filters). */
@Component({
  selector: 'app-service-picker',
  imports: [CurrencyPipe, RevealOnScroll],
  templateUrl: './service-picker.html',
  styleUrl: './service-picker.scss',
})
export class ServicePicker {
  readonly services = input.required<WalkService[]>();
  readonly selected = input<WalkServiceCode | null>(null);
  readonly variant = input<'tiles' | 'chips'>('tiles');
  readonly select = output<WalkServiceCode>();

  protected readonly currency = AppConstant.currency;
}

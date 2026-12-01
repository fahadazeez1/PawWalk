import { Component, computed, input } from '@angular/core';
import { ButtonSize } from '../../models/button-size';
import { ButtonVariant } from '../../models/button-variant';

@Component({
  selector: 'app-button',
  templateUrl: './button.html',
  styleUrl: './button.scss',
  host: { '[class.block]': 'block()' },
})
export class Button {
  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<ButtonSize>('md');
  readonly type = input<'button' | 'submit'>('button');
  readonly loading = input(false);
  readonly disabled = input(false);
  readonly block = input(false);

  protected readonly cssClass = computed(
    () => `pw-btn pw-btn--${this.variant()} pw-btn--${this.size()}${this.block() ? ' pw-btn--block' : ''}`,
  );
  protected readonly isDisabled = computed(() => this.disabled() || this.loading());
}

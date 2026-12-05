import { Component, input, output } from '@angular/core';

/** "Continue with Google" button used on login + signup. */
@Component({
  selector: 'app-google-button',
  templateUrl: './google-button.html',
  styleUrl: './google-button.scss',
})
export class GoogleButton {
  readonly loading = input(false);
  readonly disabled = input(false);
  readonly pressed = output<void>();
}

import { Component, input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  templateUrl: './empty-state.html',
  styleUrl: './empty-state.scss',
})
export class EmptyState {
  readonly emoji = input('🐾');
  readonly title = input.required<string>();
  readonly message = input('');
}

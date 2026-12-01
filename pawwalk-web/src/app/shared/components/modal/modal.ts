import { Component, computed, effect, inject, input, model } from '@angular/core';
import { ScrollLockService } from '../../services/scroll-lock.service';

let nextModalId = 0;

@Component({
  selector: 'app-modal',
  templateUrl: './modal.html',
  styleUrl: './modal.scss',
  host: { '(document:keydown.escape)': 'close()' },
})
export class Modal {
  private readonly scrollLock = inject(ScrollLockService);

  readonly open = model(false);
  readonly title = input('');
  readonly emoji = input('');
  readonly size = input<'sm' | 'md'>('md');
  readonly closeOnBackdrop = input(true);

  protected readonly titleId = `app-modal-title-${nextModalId++}`;
  protected readonly sizeClass = computed(() => `modal--${this.size()}`);

  constructor() {
    effect((onCleanup) => {
      if (!this.open()) {
        return;
      }
      this.scrollLock.lock();
      onCleanup(() => this.scrollLock.unlock());
    });
  }

  close(): void {
    if (this.open()) {
      this.open.set(false);
    }
  }

  protected onBackdropClick(): void {
    if (this.closeOnBackdrop()) {
      this.close();
    }
  }
}

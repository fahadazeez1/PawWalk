import { Component, effect, inject, input, model } from '@angular/core';
import { ScrollLockService } from '../../services/scroll-lock.service';

@Component({
  selector: 'app-side-drawer',
  templateUrl: './side-drawer.html',
  styleUrl: './side-drawer.scss',
  host: { '(document:keydown.escape)': 'close()' },
})
export class SideDrawer {
  private readonly scrollLock = inject(ScrollLockService);

  readonly open = model(false);
  readonly ariaLabel = input('Menu');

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
}

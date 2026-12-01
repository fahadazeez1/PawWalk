import { DOCUMENT, Injectable, inject } from '@angular/core';

/** Locks page scroll while any overlay (modal, drawer) is open. */
@Injectable({ providedIn: 'root' })
export class ScrollLockService {
  private readonly document = inject(DOCUMENT);
  private lockCount = 0;

  lock(): void {
    if (this.lockCount++ === 0) {
      this.document.body.style.overflow = 'hidden';
    }
  }

  unlock(): void {
    if (this.lockCount === 0) {
      return;
    }
    if (--this.lockCount === 0) {
      this.document.body.style.overflow = '';
    }
  }
}

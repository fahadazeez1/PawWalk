import { Injectable, inject } from '@angular/core';
import { NzMessageService } from 'ng-zorro-antd/message';

/** One place to show "not built yet" feedback while features are static. */
@Injectable({ providedIn: 'root' })
export class ComingSoonService {
  private readonly message = inject(NzMessageService);

  notify(feature: string): void {
    this.message.info(`${feature} is coming soon 🚧`);
  }
}

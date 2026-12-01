import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { HealthResponse } from '../../../core/models/health-response';
import { HealthService } from '../../../core/services/health.service';
import { Button } from '../../../shared/components/button/button';

@Component({
  selector: 'app-health-page',
  imports: [NzCardModule, NzTagModule, Button],
  templateUrl: './health-page.html',
  styleUrl: './health-page.scss',
})
export class HealthPage implements OnInit {
  private readonly healthService = inject(HealthService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly health = signal<HealthResponse | null>(null);
  protected readonly error = signal<string | null>(null);
  protected readonly loading = signal(false);

  ngOnInit(): void {
    this.checkHealth();
  }

  protected checkHealth(): void {
    this.loading.set(true);
    this.error.set(null);
    this.healthService
      .check()
      .pipe(
        finalize(() => this.loading.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (response) => this.health.set(response),
        error: () => {
          this.health.set(null);
          this.error.set('Backend not reachable. Is Spring Boot running on :8080?');
        },
      });
  }
}

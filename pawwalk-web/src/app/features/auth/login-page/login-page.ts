import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NzAlertModule } from 'ng-zorro-antd/alert';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { finalize } from 'rxjs';
import { RouteUrl } from '../../../core/constants/routes';
import { AuthService } from '../../../core/services/auth.service';
import { HelperService } from '../../../core/services/helper.service';
import { Button } from '../../../shared/components/button/button';
import { AuthShell } from '../components/auth-shell/auth-shell';
import { LOGIN_SHELL } from '../data/auth.content';

@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule, RouterLink, NzAlertModule, NzFormModule, NzInputModule, AuthShell, Button],
  templateUrl: './login-page.html',
  styleUrl: './login-page.scss',
})
export class LoginPage {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly authService = inject(AuthService);
  private readonly helper = inject(HelperService);

  protected readonly shellContent = LOGIN_SHELL;
  protected readonly homeUrl = RouteUrl.home;
  protected readonly signupUrl = RouteUrl.signup;

  protected readonly loading = signal(false);
  protected readonly errorMessage = signal<string | null>(null);

  protected readonly form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  protected submit(): void {
    if (this.form.invalid) {
      this.helper.markFormDirty(this.form);
      return;
    }

    this.loading.set(true);
    this.errorMessage.set(null);

    const { email, password } = this.form.getRawValue();
    this.authService
      .login({ email: email.trim().toLowerCase(), password })
      .pipe(
        finalize(() => this.loading.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        // Token storage + role-based redirect come with the auth module.
        next: () => this.router.navigateByUrl(this.homeUrl),
        error: (error: unknown) =>
          this.errorMessage.set(this.helper.getErrorMessage(error, 'Invalid email or password.')),
      });
  }
}

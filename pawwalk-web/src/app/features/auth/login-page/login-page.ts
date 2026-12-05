import { Component, DestroyRef, WritableSignal, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NzAlertModule } from 'ng-zorro-antd/alert';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { Observable, finalize } from 'rxjs';
import { QueryParam, RouteUrl } from '../../../core/constants/routes';
import { FirebaseAuthService } from '../../../core/services/firebase-auth.service';
import { HelperService } from '../../../core/services/helper.service';
import { Button } from '../../../shared/components/button/button';
import { AuthShell } from '../components/auth-shell/auth-shell';
import { GoogleButton } from '../components/google-button/google-button';
import { LOGIN_SHELL } from '../data/auth.content';

@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule, RouterLink, NzAlertModule, NzFormModule, NzInputModule, AuthShell, Button, GoogleButton],
  templateUrl: './login-page.html',
  styleUrl: './login-page.scss',
})
export class LoginPage {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly firebaseAuth = inject(FirebaseAuthService);
  private readonly helper = inject(HelperService);

  protected readonly shellContent = LOGIN_SHELL;
  protected readonly homeUrl = RouteUrl.home;
  protected readonly signupUrl = RouteUrl.signup;

  protected readonly emailLoading = signal(false);
  protected readonly googleLoading = signal(false);
  protected readonly busy = computed(() => this.emailLoading() || this.googleLoading());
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
    const { email, password } = this.form.getRawValue();
    this.runSignIn(this.firebaseAuth.signInWithEmail(email.trim().toLowerCase(), password), this.emailLoading);
  }

  protected continueWithGoogle(): void {
    this.runSignIn(this.firebaseAuth.signInWithGoogle(), this.googleLoading);
  }

  /** Shared flow for every sign-in method: loading → call Firebase → redirect or show error. */
  private runSignIn(signIn$: Observable<unknown>, loading: WritableSignal<boolean>): void {
    loading.set(true);
    this.errorMessage.set(null);

    signIn$
      .pipe(
        finalize(() => loading.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: () => this.router.navigateByUrl(this.safeReturnUrl()),
        error: (error: unknown) => {
          if (!this.helper.isSilentError(error)) {
            this.errorMessage.set(this.helper.getErrorMessage(error, "Couldn't log you in. Please try again."));
          }
        },
      });
  }

  /** Only allow in-app paths ("/owner/..."), never "https://evil.com" or "//evil.com". */
  private safeReturnUrl(): string {
    const returnUrl = this.route.snapshot.queryParamMap.get(QueryParam.returnUrl);
    return returnUrl?.startsWith('/') && !returnUrl.startsWith('//') ? returnUrl : RouteUrl.owner.home;
  }
}

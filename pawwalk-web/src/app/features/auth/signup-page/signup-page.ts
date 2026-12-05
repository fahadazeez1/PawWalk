import { Component, DestroyRef, WritableSignal, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NzAlertModule } from 'ng-zorro-antd/alert';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { Observable, finalize } from 'rxjs';
import { QueryParam, RouteUrl } from '../../../core/constants/routes';
import { SERVICE_CITIES } from '../../../core/constants/service-cities';
import { ValidationPattern } from '../../../core/constants/validation-patterns';
import { UserRole } from '../../../core/models/user-role';
import { FirebaseAuthService } from '../../../core/services/firebase-auth.service';
import { HelperService } from '../../../core/services/helper.service';
import { Button } from '../../../shared/components/button/button';
import { Modal } from '../../../shared/components/modal/modal';
import { AuthShell } from '../components/auth-shell/auth-shell';
import { GoogleButton } from '../components/google-button/google-button';
import { OWNER_SIGNUP_SHELL, ROLE_OPTIONS, WALKER_SIGNUP_SHELL } from '../data/auth.content';

@Component({
  selector: 'app-signup-page',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    NzAlertModule,
    NzCheckboxModule,
    NzFormModule,
    NzInputModule,
    NzSelectModule,
    AuthShell,
    Button,
    GoogleButton,
    Modal,
  ],
  templateUrl: './signup-page.html',
  styleUrl: './signup-page.scss',
})
export class SignupPage {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly firebaseAuth = inject(FirebaseAuthService);
  private readonly helper = inject(HelperService);

  protected readonly roleOptions = ROLE_OPTIONS;
  protected readonly cities = SERVICE_CITIES;
  protected readonly homeUrl = RouteUrl.home;
  protected readonly loginUrl = RouteUrl.login;

  protected readonly emailLoading = signal(false);
  protected readonly googleLoading = signal(false);
  protected readonly busy = computed(() => this.emailLoading() || this.googleLoading());
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly successOpen = signal(false);

  protected readonly form = this.fb.group({
    role: this.fb.control<UserRole>(this.initialRole()),
    fullName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(80)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(120)]],
    phone: ['', [Validators.required, Validators.pattern(ValidationPattern.indianMobile)]],
    city: ['', Validators.required],
    password: ['', [Validators.required, Validators.pattern(ValidationPattern.password)]],
    acceptTerms: [false, Validators.requiredTrue],
  });

  protected readonly selectedRole = toSignal(this.form.controls.role.valueChanges, {
    initialValue: this.form.controls.role.value,
  });
  protected readonly shellContent = computed(() =>
    this.selectedRole() === UserRole.Walker ? WALKER_SIGNUP_SHELL : OWNER_SIGNUP_SHELL,
  );

  protected selectRole(role: UserRole): void {
    this.form.controls.role.setValue(role);
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.helper.markFormDirty(this.form);
      return;
    }
    const { fullName, email, password } = this.form.getRawValue();
    // Firebase stores identity only (email, password, name).
    // TODO(backend phase): after this succeeds, POST role + phone + city to /api/users/me.
    this.runSignUp(
      this.firebaseAuth.signUpWithEmail(email.trim().toLowerCase(), password, fullName.trim()),
      this.emailLoading,
    );
  }

  protected continueWithGoogle(): void {
    // Google gives us name + email; phone/city will be asked in an onboarding step (backend phase).
    this.runSignUp(this.firebaseAuth.signInWithGoogle(), this.googleLoading);
  }

  protected goToDashboard(): void {
    this.successOpen.set(false);
    this.router.navigateByUrl(RouteUrl.owner.home);
  }

  private runSignUp(signUp$: Observable<unknown>, loading: WritableSignal<boolean>): void {
    loading.set(true);
    this.errorMessage.set(null);

    signUp$
      .pipe(
        finalize(() => loading.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: () => this.successOpen.set(true),
        error: (error: unknown) => {
          if (!this.helper.isSilentError(error)) {
            this.errorMessage.set(this.helper.getErrorMessage(error, "We couldn't create your account. Please try again."));
          }
        },
      });
  }

  private initialRole(): UserRole {
    const roleParam = this.route.snapshot.queryParamMap.get(QueryParam.role);
    return roleParam === UserRole.Walker ? UserRole.Walker : UserRole.Owner;
  }
}

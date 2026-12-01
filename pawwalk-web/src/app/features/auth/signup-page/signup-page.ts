import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NzAlertModule } from 'ng-zorro-antd/alert';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { finalize } from 'rxjs';
import { QueryParam, RouteUrl } from '../../../core/constants/routes';
import { SERVICE_CITIES } from '../../../core/constants/service-cities';
import { ValidationPattern } from '../../../core/constants/validation-patterns';
import { RegisterRequest } from '../../../core/models/register-request';
import { UserRole } from '../../../core/models/user-role';
import { AuthService } from '../../../core/services/auth.service';
import { HelperService } from '../../../core/services/helper.service';
import { Button } from '../../../shared/components/button/button';
import { Modal } from '../../../shared/components/modal/modal';
import { AuthShell } from '../components/auth-shell/auth-shell';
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
  private readonly authService = inject(AuthService);
  private readonly helper = inject(HelperService);

  protected readonly roleOptions = ROLE_OPTIONS;
  protected readonly cities = SERVICE_CITIES;
  protected readonly homeUrl = RouteUrl.home;
  protected readonly loginUrl = RouteUrl.login;

  protected readonly loading = signal(false);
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

    this.loading.set(true);
    this.errorMessage.set(null);

    this.authService
      .register(this.toRequest())
      .pipe(
        finalize(() => this.loading.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: () => this.successOpen.set(true),
        error: (error: unknown) =>
          this.errorMessage.set(this.helper.getErrorMessage(error, "We couldn't create your account. Please try again.")),
      });
  }

  protected goToLogin(): void {
    this.successOpen.set(false);
    this.router.navigateByUrl(this.loginUrl);
  }

  private toRequest(): RegisterRequest {
    const { role, fullName, email, phone, city, password } = this.form.getRawValue();
    return { role, fullName: fullName.trim(), email: email.trim().toLowerCase(), phone, city, password };
  }

  private initialRole(): UserRole {
    const roleParam = this.route.snapshot.queryParamMap.get(QueryParam.role);
    return roleParam === UserRole.Walker ? UserRole.Walker : UserRole.Owner;
  }
}

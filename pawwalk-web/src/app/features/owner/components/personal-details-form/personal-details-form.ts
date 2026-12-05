import { Component, DestroyRef, OnInit, inject, input, output, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NzAlertModule } from 'ng-zorro-antd/alert';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { finalize } from 'rxjs';
import { SERVICE_CITIES } from '../../../../core/constants/service-cities';
import { ValidationPattern } from '../../../../core/constants/validation-patterns';
import { HelperService } from '../../../../core/services/helper.service';
import { Button } from '../../../../shared/components/button/button';
import { OwnerProfile } from '../../models/owner-profile';
import { OwnerProfileService } from '../../services/owner-profile.service';

@Component({
  selector: 'app-personal-details-form',
  imports: [ReactiveFormsModule, NzAlertModule, NzFormModule, NzInputModule, NzSelectModule, Button],
  templateUrl: './personal-details-form.html',
  styleUrl: './personal-details-form.scss',
})
export class PersonalDetailsForm implements OnInit {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly profileService = inject(OwnerProfileService);
  private readonly helper = inject(HelperService);

  readonly profile = input.required<OwnerProfile>();
  readonly saved = output<void>();
  readonly cancelled = output<void>();

  protected readonly cities = SERVICE_CITIES;
  protected readonly saving = signal(false);
  protected readonly errorMessage = signal<string | null>(null);

  protected readonly form = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(80)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(120)]],
    phone: ['', [Validators.required, Validators.pattern(ValidationPattern.indianMobile)]],
    city: ['', Validators.required],
  });

  ngOnInit(): void {
    const { fullName, email, phone, city } = this.profile();
    this.form.setValue({ fullName, email, phone, city });
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.helper.markFormDirty(this.form);
      return;
    }

    this.saving.set(true);
    this.errorMessage.set(null);

    const { fullName, email, phone, city } = this.form.getRawValue();
    this.profileService
      .updatePersonalDetails({ fullName: fullName.trim(), email: email.trim().toLowerCase(), phone, city })
      .pipe(
        finalize(() => this.saving.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: () => this.saved.emit(),
        error: (error: unknown) =>
          this.errorMessage.set(this.helper.getErrorMessage(error, "Couldn't save your details. Please try again.")),
      });
  }
}

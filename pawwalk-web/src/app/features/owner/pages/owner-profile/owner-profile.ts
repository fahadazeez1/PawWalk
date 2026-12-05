import { DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzSwitchModule } from 'ng-zorro-antd/switch';
import { SERVICE_CITIES } from '../../../../core/constants/service-cities';
import { Avatar } from '../../../../shared/components/avatar/avatar';
import { Modal } from '../../../../shared/components/modal/modal';
import { Skeleton } from '../../../../shared/components/skeleton/skeleton';
import { RevealOnScroll } from '../../../../shared/directives/reveal-on-scroll';
import { ComingSoonService } from '../../../../shared/services/coming-soon.service';
import { PersonalDetailsForm } from '../../components/personal-details-form/personal-details-form';
import { PetCard } from '../../components/pet-card/pet-card';
import { ProfileCompletionCard } from '../../components/profile-completion-card/profile-completion-card';
import { ProfileDetailRow } from '../../models/profile-detail-row';
import { OwnerProfileService } from '../../services/owner-profile.service';

@Component({
  selector: 'app-owner-profile',
  imports: [
    DatePipe,
    FormsModule,
    NzSwitchModule,
    Avatar,
    Modal,
    Skeleton,
    RevealOnScroll,
    PetCard,
    ProfileCompletionCard,
    PersonalDetailsForm,
  ],
  templateUrl: './owner-profile.html',
  styleUrl: './owner-profile.scss',
})
export class OwnerProfilePage {
  private readonly profileService = inject(OwnerProfileService);
  private readonly comingSoon = inject(ComingSoonService);
  private readonly message = inject(NzMessageService);

  protected readonly profile = this.profileService.profile;
  protected readonly completionPercent = this.profileService.completionPercent;
  protected readonly editOpen = signal(false);

  protected readonly cityLabel = computed(() => {
    const city = this.profile()?.city ?? '';
    return SERVICE_CITIES.find((option) => option.value === city)?.label ?? city;
  });
  protected readonly isFullyVerified = computed(() => !!this.profile()?.emailVerified && !!this.profile()?.phoneVerified);
  protected readonly stats = computed(() => {
    const profile = this.profile();
    return profile
      ? [
          { emoji: '🐾', value: profile.totalWalks, label: 'Walks booked' },
          { emoji: '🐶', value: profile.pets.length, label: 'Pets' },
          { emoji: '📍', value: profile.addresses.length, label: 'Places' },
        ]
      : [];
  });
  protected readonly detailRows = computed<ProfileDetailRow[]>(() => {
    const profile = this.profile();
    return profile
      ? [
          { label: 'Full name', value: profile.fullName, verified: null },
          { label: 'Email', value: profile.email, verified: profile.emailVerified },
          { label: 'Mobile', value: `+91 ${profile.phone}`, verified: profile.phoneVerified },
          { label: 'City', value: this.cityLabel(), verified: null },
        ]
      : [];
  });

  protected openEdit(): void {
    this.editOpen.set(true);
  }

  protected closeEdit(): void {
    this.editOpen.set(false);
  }

  protected onSaved(): void {
    this.closeEdit();
    this.message.success('Profile updated 🎉');
  }

  protected onPreferenceChange(key: string, enabled: boolean): void {
    this.profileService.updatePreference(key, enabled);
  }

  protected notify(feature: string): void {
    this.comingSoon.notify(feature);
  }
}

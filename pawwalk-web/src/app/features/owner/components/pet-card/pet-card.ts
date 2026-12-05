import { Component, computed, inject, input } from '@angular/core';
import { AccentTone } from '../../../../shared/models/accent-tone';
import { ComingSoonService } from '../../../../shared/services/coming-soon.service';
import { ENERGY_LEVEL_LABELS } from '../../constants/owner.constants';
import { PetProfile } from '../../models/pet-profile';

@Component({
  selector: 'app-pet-card',
  templateUrl: './pet-card.html',
  styleUrl: './pet-card.scss',
})
export class PetCard {
  private readonly comingSoon = inject(ComingSoonService);

  readonly pet = input.required<PetProfile>();
  readonly variant = input<'compact' | 'full'>('compact');

  protected readonly energyLabel = computed(() => ENERGY_LEVEL_LABELS[this.pet().energyLevel]);
  protected readonly summary = computed(() => `${this.pet().breed} · ${this.pet().ageYears} yrs · ${this.pet().weightKg} kg`);
  protected readonly chips = computed<{ label: string; tone: AccentTone }[]>(() => {
    const pet = this.pet();
    return [
      { label: pet.gender === 'MALE' ? '♂ Boy' : '♀ Girl', tone: pet.tone },
      { label: this.energyLabel(), tone: 'orange' },
      pet.vaccinated ? { label: '💉 Vaccinated', tone: 'green' } : { label: '⚠️ Vaccination pending', tone: 'pink' },
      pet.goodWithDogs ? { label: '🐕 Good with dogs', tone: 'green' } : { label: '🙅 Solo walks only', tone: 'pink' },
    ];
  });

  protected edit(): void {
    this.comingSoon.notify(`Editing ${this.pet().name}'s profile`);
  }
}

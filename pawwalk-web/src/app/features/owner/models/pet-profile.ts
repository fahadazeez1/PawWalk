import { AccentTone } from '../../../shared/models/accent-tone';

export type EnergyLevel = 'LOW' | 'MEDIUM' | 'HIGH';

export interface PetProfile {
  id: number;
  name: string;
  emoji: string;
  tone: AccentTone;
  breed: string;
  ageYears: number;
  weightKg: number;
  gender: 'MALE' | 'FEMALE';
  energyLevel: EnergyLevel;
  temperament: string[];
  goodWithDogs: boolean;
  walkingInstructions: string;
  healthNotes: string | null;
  vaccinated: boolean;
}

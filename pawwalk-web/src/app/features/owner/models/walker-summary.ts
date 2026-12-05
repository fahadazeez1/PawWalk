import { WalkServiceCode } from '../../../core/models/walk-service-code';
import { AccentTone } from '../../../shared/models/accent-tone';
import { WalkerSkill } from './walker-skill';

export interface WalkerSummary {
  id: number;
  name: string;
  avatarEmoji: string;
  tone: AccentTone;
  tagline: string;
  area: string;
  distanceKm: number;
  rating: number;
  reviewCount: number;
  completedWalks: number;
  experienceYears: number;
  startingPriceInr: number;
  verified: boolean;
  nextAvailableLabel: string;
  languages: string[];
  skills: WalkerSkill[];
  services: WalkServiceCode[];
}

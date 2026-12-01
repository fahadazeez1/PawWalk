import { AccentTone } from '../../../shared/models/accent-tone';

export interface HeroHighlight {
  emoji: string;
  label: string;
}

export interface ServiceTile {
  emoji: string;
  title: string;
  description: string;
  priceLabel: string;
  tone: AccentTone;
  badge?: string;
}

export interface JourneyStep {
  emoji: string;
  title: string;
  description: string;
  tone: AccentTone;
}

export interface TrustPoint {
  emoji: string;
  title: string;
  description: string;
}

export interface PricingPlan {
  emoji: string;
  name: string;
  price: string;
  duration: string;
  features: string[];
  tone: AccentTone;
  popular?: boolean;
}

export interface Testimonial {
  quote: string;
  ownerName: string;
  petName: string;
  area: string;
  emoji: string;
  tone: AccentTone;
}

export interface WalkerPerk {
  emoji: string;
  label: string;
}

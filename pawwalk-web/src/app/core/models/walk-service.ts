import { AccentTone } from '../../shared/models/accent-tone';
import { WalkServiceCode } from './walk-service-code';

export interface WalkService {
  code: WalkServiceCode;
  name: string;
  emoji: string;
  description: string;
  durationMinutes: number;
  startingPriceInr: number;
  tone: AccentTone;
}

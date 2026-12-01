import { AccentTone } from '../../../shared/models/accent-tone';

export interface AuthShellContent {
  emoji: string;
  title: string;
  subtitle: string;
  perks: string[];
  tone: AccentTone;
}

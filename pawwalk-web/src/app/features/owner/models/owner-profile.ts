import { EmergencyContact } from './emergency-contact';
import { NotificationPreference } from './notification-preference';
import { PetProfile } from './pet-profile';
import { ProfileCompletionItem } from './profile-completion-item';
import { SavedAddress } from './saved-address';

export interface OwnerProfile {
  id: number;
  fullName: string;
  firstName: string;
  avatarEmoji: string;
  email: string;
  emailVerified: boolean;
  phone: string;
  phoneVerified: boolean;
  city: string;
  memberSince: string;
  totalWalks: number;
  addresses: SavedAddress[];
  pets: PetProfile[];
  emergencyContact: EmergencyContact | null;
  preferences: NotificationPreference[];
  completion: ProfileCompletionItem[];
}

export interface SavedAddress {
  id: number;
  label: string;
  emoji: string;
  line1: string;
  area: string;
  city: string;
  pickupNote: string | null;
  isDefault: boolean;
}

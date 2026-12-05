export interface ProfileDetailRow {
  label: string;
  value: string;
  /** null = verification not applicable to this field. */
  verified: boolean | null;
}

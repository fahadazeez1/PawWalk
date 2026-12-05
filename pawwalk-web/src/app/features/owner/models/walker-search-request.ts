import { WalkServiceCode } from '../../../core/models/walk-service-code';
import { WalkerSkill } from './walker-skill';
import { WalkerSortOption } from './walker-sort-option';

export interface WalkerSearchRequest {
  query: string;
  serviceCode: WalkServiceCode | null;
  minRating: number;
  skills: WalkerSkill[];
  verifiedOnly: boolean;
  sortBy: WalkerSortOption;
  /** Zero-based page index (Spring Pageable). */
  page: number;
  size: number;
}

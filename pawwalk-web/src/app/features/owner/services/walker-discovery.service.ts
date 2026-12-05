import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { AppConstant } from '../../../core/constants/app.constants';
import { PageResponse } from '../../../core/models/page-response';
import { WALKERS_MOCK } from '../mocks/walkers.mock';
import { WalkerSearchRequest } from '../models/walker-search-request';
import { WalkerSortOption } from '../models/walker-sort-option';
import { WalkerSummary } from '../models/walker-summary';

const SORTERS: Record<WalkerSortOption, (a: WalkerSummary, b: WalkerSummary) => number> = {
  NEAREST: (a, b) => a.distanceKm - b.distanceKm,
  TOP_RATED: (a, b) => b.rating - a.rating,
  LOWEST_PRICE: (a, b) => a.startingPriceInr - b.startingPriceInr,
  MOST_WALKS: (a, b) => b.completedWalks - a.completedWalks,
};

@Injectable({ providedIn: 'root' })
export class WalkerDiscoveryService {
  // Backend swap: this.http.get<WalkerSummary[]>(ApiEndpoints.walkers.nearby, { params: { limit } })
  getNearbyWalkers(limit: number): Observable<WalkerSummary[]> {
    const nearest = [...WALKERS_MOCK].filter((walker) => walker.verified).sort(SORTERS.NEAREST).slice(0, limit);
    return of(nearest).pipe(delay(AppConstant.mockLatencyMs));
  }

  // Backend swap: this.http.get<PageResponse<WalkerSummary>>(ApiEndpoints.walkers.search, { params: ... })
  // The filtering/sorting/paging below simulates what the server will do.
  searchWalkers(request: WalkerSearchRequest): Observable<PageResponse<WalkerSummary>> {
    const query = request.query.trim().toLowerCase();
    const matches = WALKERS_MOCK.filter(
      (walker) =>
        (!query || walker.area.toLowerCase().includes(query) || walker.name.toLowerCase().includes(query)) &&
        (!request.serviceCode || walker.services.includes(request.serviceCode)) &&
        walker.rating >= request.minRating &&
        (!request.verifiedOnly || walker.verified) &&
        request.skills.every((skill) => walker.skills.includes(skill)),
    ).sort(SORTERS[request.sortBy]);

    const start = request.page * request.size;
    const page: PageResponse<WalkerSummary> = {
      content: matches.slice(start, start + request.size),
      totalElements: matches.length,
      totalPages: Math.ceil(matches.length / request.size),
      number: request.page,
      size: request.size,
    };
    return of(page).pipe(delay(AppConstant.mockLatencyMs));
  }
}

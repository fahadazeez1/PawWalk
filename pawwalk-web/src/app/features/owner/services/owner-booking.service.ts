import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { AppConstant } from '../../../core/constants/app.constants';
import { RECENT_WALKS_MOCK, UPCOMING_WALK_MOCK } from '../mocks/bookings.mock';
import { RecentWalk } from '../models/recent-walk';
import { UpcomingWalk } from '../models/upcoming-walk';

@Injectable({ providedIn: 'root' })
export class OwnerBookingService {
  // Backend swap: this.http.get<UpcomingWalk | null>(ApiEndpoints.bookings.upcoming)
  getUpcomingWalk(): Observable<UpcomingWalk | null> {
    return of(UPCOMING_WALK_MOCK).pipe(delay(AppConstant.mockLatencyMs));
  }

  // Backend swap: this.http.get<RecentWalk[]>(ApiEndpoints.bookings.recent)
  getRecentWalks(): Observable<RecentWalk[]> {
    return of(RECENT_WALKS_MOCK).pipe(delay(AppConstant.mockLatencyMs));
  }
}

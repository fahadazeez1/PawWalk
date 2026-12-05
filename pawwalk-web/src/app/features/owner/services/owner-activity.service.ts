import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { AppConstant } from '../../../core/constants/app.constants';
import { ACTIVITY_MOCK } from '../mocks/activity.mock';
import { ActivityItem } from '../models/activity-item';

@Injectable({ providedIn: 'root' })
export class OwnerActivityService {
  // Backend swap: this.http.get<ActivityItem[]>(ApiEndpoints.owner.activity)
  getRecentActivity(): Observable<ActivityItem[]> {
    return of(ACTIVITY_MOCK).pipe(delay(AppConstant.mockLatencyMs));
  }
}

import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { AppConstant } from '../constants/app.constants';
import { WALK_SERVICES_MOCK } from '../mocks/walk-services.mock';
import { WalkService } from '../models/walk-service';

@Injectable({ providedIn: 'root' })
export class WalkServiceCatalogService {
  // Backend swap: return this.http.get<WalkService[]>(ApiEndpoints.services.list);
  getServices(): Observable<WalkService[]> {
    return of(WALK_SERVICES_MOCK).pipe(delay(AppConstant.mockLatencyMs));
  }
}

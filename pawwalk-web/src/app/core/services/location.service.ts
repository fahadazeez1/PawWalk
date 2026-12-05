import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { LOCATION_SUGGESTIONS_MOCK } from '../mocks/location-suggestions.mock';
import { LocationSuggestion } from '../models/location-suggestion';

@Injectable({ providedIn: 'root' })
export class LocationService {
  // Backend swap: this.http.get<LocationSuggestion[]>(ApiEndpoints.locations.suggest, { params: { q: query } })
  getSuggestions(query: string): Observable<LocationSuggestion[]> {
    const term = query.trim().toLowerCase();
    const suggestions = term
      ? LOCATION_SUGGESTIONS_MOCK.filter(
          (item) => item.label.toLowerCase().includes(term) || item.subtitle.toLowerCase().includes(term),
        )
      : LOCATION_SUGGESTIONS_MOCK;
    return of(suggestions);
  }
}

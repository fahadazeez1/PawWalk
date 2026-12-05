import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, delay, of, tap } from 'rxjs';
import { AppConstant } from '../../../core/constants/app.constants';
import { FirebaseAuthService } from '../../../core/services/firebase-auth.service';
import { OWNER_PROFILE_MOCK } from '../mocks/owner-profile.mock';
import { OwnerProfile } from '../models/owner-profile';
import { PersonalDetailsRequest } from '../models/personal-details-request';

/** Holds the logged-in owner's profile so layout + pages share one copy. */
@Injectable({ providedIn: 'root' })
export class OwnerProfileService {
  private readonly firebaseAuth = inject(FirebaseAuthService);
  private readonly profileState = signal<OwnerProfile | null>(null);

  readonly profile = this.profileState.asReadonly();
  readonly defaultAddress = computed(
    () => this.profileState()?.addresses.find((address) => address.isDefault) ?? null,
  );
  readonly completionPercent = computed(() => {
    const items = this.profileState()?.completion ?? [];
    return items.length ? Math.round((items.filter((item) => item.done).length / items.length) * 100) : 0;
  });

  // Backend swap: this.http.get<OwnerProfile>(ApiEndpoints.owner.profile)
  // Until then: real identity from Firebase + mock pets/addresses/walks.
  load(): Observable<OwnerProfile> {
    return of(this.withFirebaseIdentity(structuredClone(OWNER_PROFILE_MOCK))).pipe(
      delay(AppConstant.mockLatencyMs),
      tap((profile) => this.profileState.set(profile)),
    );
  }

  /** Forget the cached profile (call on logout so the next user never sees it). */
  clear(): void {
    this.profileState.set(null);
  }

  // Backend swap: this.http.put<OwnerProfile>(ApiEndpoints.owner.profile, request)
  updatePersonalDetails(request: PersonalDetailsRequest): Observable<OwnerProfile> {
    const current = this.profileState() ?? structuredClone(OWNER_PROFILE_MOCK);
    const updated: OwnerProfile = {
      ...current,
      ...request,
      firstName: request.fullName.split(' ')[0],
      emailVerified: current.emailVerified && current.email === request.email,
      phoneVerified: current.phoneVerified && current.phone === request.phone,
    };
    return of(updated).pipe(
      delay(AppConstant.mockLatencyMs * 2),
      tap((profile) => this.profileState.set(profile)),
    );
  }

  private withFirebaseIdentity(profile: OwnerProfile): OwnerProfile {
    const user = this.firebaseAuth.user();
    if (!user) {
      return profile;
    }
    const fullName = user.displayName ?? user.email?.split('@')[0] ?? profile.fullName;
    return {
      ...profile,
      fullName,
      firstName: fullName.split(' ')[0],
      email: user.email ?? profile.email,
      emailVerified: user.emailVerified,
    };
  }

  // Backend swap: this.http.patch(ApiEndpoints.owner.preferences, { key, enabled })
  updatePreference(key: string, enabled: boolean): void {
    this.profileState.update((profile) =>
      profile
        ? { ...profile, preferences: profile.preferences.map((pref) => (pref.key === key ? { ...pref, enabled } : pref)) }
        : profile,
    );
  }
}

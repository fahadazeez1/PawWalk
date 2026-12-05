import { InjectionToken, Provider } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { Auth, browserLocalPersistence, getAuth, setPersistence } from 'firebase/auth';
import { environment } from '../../../environments/environment';

/**
 * The Firebase Auth instance, injectable anywhere with inject(FIREBASE_AUTH).
 * Using a token (instead of calling getAuth() everywhere) means tests can swap in a fake.
 */
export const FIREBASE_AUTH = new InjectionToken<Auth>('FIREBASE_AUTH');

export function provideFirebaseAuth(): Provider {
  return {
    provide: FIREBASE_AUTH,
    useFactory: (): Auth => {
      const app = initializeApp(environment.firebase);
      const auth = getAuth(app);
      // Keep the user signed in across tabs and browser restarts (stored in IndexedDB).
      void setPersistence(auth, browserLocalPersistence);
      return auth;
    },
  };
}

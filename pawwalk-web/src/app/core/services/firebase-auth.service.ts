import { Injectable, computed, inject, signal } from '@angular/core';
import {
  GoogleAuthProvider,
  User,
  UserCredential,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { Observable, from, map, of, switchMap } from 'rxjs';
import { FIREBASE_AUTH } from '../firebase/firebase.providers';

/**
 * Thin wrapper around Firebase Auth.
 * Firebase does the identity part (passwords, Google, sessions, tokens).
 * Our backend will do the authorization part (roles, owner vs walker data).
 */
@Injectable({ providedIn: 'root' })
export class FirebaseAuthService {
  private readonly auth = inject(FIREBASE_AUTH);

  /** undefined = Firebase still restoring the session, null = signed out. */
  private readonly userState = signal<User | null | undefined>(undefined);

  readonly user = this.userState.asReadonly();
  readonly isAuthReady = computed(() => this.userState() !== undefined);
  readonly isSignedIn = computed(() => !!this.userState());

  constructor() {
    // Fires once on startup (session restored or not) and again on every sign-in / sign-out.
    onAuthStateChanged(this.auth, (user) => this.userState.set(user));
  }

  /**
   * Emits the current user once Firebase has finished restoring the session.
   * Guards need this: on a page refresh, currentUser is briefly null even for a logged-in user.
   */
  authReady(): Observable<User | null> {
    return from(this.auth.authStateReady()).pipe(map(() => this.auth.currentUser));
  }

  signUpWithEmail(email: string, password: string, displayName: string): Observable<User> {
    return from(createUserWithEmailAndPassword(this.auth, email, password)).pipe(
      switchMap((credential) =>
        from(updateProfile(credential.user, { displayName })).pipe(map(() => credential.user)),
      ),
    );
  }

  signInWithEmail(email: string, password: string): Observable<UserCredential> {
    return from(signInWithEmailAndPassword(this.auth, email, password));
  }

  signInWithGoogle(): Observable<UserCredential> {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    return from(signInWithPopup(this.auth, provider));
  }

  signOut(): Observable<void> {
    return from(signOut(this.auth));
  }

  /**
   * The Firebase ID token (a signed JWT, valid ~1 hour). getIdToken() returns the cached
   * token and silently refreshes it when it is about to expire, so never store it yourself.
   */
  getIdToken(): Observable<string | null> {
    const user = this.auth.currentUser;
    return user ? from(user.getIdToken()) : of(null);
  }
}

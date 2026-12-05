import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { map } from 'rxjs';
import { QueryParam, RouteUrl } from '../constants/routes';
import { FirebaseAuthService } from '../services/firebase-auth.service';

/**
 * Only signed-in users may enter. Others go to /login?returnUrl=<where they wanted to go>.
 * NOTE: this is UX, not security. Real protection is the backend rejecting requests without a valid token.
 */
export const authGuard: CanActivateFn = (_route, state) => {
  const router = inject(Router);
  return inject(FirebaseAuthService)
    .authReady()
    .pipe(
      map((user) =>
        user ? true : router.createUrlTree([RouteUrl.login], { queryParams: { [QueryParam.returnUrl]: state.url } }),
      ),
    );
};

/** Signed-in users don't need /login or /signup: send them to their dashboard. */
export const guestGuard: CanActivateFn = () => {
  const router = inject(Router);
  return inject(FirebaseAuthService)
    .authReady()
    .pipe(map((user) => (user ? router.createUrlTree([RouteUrl.owner.home]) : true)));
};

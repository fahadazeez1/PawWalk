import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { switchMap, take } from 'rxjs';
import { environment } from '../../../environments/environment';
import { FirebaseAuthService } from '../services/firebase-auth.service';

/**
 * Adds "Authorization: Bearer <Firebase ID token>" to every call to OUR backend.
 * Calls to other hosts are left untouched, so the token never leaks to third parties.
 */
export const authTokenInterceptor: HttpInterceptorFn = (request, next) => {
  if (!request.url.startsWith(environment.apiBaseUrl)) {
    return next(request);
  }

  return inject(FirebaseAuthService)
    .getIdToken()
    .pipe(
      take(1),
      switchMap((token) =>
        next(token ? request.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : request),
      ),
    );
};

import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { FirebaseError } from 'firebase/app';
import { FIREBASE_AUTH_ERRORS, SILENT_FIREBASE_ERRORS } from '../constants/firebase-auth-errors';
import { ApiError } from '../models/api-error';

@Injectable({ providedIn: 'root' })
export class HelperService {
  markFormDirty(form: FormGroup): void {
    form.markAllAsDirty();
    form.updateValueAndValidity();
  }

  /** One place that turns any error (Firebase or our API) into a friendly sentence. */
  getErrorMessage(error: unknown, fallback: string): string {
    if (error instanceof FirebaseError) {
      return FIREBASE_AUTH_ERRORS[error.code] ?? fallback;
    }
    if (!(error instanceof HttpErrorResponse)) {
      return fallback;
    }
    if (error.status === 0) {
      return "Can't reach the server right now. Check your connection and try again.";
    }
    return this.isApiError(error.error) ? error.error.message : fallback;
  }

  /** True when the user simply cancelled (e.g. closed the Google popup): show no error. */
  isSilentError(error: unknown): boolean {
    return error instanceof FirebaseError && SILENT_FIREBASE_ERRORS.has(error.code);
  }

  getGreeting(date: Date = new Date()): string {
    const hour = date.getHours();
    if (hour < 12) {
      return 'Good morning';
    }
    return hour < 17 ? 'Good afternoon' : 'Good evening';
  }

  isToday(isoDate: string, now: Date = new Date()): boolean {
    return new Date(isoDate).toDateString() === now.toDateString();
  }

  /** Array of n placeholders, e.g. to render n skeleton loaders with @for. */
  range(count: number): number[] {
    return Array.from({ length: count }, (_, index) => index);
  }

  /** Picks a stable item for "today" (e.g. tip of the day) so it doesn't change on every render. */
  pickForToday<T>(items: T[], date: Date = new Date()): T | null {
    return items.length ? items[date.getDate() % items.length] : null;
  }

  private isApiError(body: unknown): body is ApiError {
    return typeof body === 'object' && body !== null && typeof (body as ApiError).message === 'string';
  }
}

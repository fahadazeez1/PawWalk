import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ApiError } from '../models/api-error';

@Injectable({ providedIn: 'root' })
export class HelperService {
  markFormDirty(form: FormGroup): void {
    form.markAllAsDirty();
    form.updateValueAndValidity();
  }

  getErrorMessage(error: unknown, fallback: string): string {
    if (!(error instanceof HttpErrorResponse)) {
      return fallback;
    }
    if (error.status === 0) {
      return "Can't reach the server right now. Check your connection and try again.";
    }
    return this.isApiError(error.error) ? error.error.message : fallback;
  }

  private isApiError(body: unknown): body is ApiError {
    return typeof body === 'object' && body !== null && typeof (body as ApiError).message === 'string';
  }
}

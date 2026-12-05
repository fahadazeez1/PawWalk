import { Pipe, PipeTransform } from '@angular/core';

const MINUTE = 60;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/** "just now", "5 min ago", "in 2 hr", "yesterday", "3 days ago" from an ISO date string. */
@Pipe({ name: 'relativeTime' })
export class RelativeTimePipe implements PipeTransform {
  transform(isoDate: string | null | undefined): string {
    if (!isoDate) {
      return '';
    }
    const diffSeconds = Math.round((new Date(isoDate).getTime() - Date.now()) / 1000);
    const abs = Math.abs(diffSeconds);
    const future = diffSeconds > 0;

    if (abs < MINUTE) {
      return 'just now';
    }
    if (abs < HOUR) {
      return this.format(Math.round(abs / MINUTE), 'min', future);
    }
    if (abs < DAY) {
      return this.format(Math.round(abs / HOUR), 'hr', future);
    }
    const days = Math.round(abs / DAY);
    if (days === 1) {
      return future ? 'tomorrow' : 'yesterday';
    }
    return this.format(days, 'days', future);
  }

  private format(value: number, unit: string, future: boolean): string {
    return future ? `in ${value} ${unit}` : `${value} ${unit} ago`;
  }
}

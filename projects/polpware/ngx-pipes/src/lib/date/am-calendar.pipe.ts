import { Pipe, PipeTransform } from '@angular/core';
import {
    format,
    isToday,
    isYesterday,
    isTomorrow,
    differenceInCalendarDays,
    startOfToday,
    isValid
} from 'date-fns';

/**
 * A pipe that formats a date with calendar-like, relative time strings,
 * similar to the `amCalendar` pipe from `ngx-moment`, but using `date-fns`.
 *
 * @usage
 * `{{ myDate | amCalendar }}`
 *
 * @example
 * // If today is 2025-09-29
 * '2025-09-29T14:00:00' | amCalendar -> 'Today at 2:00 PM'
 * '2025-09-28T10:00:00' | amCalendar -> 'Yesterday at 10:00 AM'
 * '2025-09-30T09:00:00' | amCalendar -> 'Tomorrow at 9:00 AM'
 * '2025-10-02T11:00:00' | amCalendar -> 'Thursday at 11:00 AM'
 * '2025-09-25T11:00:00' | amCalendar -> 'Last Thursday at 11:00 AM'
 * '2025-01-01T12:00:00' | amCalendar -> '01/01/2025'
 */
@Pipe({
    name: 'amCalendar',
    standalone: true
})
export class CalendarDatePipe implements PipeTransform {
    transform(value: Date | string | number | null | undefined): string {
        if (value === null || value === undefined) {
            return '';
        }

        const date = new Date(value);
        if (!isValid(date)) {
            console.warn(`amCalendar: Received an invalid date value: ${value}`);
            return ''; // Return empty string for invalid dates
        }

        const now = startOfToday();
        const dayDiff = differenceInCalendarDays(date, now);

        // Using `isToday`, `isYesterday`, and `isTomorrow` is also a very
        // readable alternative for these specific checks.
        if (isToday(date)) {
            return `Today at ${format(date, 'p')}`;
        }

        if (isYesterday(date)) {
            return `Yesterday at ${format(date, 'p')}`;
        }

        if (isTomorrow(date)) {
            return `Tomorrow at ${format(date, 'p')}`;
        }

        // For dates within the next week (but not tomorrow)
        if (dayDiff > 1 && dayDiff < 7) {
            // e.g., 'Tuesday at 10:04 PM'
            return format(date, "eeee 'at' p");
        }

        // For dates within the last week (but not yesterday)
        if (dayDiff < -1 && dayDiff > -7) {
            // e.g., 'Last Monday at 10:04 PM'
            return `Last ${format(date, "eeee 'at' p")}`;
        }

        // For all other dates, return a standard short date format
        return format(date, 'P'); // e.g., '09/29/2025'
    }
}

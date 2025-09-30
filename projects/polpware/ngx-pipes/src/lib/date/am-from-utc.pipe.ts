import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'amFromUtc',
    standalone: true,
})
export class AmFromUtcPipe implements PipeTransform {
    transform(value: any): Date | null {
        if (!value) {
            return null;
        }

        // If it's already a Date object, return it as is.
        if (value instanceof Date) {
            return value;
        }

        const dateString = String(value);

        // If the string already specifies a timezone (like 'Z' or '+00:00'),
        // new Date() will correctly parse it as UTC.
        if (dateString.endsWith('Z') || dateString.includes('+')) {
            return new Date(dateString);
        }

        // Otherwise, append 'Z' to treat the string as UTC.
        return new Date(`${dateString}Z`);
    }
}

import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'amLocal',
    standalone: true,
})
export class AmLocalPipe implements PipeTransform {
    transform(value: any): Date | null {
        if (!value) {
            return null;
        }

        // Creating a new Date object from the input value ensures that
        // subsequent formatting will use the browser's local timezone.
        try {
            return new Date(value);
        } catch (e) {
            console.error(`Invalid date value provided to amLocal pipe: ${value}`);
            return null;
        }
    }
}

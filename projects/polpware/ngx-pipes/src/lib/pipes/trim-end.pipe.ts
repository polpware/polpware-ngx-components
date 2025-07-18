import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'trimEnd',
    standalone: false
})
export class TrimEndPipe implements PipeTransform {

    transform(value: string, maxLen: number, appendEllipsis: boolean = true): string {
        if (!value) {
            return '';
        }
        if (value.length <= maxLen) {
            return value;
        }
        return value.substring(0, maxLen - 1) + (appendEllipsis ? '...' : '');
    }

}

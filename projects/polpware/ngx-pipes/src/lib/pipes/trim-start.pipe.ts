import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'trimStart',
    standalone: false
})
export class TrimStartPipe implements PipeTransform {

    transform(value: string, maxLen: number, appendEllipsis: boolean = true): string {
        if (!value) {
            return '';
        }
        if (value.length <= maxLen) {
            return value;
        }
        return (appendEllipsis ? '...' : '') + value.substring(value.length - maxLen, value.length - 1);
    }

}

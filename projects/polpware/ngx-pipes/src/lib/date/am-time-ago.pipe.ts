import { Pipe, PipeTransform, ChangeDetectorRef, OnDestroy, NgZone } from '@angular/core';
import { formatDistanceToNow } from 'date-fns';

@Pipe({
    name: 'amTimeAgo',
    standalone: true,
    // Make the pipe impure so it can be re-evaluated on changes other than its input
    pure: false,
})
export class AmTimeAgoPipe implements PipeTransform, OnDestroy {
    private timer: number | null = null;
    private lastValue: any = null;
    private lastResult: string = '';

    constructor(
        private changeDetector: ChangeDetectorRef,
        private ngZone: NgZone
    ) { }

    transform(value: any): string {
        if (value !== this.lastValue) {
            this.lastValue = value;
            this.removeTimer();
            this.setupTimer();
            this.lastResult = this.calculateValue(value);
        }
        return this.lastResult;
    }

    ngOnDestroy(): void {
        this.removeTimer();
    }

    private calculateValue(value: any): string {
        if (!value) {
            return '';
        }
        try {
            const date = new Date(value);
            return formatDistanceToNow(date, { addSuffix: true });
        } catch (e) {
            console.error(`Invalid date value provided to amTimeAgo pipe: ${value}`);
            return '';
        }
    }

    private setupTimer(): void {
        // Run the timer outside of Angular's zone to prevent unnecessary change detection cycles
        this.ngZone.runOutsideAngular(() => {
            // Refresh every 30 seconds
            this.timer = window.setInterval(() => {
                // Run back inside Angular's zone to update the view
                this.ngZone.run(() => {
                    this.lastResult = this.calculateValue(this.lastValue);
                    this.changeDetector.markForCheck();
                });
            }, 30000);
        });
    }

    private removeTimer(): void {
        if (this.timer) {
            window.clearInterval(this.timer);
            this.timer = null;
        }
    }
}


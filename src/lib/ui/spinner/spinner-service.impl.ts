import { Injectable } from '@angular/core';

import { startWith } from 'rxjs/operators';

import { NgxSpinnerService } from 'ngx-spinner';

import {
    ISpinnerService
} from './spinner.interface';

const DismissingDelayPeroid = 300;
const DefaultShowingDelayPeroid = 500;

@Injectable()
export class SpinnerServiceImpl implements ISpinnerService {

    private _showingTimer: any;
    private _showingDelay: number;
    private _dismissingTimer: any;

    private _spinnerState: boolean;

    constructor(private _underlyingSpinner: NgxSpinnerService) {
        this._showingTimer = null;
        this._showingDelay = DefaultShowingDelayPeroid;
        this._dismissingTimer = null;

        this._spinnerState = false;
        // Set up the listener
        this._underlyingSpinner.spinnerObservable
            .pipe(startWith(false))
            .subscribe(x => {
                this._spinnerState = x;
            });
    }

    public setDelay(seconds: number) {
        this._showingDelay = seconds * 1000;
    }

    // Override
    public show(title: string = 'Loading ...') {
        // If there is one already, use it.

        if (this._spinnerState) {

            // However, we need to cancel the dismiss timer.
            // It is safe, because we expect that "hide" is to be called
            // sometime later from this moment on.
            if (this._dismissingTimer) {
                clearTimeout(this._dismissingTimer);
                this._dismissingTimer = 0;
            }

            return;
        }

        // If we have already scheduled to dismiss the spinner,
        // we just need to clear the scheduler.
        // Please refer to the above for the reason.
        if (this._dismissingTimer) {
            clearTimeout(this._dismissingTimer);
            this._dismissingTimer = 0;
            return;
        }

        // If we have already scheduled to show the spinner, we just
        // use this schedule. 
        if (this._showingTimer) {
            return;
        }

        // Otherwise, schdule to show the spinner.
        this._showingTimer = setTimeout(() => {
            // Clean up the timer
            this._showingTimer = null;
            this._underlyingSpinner.show();

        }, this._showingDelay);

    }

    public hide() {
        // If the spinner has not been rendered.
        if (this._showingTimer) {
            clearTimeout(this._showingTimer);
            this._showingTimer = null;
            return;
        }

        // If have scheduled to dismiss the spinner,
        // we better we schedule again.
        if (this._dismissingTimer) {
            clearTimeout(this._dismissingTimer);
            this._dismissingTimer = setTimeout(() => {
                // Clean up the timer
                this._dismissingTimer = null;

                // Dismiss the spinner 
                this._underlyingSpinner.hide();
            }, DismissingDelayPeroid);

            return;
        }

        // Schedule to dismiss the spinner

        if (this._spinnerState) {
            this._dismissingTimer = setTimeout(() => {

                // Dismiss the spinner 
                this._underlyingSpinner.hide();

            }, DismissingDelayPeroid);
        }
    }
}


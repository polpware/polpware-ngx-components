import { INgxLogger } from '@polpware/ngx-logger';
import { ISpinnerService } from './spinner.interface';

export interface IUnderlyingSpinner {
    show(name?: any);
    hide(name?: any);
}

const PRIMARY_SPINNER = 'primary';

const DismissingDelayPeroid = 300;
const DefaultShowingDelayPeroid = 500;

export abstract class SpinnerServiceBase implements ISpinnerService {

    protected underlyingSpinner: IUnderlyingSpinner;
    protected logger: INgxLogger;

    private _showingTimer: any;
    private _showingDelay: number;
    private _dismissingTimer: any;

    protected spinnerState: boolean;
    private _referenceCounter = 0;

    constructor() {
        this._showingTimer = 0;
        this._showingDelay = DefaultShowingDelayPeroid;
        this._dismissingTimer = 0;

        this.spinnerState = false;
    }

    public setDelay(seconds: number) {
        this._showingDelay = seconds * 1000;
    }

    // Override
    public show(title: string = 'Loading ...', name = PRIMARY_SPINNER) {

        this.logger.debug('Spinner requested to show');

        this._referenceCounter++;

        this.logger.debug('Reference counter in show:' + this._referenceCounter);

        // If there is one already, use it.
        if (this.spinnerState) {

            this.logger.debug('Existing spinner used');

            // However, we need to cancel the dismiss timer.
            // It is safe, because we expect that "hide" is to be called
            // sometime later from this moment on.
            if (this._dismissingTimer) {

                this.logger.debug('Dismissing timer cleaned 1');

                clearTimeout(this._dismissingTimer);
                this._dismissingTimer = 0;
            }

            return;
        }

        // If we have already scheduled to dismiss the spinner,
        // we just need to clear the scheduler.
        // Please refer to the above for the reason.
        if (this._dismissingTimer) {

            this.logger.debug('Dismissing timer cleaned 2');

            clearTimeout(this._dismissingTimer);
            this._dismissingTimer = 0;
        }

        // If we have already scheduled to show the spinner, we just
        // use this schedule. 
        if (this._showingTimer) {

            this.logger.debug('Already scheduled to show');

            return;
        }

        this.logger.debug('Schedule for show');

        // Otherwise, schdule to show the spinner.
        this._showingTimer = setTimeout(() => {

            if (this._showingTimer) {
                // Clean up the timer
                this._showingTimer = 0;
                this.underlyingSpinner.show(name);
                this.spinnerState = true;
            }

        }, this._showingDelay);

    }

    public hide(name = PRIMARY_SPINNER) {

        this.logger.debug('Spinner requested to hide');

        this._referenceCounter--;

        this.logger.debug('Reference counter in hide:' + this._referenceCounter);

        if (this._referenceCounter > 0) {

            return;
        }

        // If the spinner has not been scheduled.
        if (this._showingTimer) {

            this.logger.debug('Showed timer cleaned');

            clearTimeout(this._showingTimer);
            this._showingTimer = 0;

            // Done
            return;
        }

        // If have scheduled to dismiss the spinner,
        // we better we schedule again.
        if (this._dismissingTimer) {

            this.logger.debug('Reschedule for dismissing');

            clearTimeout(this._dismissingTimer);
            this._dismissingTimer = setTimeout(() => {

                if (this._dismissingTimer) {
                    // Clean up the timer
                    this._dismissingTimer = 0;
                    // Dismiss the spinner 
                    this.underlyingSpinner.hide(name);
                }
            }, DismissingDelayPeroid);

            return;
        }

        // Schedule to dismiss the spinner

        if (this.spinnerState) {

            this.logger.debug('Schedule for dismissing');

            this._dismissingTimer = setTimeout(() => {

                if (this._dismissingTimer) {

                    this._dismissingTimer = 0;
                    // Dismiss the spinner 
                    this.underlyingSpinner.hide(name);
                    this.spinnerState = false;
                }
            }, DismissingDelayPeroid);
        }
    }

    showAsync(...args: any[]) {
        return new Promise((resolve, reject) => {
            this.show(...args);
            resolve();
        });
    }
    hideAsync(...args: any[]) {
        return new Promise((resolve, reject) => {
            this.hide(...args);
            resolve();
        });
    }

}


import { INgxLogger } from '@polpware/ngx-logger';
import { ISpinnerService } from './spinner.interface';

export interface IUnderlyingSpinner {
    show?(...args: any[]): void;
    hide?(...args: any[]): void;

    showAsync?(...args: any[]): Promise<any>;
    hideAsync?(...args: any[]): Promise<any>;
}

export const PRIMARY_SPINNER = 'primary';

const DismissingDelayPeroid = 300;
const DefaultShowingDelayPeroid = 500;

export abstract class SpinnerServiceBase implements ISpinnerService {

    protected underlyingSpinner: IUnderlyingSpinner;
    protected logger: INgxLogger;

    private _showingTimer: any;
    private _showingDelay: number;
    private _dismissingDelay: number;
    private _dismissingTimer: any;

    protected spinnerState: boolean;
    private _referenceCounter = 0;

    constructor() {
        this._showingTimer = 0;
        this._showingDelay = DefaultShowingDelayPeroid;
        this._dismissingDelay = DismissingDelayPeroid;
        this._dismissingTimer = 0;

        this.spinnerState = false;
    }

    public setDelay(seconds: number) {
        this._showingDelay = seconds * 1000;
    }

    public setDismissDelay(seconds: number) {
        this._dismissingDelay = seconds * 1000;
    }

    // Override
    public show(...args: any[]) {
        const isStopped = this.preShow();
        if (isStopped) return;

        this.logger.debug('Schedule for show');

        // Otherwise, schdule to show the spinner.
        if (this.underlyingSpinner.show) {
            this._showingTimer = setTimeout(() => {

                if (this._showingTimer) {
                    // Clean up the timer
                    this._showingTimer = 0;
                    this.spinnerState = true;
                    this.underlyingSpinner.show(...args);
                }

            }, this._showingDelay);
        } else {
            this._showingTimer = setTimeout(async () => {

                if (this._showingTimer) {
                    // Clean up the timer
                    this._showingTimer = 0;
                    this.spinnerState = true;
                    await this.underlyingSpinner.showAsync(...args);
                }

            }, this._showingDelay);
        }
    }

    public hide(...args: any[]) {

        const isStopped = this.preHide();
        if (isStopped) {
            return;
        }

        if (this.underlyingSpinner.hide) {

            // If have scheduled to dismiss the spinner,
            // we better we schedule again.
            if (this._dismissingTimer) {

                this.logger.debug('Reschedule for dismissing');

                clearTimeout(this._dismissingTimer);
                this._dismissingTimer = setTimeout(() => {

                    if (this._dismissingTimer) {
                        // Clean up the timer
                        this._dismissingTimer = 0;
                        this.spinnerState = false;
                        // Dismiss the spinner 
                        this.underlyingSpinner.hide(...args);
                    }
                }, this._dismissingDelay);

                return;
            }

            // Schedule to dismiss the spinner

            if (this.spinnerState) {

                this.logger.debug('Schedule for dismissing');

                this._dismissingTimer = setTimeout(() => {

                    if (this._dismissingTimer) {
                        this._dismissingTimer = 0;
                        this.spinnerState = false;
                        // Dismiss the spinner 
                        this.underlyingSpinner.hide(...args);
                    }
                }, this._dismissingDelay);
            }
        } else {
            // If have scheduled to dismiss the spinner,
            // we better we schedule again.
            if (this._dismissingTimer) {

                this.logger.debug('Reschedule for dismissing');

                clearTimeout(this._dismissingTimer);
                this._dismissingTimer = setTimeout(async () => {

                    if (this._dismissingTimer) {
                        // Clean up the timer
                        this._dismissingTimer = 0;
                        this.spinnerState = false;
                        // Dismiss the spinner 
                        await this.underlyingSpinner.hideAsync(...args);
                    }
                }, this._dismissingDelay);

                return;
            }

            // Schedule to dismiss the spinner

            if (this.spinnerState) {

                this.logger.debug('Schedule for dismissing');

                this._dismissingTimer = setTimeout(async () => {

                    if (this._dismissingTimer) {
                        this._dismissingTimer = 0;
                        this.spinnerState = false;
                        // Dismiss the spinner 
                        await this.underlyingSpinner.hideAsync(...args);
                    }
                }, this._dismissingDelay);
            }
        }
    }

    public async showAsync(...args: any[]) {
        this._showingTimer = 0;
        this.spinnerState = true;
        await this.underlyingSpinner.showAsync(...args);
    }

    public async hideAsync(...args: any[]) {
        // Clean up the timer
        this._dismissingTimer = 0;
        this.spinnerState = false;
        // Dismiss the spinner 
        await this.underlyingSpinner.hideAsync(...args);
    }

    protected preShow() {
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

            return true;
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

            return true;
        }
        return false;
    }

    protected preHide() {
        this.logger.debug('Spinner requested to hide');

        this._referenceCounter--;

        this.logger.debug('Reference counter in hide:' + this._referenceCounter);

        if (this._referenceCounter > 0) {

            return true;
        }

        // If the spinner has not been scheduled.
        if (this._showingTimer) {

            this.logger.debug('Showed timer cleaned');

            clearTimeout(this._showingTimer);
            this._showingTimer = 0;

            // Done
            return true;
        }

        return false;
    }

}


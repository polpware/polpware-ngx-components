import { ILoadingIndicator } from '../../interfaces/indicators.interface';
import { ISpinnerService } from './spinner.interface';

export interface ISpinnerFeature {
    spinner: ISpinnerService;
}

export function loadingIndicatorDecorator<T extends { new(...args: any[]): ISpinnerFeature }>(constructor: T) {
    return class extends constructor implements ILoadingIndicator {

        private _loadingIndicatorTimer: any;

        public showLoadingIndicator() {
            this._loadingIndicatorTimer = window.setTimeout(() => {
                this._loadingIndicatorTimer = null;
                this.spinner.show();
            }, this._loadingIndicatorTimer || 500);
        }

        public hideLoadingIndicator() {
            if (this._loadingIndicatorTimer) {
                window.clearTimeout(this._loadingIndicatorTimer);
                this._loadingIndicatorTimer = null;
            } else {
                this.spinner.hide();
            }
        }

        public setLoadingIndicatorDelay(seconds: number) {
            this._loadingIndicatorTimer = seconds * 1000;
        }
    };
}

import { SpinnerComponent } from 'ng2-component-spinner';

import {
    ISpinnerService
} from '../../submodules/principleware-ngx-components/src/services/spinner.interface';


export class SpinnerService implements ISpinnerService {

    constructor(private _spinner: SpinnerComponent) { }

    show() {
        this._spinner.spinnerShow = true;
    }

    hide() {
        this._spinner.spinnerShow = false;
    }
}

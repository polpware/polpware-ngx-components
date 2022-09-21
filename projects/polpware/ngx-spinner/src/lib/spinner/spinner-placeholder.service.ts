import { Injectable } from '@angular/core';
import { LoggerProviderImpl } from '@polpware/ngx-logger';
import { SpinnerServiceBase } from './spinner-service-base';
import { NullSpinner } from './spinner.interface';

/* Note that on purpose we do not turn this one into a singular service. 
 * Therefore, we are able to create many such services for each component */

@Injectable()
export class SpinnerPlaceholderService extends SpinnerServiceBase {

    constructor(loggerProvider: LoggerProviderImpl) {
        super();

        this.underlyingSpinner = new NullSpinner();
        this.logger = loggerProvider.logger('polpware_ngx_spinner');
    }

    // Note that we do not need to stop it, as this is a service starting in the beginning.
    public startToListenSpinner(...args: any[]) {
    }

    public stopListener(...args: any[]) {
    }
}


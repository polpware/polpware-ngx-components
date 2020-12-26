import { Injectable } from '@angular/core';
import { INgxLogger } from '../interfaces/ngx-logger.interface';

@Injectable({
    providedIn: 'root'
})
export class NgxLoggerImpl implements INgxLogger {

    trace(message: any, ...additional: any[]): void { }

    debug(message: any, ...additional: any[]): void { }

    info(message: any, ...additional: any[]): void { }

    log(message: any, ...additional: any[]): void { }

    warn(message: any, ...additional: any[]): void { }

    error(message: any, ...additional: any[]): void { }

    fatal(message: any, ...additional: any[]): void { }
}

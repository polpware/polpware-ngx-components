import { Injector } from '@angular/core';
import { Http, URLSearchParams, Response } from '@angular/http';

import { Observable } from 'rxjs/Observable';
import { BehaviorSubject } from 'rxjs/BehaviorSubject';

import { liftIntoReject } from 'principleware-fe-utilities/dist';

import { toPromise } from '../utils/ObservableExtensions';

import {
    GlobalEventsService
} from '../services/global-events.service';

import {
    ISpinnerService,
    NullSpinner
} from '../ui/spinner/spinner.interface';


export interface IBaseEntity {
    id: string;
}

export abstract class ObservableCurdService<T extends IBaseEntity> {

    protected subject: BehaviorSubject<Array<T>>;

    protected http: Http;
    protected eventsService: GlobalEventsService;
    private _spinner: ISpinnerService;

    constructor(injector: Injector,
        protected apiUrl: string) {

        this.subject = new BehaviorSubject([]);

        this.http = injector.get(Http);
        this.eventsService = injector.get(GlobalEventsService);

        this._spinner = new NullSpinner();
    }

    get listUrl(): string {
        return this.apiUrl + 'List';
    }

    get deleteUrl(): string {
        return this.apiUrl + 'Delete';
    }

    get createUrl(): string {
        return this.apiUrl + 'Create';
    }

    get updateUrl(): string {
        return this.apiUrl + 'Update';
    }

    protected handleError(error: any) {
        this.eventsService.broadcast('http-error', error);
    }

    protected listRequest(): Observable<Response> {
        const body = new URLSearchParams();
        return this.http.post(this.listUrl, body, {
            withCredentials: true
        });
    }

    // Do not send any requst on true
    protected abstract getListGuard(): boolean;

    protected abstract notifyList(data: Array<T>): void;

    getListAsync(mySpinner: ISpinnerService = null): PromiseLike<any> {
        // In most cases, we do not need to send out a request 
        // if we already have some data. 
        if (this.getListGuard()) {
            return liftIntoReject('not allowed');
        }

        const spinner = mySpinner || this._spinner;

        spinner.show();
        return toPromise(this.listRequest())
            .then((x) => {
                spinner.hide();

                let data = [];
                if (x.ok) {
                    data = x.json();
                }
                this.notifyList(data);

                return data;
            }, (error) => {
                spinner.hide();

                this.handleError(error);

                return error;
            });
    }

    public onDataChange(): Observable<Array<T>> {
        return this.subject.asObservable();
    }

    abstract getById(id: string): T;
    abstract getByIdAsync(id: string, mySpinner: ISpinnerService): PromiseLike<T>;


    protected abstract deleteByIdGuard(id: string): boolean;

    protected deleteByIdRequest(id: string): Observable<Response> {
        const body = new URLSearchParams();
        body.set('id', id);
        return this.http.post(this.deleteUrl, body, {
            withCredentials: true
        });
    }

    protected abstract notifyDelete(id: string): void;

    deleteByIdAsync(id: string, mySpinner: ISpinnerService = null): PromiseLike<any> {

        if (this.deleteByIdGuard(id)) {
            return liftIntoReject('not allowed');
        }

        const spinner = mySpinner || this._spinner;
        spinner.show();
        return toPromise(this.deleteByIdRequest(id))
            .then((x) => {
                spinner.hide();

                if (x.ok) {
                    this.notifyDelete(id);
                }

                return id;
            }, (error) => {
                spinner.hide();

                this.handleError(error);

                return error;
            });
    }


    protected createRequest(record: T): Observable<Response> {
        const body = new URLSearchParams();
        const tyRecord = record as Object;
        for (const prop in tyRecord) {
            if (record.hasOwnProperty(prop)) {
                body.set(prop, tyRecord[prop]);
            }
        }
        return this.http.post(this.createUrl, body, {
            withCredentials: true
        });
    }

    protected abstract notifyCreate(record: T);

    createAsync(record: T, mySpinner: ISpinnerService = null): PromiseLike<any> {

        const spinner = mySpinner || this._spinner;
        spinner.show();
        return toPromise(this.createRequest(record))
            .then((x) => {
                spinner.hide();

                if (x.ok) {
                    // Side effects
                    record.id = x.json();
                    this.notifyCreate(record);
                }

                return record;
            }, (error) => {
                spinner.hide();

                this.handleError(error);

                return error;
            });
    }

    protected updateRequest(record: T): Observable<Response> {
        const body = new URLSearchParams();
        const tyRecord = record as Object;
        for (const prop in tyRecord) {
            if (record.hasOwnProperty(prop)) {
                body.set(prop, tyRecord[prop]);
            }
        }
        return this.http.post(this.updateUrl, body, {
            withCredentials: true
        })
    }

    protected abstract notifyUpdate(record: T);

    updateAsync(record: T, mySpinner: ISpinnerService = null): PromiseLike<any> {

        const spinner = mySpinner || this._spinner;
        spinner.show();
        return toPromise(this.updateRequest(record))
            .then((x) => {
                if (x.ok) {
                    spinner.hide();

                    // Side effects
                    this.notifyUpdate(record);

                    return record;
                }
            }, (error) => {
                spinner.hide();

                // TODO: error handling
                this.handleError(error);

                return error;
            });
    }

}

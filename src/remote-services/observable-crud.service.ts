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

import {
    IBaseEntity
} from '../interfaces/base-entity.interface';

export {
    IBaseEntity
} from '../interfaces/base-entity.interface';

export abstract class ObservableCurdService<T extends IBaseEntity> {

    protected subject: BehaviorSubject<Array<T>>;

    protected http: Http;
    protected eventsService: GlobalEventsService;
    protected spinner: ISpinnerService;

    protected withCredentialOnRequest: boolean;

    constructor(injector: Injector,
        protected apiUrl: string) {

        this.withCredentialOnRequest = true;

        this.subject = new BehaviorSubject([]);

        this.http = injector.get(Http);
        this.eventsService = injector.get(GlobalEventsService);

        this.spinner = new NullSpinner();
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

    // *************************************
    // abstract methods
    // *************************************
    protected abstract getListGuard(): boolean;
    protected abstract deleteByIdGuard(id: string): boolean;

    protected abstract notifyList(data: Array<T>): void;
    protected abstract notifyDelete(id: string): void;
    protected abstract notifyCreate(record: T);
    protected abstract notifyUpdate(record: T);

    abstract getById(id: string): T;
    abstract getByIdAsync(id: string, mySpinner: ISpinnerService): PromiseLike<T>;

    protected handleError(error: any) {
        this.eventsService.broadcast('http-error', error);
    }

    public onDataChange(): Observable<Array<T>> {
        return this.subject.asObservable();
    }

    // Default methods
    protected parseCreateResponse(record: T, data): T {
        const id = data;
        record.id = id;
        return record;
    }

    protected parseUpdateResponse(record: T, data): T {
        return record;
    }

    protected listRequest(): Observable<Response> {
        const body = new URLSearchParams();
        return this.http.post(this.listUrl, body, {
            withCredentials: this.withCredentialOnRequest
        });
    }

    getListAsync(mySpinner: ISpinnerService = null): PromiseLike<any> {
        // In most cases, we do not need to send out a request 
        // if we already have some data. 
        if (this.getListGuard()) {
            return liftIntoReject('not allowed');
        }

        const spinner = mySpinner || this.spinner;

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

    protected deleteByIdRequest(id: string): Observable<Response> {
        const body = new URLSearchParams();
        body.set('id', id);
        return this.http.post(this.deleteUrl, body, {
            withCredentials: this.withCredentialOnRequest
        });
    }

    deleteByIdAsync(id: string, mySpinner: ISpinnerService = null): PromiseLike<any> {

        if (this.deleteByIdGuard(id)) {
            return liftIntoReject('not allowed');
        }

        const spinner = mySpinner || this.spinner;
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
            withCredentials: this.withCredentialOnRequest
        });
    }

    createAsync(record: T, mySpinner: ISpinnerService = null): PromiseLike<any> {

        const spinner = mySpinner || this.spinner;
        spinner.show();
        return toPromise(this.createRequest(record))
            .then((x) => {
                spinner.hide();

                if (x.ok) {
                    // Side effects
                    record = this.parseCreateResponse(record, x.json());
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
            withCredentials: this.withCredentialOnRequest
        })
    }

    updateAsync(record: T, mySpinner: ISpinnerService = null): PromiseLike<any> {

        const spinner = mySpinner || this.spinner;
        spinner.show();
        return toPromise(this.updateRequest(record))
            .then((x) => {
                if (x.ok) {
                    spinner.hide();

                    // Side effects
                    record = this.parseUpdateResponse(record, x.json());
                    this.notifyUpdate(record);

                }
                return record;
            }, (error) => {
                spinner.hide();

                // TODO: error handling
                this.handleError(error);

                return error;
            });
    }

}

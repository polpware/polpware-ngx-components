import { Injector } from '@angular/core';

import { IRelationalTable } from 'principleware-fe-data/src/relational/table';

import {
    ISpinnerService
} from './spinner.interface';

import {
    ObservableCurdService,
    IBaseEntity
} from './observable-crud.service';

export abstract class ObservableDuetTableService<T extends IBaseEntity>
    extends ObservableCurdService<T> {

    protected primaryTable: IRelationalTable;
    protected secondaryTable: IRelationalTable;

    constructor(injector: Injector,
        spinner: ISpinnerService,
        apiUrl: string) {
        super(injector, spinner, apiUrl);
    }

    buildPublishData() {
        let models = this.primaryTable.dataProvider().models as Array<any>;
        let data = models.map((x) => x.attributes as T);
        return data;
    }

    listenToPrimaryTable() {
        this.primaryTable.dataProvider().on('update', () => {
            console.log('Received pimary table updates');
            let data = this.buildPublishData();
            this.subject.next(data);
        });
    }

    publishInitData() {
        let data = this.buildPublishData();
        this.subject.next(data);
    }

    // Override
    protected getListGuard(): boolean {
        return false;
    }

    getById(id: string): T {
        const model = this.primaryTable.dataProvider().get(id);
        if (model) {
            return model.attributes as T;
        }
        return null;
    }

    // Override
    protected deleteByIdGuard(id: string) {
        return false;
    }

    // Override
    protected notifyDelete(id: string) {
        // Side effects
        let model = this.primaryTable.dataProvider().get(id);
        if (model) {
            model.destroyFromTable();
        }
    }

    // Override
    protected notifyCreate(record: T) {
        this.primaryTable.add(record);
    }

    protected notifyUpdate(record: T) {
        // The following op basically update what we have ...
        this.primaryTable.add(record);
    }
}

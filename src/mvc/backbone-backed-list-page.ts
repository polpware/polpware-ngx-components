import { Subscription } from 'rxjs/subscription';

import { IViewInstance } from 'principleware-fe-mvc/src/mediators/interfaces'

import { pushArray } from 'principleware-fe-utilities/dist';

import {
    WritableListMediator,
    IWritableListMediatorCtorOptions,
    IWritableListMediatorPublic
} from 'principleware-fe-mvc/src/mediators/writable-abstract-list';

import {
    ICollectionItem
} from 'principleware-fe-data/src/generic-store/collection-action-def';

import {
    ISlidingExpireCache
} from 'principleware-fe-data/src/cache/sliding-expire-cache.interface';

// base
import { FullFeatureListPage } from './full-feature-list-page';


export abstract class BackboneBackedListPage<T extends ICollectionItem>
    extends FullFeatureListPage {

    protected defaultLivePeriod = 60 * 5;

    protected mediatorCache: ISlidingExpireCache<IWritableListMediatorPublic>;
    private _onCacheExpireCallback: any;

    public items: T[];

    constructor() {
        super();

        this.items = [];
        this._onCacheExpireCallback = null;
    }

    // Override 
    protected buildMediator(dataProvider: any): void {

        const ctorOptions: IWritableListMediatorCtorOptions = {
            dataProvider: dataProvider,
            useModel: true,
            enableInfinite: true,
            enableRefresh: true
        };

        const s = new WritableListMediator(ctorOptions);
        this.listMediator = s;
        this.listMediator.setUp();
    }

    protected get asWritableListMediator(): IWritableListMediatorPublic {
        const m = this.listMediator;
        return m as IWritableListMediatorPublic;
    }

    // Override
    public onNewItemsReady(items: Array<any>): Array<any> {
        pushArray(this.items, items);
        return items;
    }

    protected readMediatorFromCache(key: string): void {
        const m = this.mediatorCache.get(key, this.defaultLivePeriod);
        if (m) {
            this.listMediator = m;
        }
    }

    protected writeMediatorIntoCache(key: string): void {
        this.mediatorCache.set(key, this.asWritableListMediator, this.defaultLivePeriod, (evt) => {
            this.listMediator.tearDown();
            return evt;

        });
    }

    protected addOnCacheExpireHandler(key: string): void {
        this._onCacheExpireCallback = function(evt) {
            evt.preventDefault();
            return evt;
        };

        this.mediatorCache.addOnExpireHandler(key, this._onCacheExpireCallback);
    }

    protected removeOnCacheExpireHandler(key: string): void {
        this.mediatorCache.rmOnExpireHandler(key, this._onCacheExpireCallback);
        this._onCacheExpireCallback = null;
    }

}


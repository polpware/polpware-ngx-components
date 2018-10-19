import { Subscription } from 'rxjs';

import { IViewInstance } from 'polpware-fe-mvc/src/mediators/interfaces';

import { pushArray } from 'polpware-fe-utilities/dist';

import {
    IWritableListMediatorCtorOptions,
    IWritableListMediatorPublic
} from 'polpware-fe-mvc/src/mediators/writable-abstract-list';

import {
    RxjsPoweredWritableListMediator
} from 'polpware-fe-mvc/src/mediators/rxjs-powered-writable-abstract-list';

import {
    ICollectionItem
} from 'polpware-fe-data/src/generic-store/collection-action-def';

import {
    ISlidingExpireCache
} from 'polpware-fe-data/src/cache/sliding-expire-cache.interface';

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

        const s = new RxjsPoweredWritableListMediator(ctorOptions);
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

    // Note that it is up to the caller to decide how to use the
    // cached value; we need to precisely tell where there is a value in the cache
    // for the corresponding key
    protected readMediatorFromCache(key: string): IWritableListMediatorPublic {
        return this.mediatorCache.get(key, this.defaultLivePeriod);
    }

    protected writeMediatorIntoCache(key: string, mediator: IWritableListMediatorPublic): void {
        this.mediatorCache.set(key, mediator, this.defaultLivePeriod, (evt) => {
            mediator.tearDown();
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


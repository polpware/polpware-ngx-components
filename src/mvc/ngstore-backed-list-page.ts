import { Subscription } from 'rxjs/subscription';

import {
    IListMediatorCtorOptions
} from 'principleware-fe-mvc/src/mediators/abstract-list';

import {
    NgStoreListMediator,
    INgStoreListMediatorPublic
} from 'principleware-fe-mvc/src/mediators/ngstore-abstract-list';

import {
    ICollectionItem
} from 'principleware-fe-data/src/generic-store/collection-action-def';

import {
    CollectionStore
} from 'principleware-fe-data/src/generic-store/collection.store';


import {
    ISlidingExpireCache
} from 'principleware-fe-data/src/cache/sliding-expire-cache.interface';

// base
import { FullFeatureListPage } from './full-feature-list-page';


export abstract class NgStoreBackedListPage<T extends ICollectionItem>
    extends FullFeatureListPage {

    protected defaultLivePeriod = 60 * 5;

    protected mediatorCache: ISlidingExpireCache<INgStoreListMediatorPublic>;
    private _onCacheExpireCallback: any;

    private _storeSubscription: Subscription;
    public items: T[];

    constructor() {
        super();

        this.items = [];
        this._onCacheExpireCallback = null;
    }

    // Override 
    protected turnOnMediator(fromCache: boolean) {
        super.turnOnMediator(fromCache);

        const store = this.asNgStoreListMeidator.getNgStore();
        this._storeSubscription = store.getState().subscribe((data) => {
            const w = data.items as T[];
            this.items = w;
        });
    }

    // Override
    protected turnOffMediator() {
        this._storeSubscription.unsubscribe();
        super.turnOffMediator();
    }

    // Override 
    protected buildMediator(dataProvider: any): void {

        const ctorOptions: IListMediatorCtorOptions = {
            dataProvider: dataProvider,
            useModel: true,
            enableInfinite: true,
            enableRefresh: true
        };

        const s = new CollectionStore<T>();

        const m: INgStoreListMediatorPublic = new NgStoreListMediator(ctorOptions);
        m.setNgStore(s);

        this.listMediator = m;
        this.listMediator.setUp();
    }

    protected get asNgStoreListMeidator(): INgStoreListMediatorPublic {
        const m = this.listMediator;
        return m as INgStoreListMediatorPublic;
    }

    protected readMediatorFromCache(key: string): void {
        const m = this.mediatorCache.get(key, this.defaultLivePeriod);
        if (m) {
            this.listMediator = m;
        }
    }

    protected writeMediatorIntoCache(key: string): void {
        this.mediatorCache.set(key, this.asNgStoreListMeidator, this.defaultLivePeriod, (evt) => {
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


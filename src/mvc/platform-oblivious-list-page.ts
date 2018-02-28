/**
 * @fileOverview 
 * This abstract class defines a base class for implementing 
 * a page with such features as refreshing, loading more, and 
 * listening to changes from a global database and inserting 
 * or deleting elements accordingly. 
 * 
 * This class does not depend on any features that a specific 
 * platform may provide, such as ionViewDidload and ...unload.
 * 
 * @name PlatformAgosticFullFeatureListPage.ts
 * @author Xiaolong Tang <xxlongtang@gmail.com>
 * @license Copyright @me
 */

// By default, we do not listen to any change ..

import * as hInterface from 'principleware-fe-dependencies';

import { IViewInstance } from 'principleware-fe-mvc/src/mediators/interfaces'

import { IListMediatorPublic } from 'principleware-fe-mvc/src/mediators/abstract-list';
import { IMediatorCompatiblePage } from './mediator-compatible-page.interface';

const _ = hInterface.underscore;

export abstract class PlatformObliviousListPage implements IMediatorCompatiblePage {
    public moreDataCanBeLoaded: boolean;
    public callbacks: {
        onRefresh: any,
        onInfinite: any
    };

    protected listMediator: IListMediatorPublic;

    constructor() {
        this.moreDataCanBeLoaded = false;
        this.callbacks = {
            onRefresh: null,
            onInfinite: null
        };
    }

    protected abstract buildViewInstance(): IViewInstance;

    protected abstract buildMediator(...args: any[]): void;

    protected turnOnMediator(fromCache: boolean) {
        const viewInstance = this.buildViewInstance();
        this.listMediator.startService(viewInstance, fromCache);
    }

    protected turnOffMediator() {
        this.listMediator.stopService();
    }

    public abstract showLoadingIndicator(...args: Array<any>): void;
    public abstract hideLoadingIndicator(...args: Array<any>): void;

    public abstract showMoreLoading(...args: Array<any>): void;
    public abstract hideMoreLoading(...args: Array<any>): void;

    public abstract showRefreshingIndicator(...args: Array<any>): void;
    public abstract hideRefreshingIndicator(...args: Array<any>): void;

    public abstract showRefresher(): void;
    public abstract hideRefresher(): void;

    // Will be invoked from the adaptor and therefore
    // must be public
    public abstract onNewItemsReady(items: Array<any>): Array<any>;

    public abstract onItemsReady(): void;
}


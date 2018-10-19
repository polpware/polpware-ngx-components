import { IViewInstance } from 'polpware-fe-mvc/src/mediators/interfaces';
import { IListMediatorPublic } from 'polpware-fe-mvc/src/mediators/abstract-list';
// base
import {
    PlatformObliviousListPage
} from './platform-oblivious-list-page';

import {
    adaptAngularToController
} from './adaptors/angular-to-controller-adaptor';

export interface IPageLifeCycle {
    onDocumentReady(...args: Array<any>): void;
    onDocumentDestroy(...args: Array<any>): void;
}

export abstract class FullFeatureListPage
    extends PlatformObliviousListPage implements IPageLifeCycle {

    onDocumentReady(...args: Array<any>) {
        // TODO: Cache
        this.ensureDataProvider(...args);
    }

    onDocumentDestroy(...args: Array<any>) {

        // TODO: cache

        this.turnOffMediator();
        this.afterMediatorOff();
    }

    protected abstract ensureDataProvider(...args: Array<any>): void;
    protected abstract afterMediatorOn(): void;
    protected abstract afterMediatorOff(): void;

    protected abstract readMediatorFromCache(key: string): IListMediatorPublic;
    protected abstract writeMediatorIntoCache(key: string, value: IListMediatorPublic): void;
    protected abstract addOnCacheExpireHandler(key: string): void;
    protected abstract removeOnCacheExpireHandler(key: string): void;

    protected onDataProviderReady(dataProvider: any): void {
        this.buildMediator(dataProvider);
        this.turnOnMediator(false);

        this.afterMediatorOn();
    }

    // Override
    protected buildViewInstance(): IViewInstance {
        return adaptAngularToController({
            $scope: this
        });
    }

    public doRefresh() {
        // Trigger refresh
        if (this.callbacks.onRefresh) {
            this.callbacks.onRefresh();
        }
    }

    public doInfinite() {
        // Trigger loading more
        if (this.callbacks.onInfinite) {
            this.callbacks.onInfinite();
        }
    }

    public showLoadingIndicator(...args: any[]) { }

    public hideLoadingIndicator(...args: any[]) { }

    public setLoadingIndicatorDelay(seconds: number) { }

    public showMoreLoading(...args: any[]) { }

    public hideMoreLoading(...args: any[]) { }

    public showRefreshingIndicator(...args: any[]) { }

    public hideRefreshingIndicator(...args: any[]) { }

}


export interface IMediatorCompatiblePage {
    moreDataCanBeLoaded: boolean;
    callbacks: {
        onRefresh: any,
        onInfinite: any
    };
    showLoadingIndicator(): void;
    hideLoadingIndicator(): void;

    showMoreLoading(...args: Array<any>): void;
    hideMoreLoading(): void;

    showRefresher(...args: Array<any>): void;
    hideRefresher(): void;

    onNewItemsReady(items: any[]): any[];
    onItemsReady(): void;
}


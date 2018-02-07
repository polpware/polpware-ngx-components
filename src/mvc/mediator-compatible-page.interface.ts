export interface IMediatorCompatiblePage {
    moreDataCanBeLoaded: boolean;
    callbacks: {
        onRefresh: any,
        onInfinite: any
    };
    showLoadingIndicator(): void;
    hideLoadingIndicator(): void;

    showMoreLoading(): void;
    hideMoreLoading(): void;

    showRefreshingIndicator(): void;
    hideRefreshingIndicator(): void;

    onNewItemsReady(items: any[]): any[];
    onItemsReady(): void;
}


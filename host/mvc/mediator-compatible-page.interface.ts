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

    onNewItemsReady(items: any[]): any[];
    onItemsReady(): void;
}


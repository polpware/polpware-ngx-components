import { Input, OnInit, TemplateRef } from '@angular/core';
import { ColumnMode } from '@swimlane/ngx-datatable';

export interface IComponentSettings {
    pageSize?: number;
}

export interface IColumnConfiguration {
    name?: string;
    prop?: string;
    width?: number;
    maxWidth?: number;
    minWidth?: number;
    sortable?: boolean;
    headerTemplate?: TemplateRef<any>;
    cellTemplate?: TemplateRef<any>;
}

export interface ISortableColumn {
    prop: string;
    dir: 'asc' | 'desc';
}

export interface ISortChangedEvent {
    column: {
        prop: string;
    };
    newValue: 'asc' | 'desc';
}

export interface IPageChangedEvent {
    offset: number;
}

const defaultSettings: IComponentSettings = {
    pageSize: 40
}

export abstract class NgxDatatablePoweredBase<T> implements OnInit {

    @Input() settings: IComponentSettings;

    ColumnMode = ColumnMode;

    columns: Array<IColumnConfiguration> = [];

    rows: Array<T> = [];

    totalCount: number = 0;
    pageIndex: number = 0; // page index

    pageSize: number = 40;
    loading: boolean = false;

    // Sorting 
    sortingKey: string = '';
    // Describe the init sorting order.
    sorts: Array<ISortableColumn> = [];

    ngOnInit(): void {
        const settings = Object.assign({}, defaultSettings, this.settings);
        this.pageSize = settings.pageSize;
    }

    protected abstract buildTableDataAsync(pageIndex: number): Promise<any>;

    onPageChanged(evt: IPageChangedEvent) {
        this.buildTableDataAsync(evt.offset);
    }

    refresh() {
        // The other settings stay the same.
        this.buildTableDataAsync(0);
    }

    abstract onSortChanged(evt: ISortChangedEvent): any;
}

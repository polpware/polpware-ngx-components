import { Input, OnInit } from '@angular/core';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { defaultSettings, IComponentSettings, IRowDataType, ISortableColumn, ITableColumnSpec, IReactiveDatableBase } from '../interfaces';

export abstract class NgxDatatablePoweredBase<T extends IRowDataType>
    implements IReactiveDatableBase<T>, OnInit {

    @Input() settings: IComponentSettings;

    ColumnMode = ColumnMode;

    columns: Array<ITableColumnSpec> = [];

    rows: Array<T> = [];

    pageSize: number = 40;
    loading: boolean = false;

    totalCount: number = 0;
    pageIndex: number = 0; // page index

    // We on purpose put the basic for sorting here, because they are required in
    // supporting operations. 
    // Sorting 
    sortingKey: string = '';
    // Describe the init sorting order.
    sorts: Array<ISortableColumn> = [];

    ngOnInit(): void {
        this.settings = Object.assign({}, defaultSettings, this.settings);
        this.pageSize = this.settings.pageSize;
    }

}

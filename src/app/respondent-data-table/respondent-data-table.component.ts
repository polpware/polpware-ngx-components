import { Component, Input, OnDestroy, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { ITableDataChangeEvent, NgxDatatableExternalDataWithOperations } from '@polpware/ngx-reactive-table';
import { NgxNotyImpl } from '@polpware/ngx-noty';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { DatatableComponent } from '@swimlane/ngx-datatable';
import { supportOperationsDecorator } from '@polpware/ngx-reactive-table';

export interface IFlattenSubmissionData {
    id: string;
    name: string;
    surname: string;
    creationTime: Date;
}

async function getRowsAsync() {
    const post: Observable<Array<IFlattenSubmissionData>> = of(
        [{
            id: '3a0d6a27-fede-5755-a163-f6787f4601f7',
            name: 'James',
            surname: 'Soso',
            creationTime: new Date('2023-09-02T22:19:51Z')
        }, {
            id: '3a0d636b-bf63-e807-f005-5250f1124608',
            name: 'First name',
            surname: 'Daniel',
            creationTime: new Date('2023-09-01T14:56:31Z')
        }])
        .pipe(delay(2000));

    const data = post.toPromise();
    return data;
}

async function createNewRecordAsync(input?: any) {
    const post: Observable<{ id: string }> = of(
        {
            id: '3a0d4f6b-515b-2498-df2f-df12c65039e0'
        })
        .pipe(delay(2000));

    const data = post.toPromise();
    return data;
}

@Component({
    selector: 'app-respondent-data-table',
    templateUrl: './respondent-data-table.component.html',
    styleUrls: ['./respondent-data-table.component.css'],
    standalone: false
})
@supportOperationsDecorator
export class RespondentDataTableComponent extends NgxDatatableExternalDataWithOperations<IFlattenSubmissionData>
    implements OnInit, OnDestroy {

    @ViewChild('datatable', { static: true }) datatable: DatatableComponent;
    @ViewChild("questionTitleHeader ", { static: true }) questionTitleHeaderTmpl: TemplateRef<any>;
    @ViewChild("inputCell ", { static: true }) inputCellTmpl: TemplateRef<any>;
    @ViewChild("editActionHeader", { static: true }) editActionHeaderTmpl: TemplateRef<any>;
    @ViewChild("editActionCell ", { static: true }) editActionCellTmpl: TemplateRef<any>;

    constructor(
        public readonly noty: NgxNotyImpl
    ) {
        super();

        this.sortingKey = 'CreationTimeDesc';
        this.sorts.push({
            prop: 'creationTime',
            dir: 'desc'
        });

    }

    get editable() {
        return this.settings ? (this.settings.canCreate || this.settings.canDelete || this.settings.canUpdate) : false;
    }

    ngOnInit(): void {
        this.settings = Object.assign({}, this.settings, { pageSize: 10, canCreate: true });
        this.pageSize = this.settings.pageSize;

        if (this.settings.canCreate) {
            this.settings.createAsyncHandler = async (data: IFlattenSubmissionData) => {
                // Create new one
                const ret = await createNewRecordAsync(data);

                this.noty.success('The record has been created successfully.', 'Operation Successful');

                return Object.assign({}, data, { id: ret.id });

            };
        }

        this.buildTableDataAsync(0);
    }

    ngOnDestroy() {
    }

    protected async buildTableDataAsync(pageIndex: number) {
        this.columns = [];

        if (this.settings.canCreate || this.settings.canUpdate) {
            this.columns.push({
                width: 50,
                sortable: false,
                canAutoResize: false,
                draggable: false,
                resizeable: false,
                headerCheckboxable: true,
                checkboxable: true
            });
            this.columns.push({
                name: 'Actions',
                width: 120,
                sortable: false,
                canAutoResize: false,
                draggable: false,
                resizeable: false,
                headerTemplate: this.editActionHeaderTmpl,
                cellTemplate: this.editActionCellTmpl
            });
        }

        this.columns.push({
            name: 'First name',
            prop: 'name',
            maxWidth: 150,
            minWidth: 50,
            inputType: 'text'
        });
        this.columns.push({
            name: 'Last name',
            prop: 'surname',
            maxWidth: 150,
            minWidth: 50,
            inputType: 'text'
        });
        this.columns.push({
            name: 'Created time',
            prop: 'creationTime',
            maxWidth: 150,
            minWidth: 50,
            inputType: 'text'
        });

        this.rows = await getRowsAsync();
        this.totalCount = 2;
        this.pageIndex = pageIndex;

    }

    // override
    publish(event: ITableDataChangeEvent) {
        // todo: 
    }

    onSortChanged(evt: {
        column: {
            prop: string
        },
        newValue: 'asc' | 'desc'
    }) {

    }
}

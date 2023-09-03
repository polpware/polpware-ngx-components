import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { RespondentDataTableComponent } from './respondent-data-table/respondent-data-table.component';
import { NgxNotyImpl } from '@polpware/ngx-noty';

@NgModule({
    declarations: [
        AppComponent,
        RespondentDataTableComponent
    ],
    imports: [
        BrowserModule,
        BrowserAnimationsModule,
        AppRoutingModule,

        NgxDatatableModule
    ],
    providers: [
        NgxNotyImpl
    ],
    bootstrap: [AppComponent]
})
export class AppModule { }

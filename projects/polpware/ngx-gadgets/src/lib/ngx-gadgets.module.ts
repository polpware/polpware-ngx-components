import { NgModule } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { LanguageSwitchComponent } from './language-switch/language-switch.component';


@NgModule({
    declarations: [LanguageSwitchComponent],
    imports: [
        FontAwesomeModule
    ],
    exports: [LanguageSwitchComponent]
})
export class NgxGadgetsModule { }

import { EventEmitter } from "@angular/core";
import { Observable, of } from "rxjs";
import { DefaultLangChangeEvent, INgxTranslator, LangChangeEvent, TranslationChangeEvent } from '../interfaces/ngx-translator.interface';


/* On purpose we do not make it injectable. 
   It is up to the host to define how to do this */

export class NgxTranslatorImplService implements INgxTranslator {


    private _dict: { [key: string]: any } = {};

    onTranslationChange: EventEmitter<TranslationChangeEvent> = new EventEmitter<TranslationChangeEvent>();
    onLangChange: EventEmitter<LangChangeEvent> = new EventEmitter<LangChangeEvent>();
    onDefaultLangChange: EventEmitter<DefaultLangChangeEvent> = new EventEmitter<DefaultLangChangeEvent>();

    defaultLang = '';

    currentLang = '';

    langs = [];

    public getParsedResult(translations: any, key: any, interpolateParams?: Object): any {
        return key;
    }

    public get(key: string | Array<string>, interpolateParams?: Object): Observable<string | any> {
        // Get
        let ks: Array<string> = [];
        if (typeof key == 'string') {
            ks = key.split('.');
        } else {
            ks = key as Array<string>;
        }

        ks = ks.filter(a => a);

        let res = this._dict;
        for (let i = 0; i < ks.length; i++) {
            const c = ks[i];
            if (res[c]) {
                res = res[c];
            }
            else {
                res = undefined;
                break;
            }
        }

        const v = res !== undefined ? res : key;
        return of(v);
    }

    public loadResources(resources: { [key: string]: any }) {
        // todo: A better implementation
        Object.assign(this._dict, resources);
    }
}

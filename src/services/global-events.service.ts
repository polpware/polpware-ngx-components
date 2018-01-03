import { Injectable } from '@angular/core';
import { Subject } from 'rxjs/Subject';

export interface FunctionSignature {
    name: string;
    args: any[];
}

@Injectable()
export class GlobalEventsService {
    private _listeners: any;
    private _subject: Subject<FunctionSignature>;

    constructor() {
        this._listeners = {};
        this._subject = new Subject();

        this._subject.asObservable().subscribe(
            (next) => {
                let name = next.name;
                let args = next.args;
                if (this._listeners[name]) {
                    for (let listener of this._listeners[name]) {
                        listener(...args);
                    }
                }
            },
            (error) => {
            }
        );
    }

    on(name, listener) {
        if (!this._listeners[name]) {
            this._listeners[name] = [];
        }
        this._listeners[name].push(listener);
    }

    off(name, listener?) {
        if (!this._listeners[name]) {
            return;
        }
        if (!listener) {
            delete this._listeners[name];
            return;
        }

        const callbacks = this._listeners[name];
        let anyIndex = -1;
        let index;
        for (index = 0; index < callbacks.length; index++) {
            if (callbacks[index] === listener) {
                anyIndex = index;
                break;
            }
        }
        if (anyIndex != -1) {
            callbacks.splice(anyIndex, 1);
        }
    }

    broadcast(name, ...args) {
        this._subject.next({
            name: name,
            args: args
        });
    }
}

import { Subscription } from 'rxjs';
import { IHasLocalFilter } from '../interfaces';

interface IDecoratorPrerequisite extends IHasLocalFilter {
}

type DecoratorPrerequisiteClass = { new(...args: any[]): IDecoratorPrerequisite };

export function hasLocalFilterDecorator<T extends DecoratorPrerequisiteClass>(constructor: T) {
    return class extends constructor implements IHasLocalFilter {

        private _searchKeywordSubr: Subscription;

        // Start to listen for search keyword change
        startObserveSearchKeyword() {
            this._searchKeywordSubr = this.searchControl.valueChanges.subscribe(a => {
                a = (a || '').toLowerCase();
                this.anyFutureKeyword = a;
                this.kickOffSearch();
            });
        }

        stopObserveSearchKeyword() {
            this._searchKeywordSubr && this._searchKeywordSubr.unsubscribe();
        }

        cancelTypedKeyword() {
            this.searchControl.setValue('');
        }
    }
}

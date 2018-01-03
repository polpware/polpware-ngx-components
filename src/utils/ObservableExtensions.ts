import { Observable } from 'rxjs/Observable';

export function toPromise<T>(item: Observable<T>): Promise<T> {
    return new Promise((resolve, reject) => {
        const subscription = item.subscribe(elem => {
            if (elem) {
                resolve(elem);
            } else {
                reject(null);
            }
        }, error => {
            reject(error);
        }, () => {
            subscription.unsubscribe();
        });
    });
}

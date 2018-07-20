import { Observable } from 'rxjs';

export function toPromise<T>(item: Observable<T>): Promise<T> {
    return new Promise((resolve, reject) => {
        const subscription = item.subscribe(elem => {
            subscription.unsubscribe();
            if (elem) {
                resolve(elem);
            } else {
                reject(null);
            }
        }, error => {
            subscription.unsubscribe();
            reject(error);
        });
    });
}

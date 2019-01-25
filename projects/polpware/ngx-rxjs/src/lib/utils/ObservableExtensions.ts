import { Observable } from 'rxjs';

export function toPromise<T>(item: Observable<T>): Promise<T> {
    return new Promise((resolve, reject) => {
        const subscription = item.subscribe(elem => {
            if (!subscription) {
                console.log('Something wrong');
            }
            subscription && subscription.unsubscribe();
            if (elem) {
                resolve(elem);
            } else {
                reject(null);
            }
        }, error => {
            subscription && subscription.unsubscribe();
            reject(error);
        });

        if (!subscription) {
            console.log('Something error');
        }
    });
}

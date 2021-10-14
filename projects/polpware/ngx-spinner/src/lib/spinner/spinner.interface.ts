export interface ISpinnerService {
    show(...args: any[]): void;
    hide(...args: any[]): void;
    showAsync(...args: any[]): Promise<any>;
    hideAsync(...args: any[]): Promise<any>;
    setDelay(seconds: number): void;
}

export class NullSpinner implements ISpinnerService {
    show() { }
    hide() { }
    showAsync() {
        return new Promise((resolve, reject) => {
            resolve();
        });
    }
    hideAsync() {
        return new Promise((resolve, reject) => {
            resolve();
        });
    }
    setDelay(seconds: number) { }
}

export interface ISpinnerService {
    show(...args: any[]);
    hide(...args: any[]);
    setDelay(seconds: number);
}

export class NullSpinner implements ISpinnerService {
    show() { }
    hide() { }
    setDelay(seconds: number) { }
}

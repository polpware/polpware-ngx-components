export interface ISpinnerService {
    show(...args: any[]);
    hide(...args: any[]);
}

export class NullSpinner implements ISpinnerService {
    show() { }
    hide() { }
}

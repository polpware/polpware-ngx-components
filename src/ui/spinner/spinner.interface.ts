export interface ISpinnerService {
    show();
    hide();
}

export class NullSpinner implements ISpinnerService {
    show() { }
    hide() { }
}

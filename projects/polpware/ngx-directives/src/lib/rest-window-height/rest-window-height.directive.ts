import { Directive, ElementRef, AfterViewInit, Input, HostListener } from '@angular/core';

/**
 * Defines a directive for setting the height of the element in question according 
 * to a formula.
 * 
 */
@Directive({
    selector: '[polpRestWindowHeight]'
})
export class RestWindowHeightDirective implements AfterViewInit {

    @Input() bottomOffset = 0;
    @Input() minHeight = 0;

    constructor(private el: ElementRef) { }

    ngAfterViewInit() {
        this.computeHeight();
    }

    @HostListener('window:resize', ['$event'])
    onResize(event) {
        this.computeHeight();
    }

    private computeHeight() {
        const nativeElement = this.el.nativeElement;

        const bodyRect = document.body.getBoundingClientRect(),
            elemRect = nativeElement.getBoundingClientRect();

        const offset = elemRect.top - bodyRect.top;

        const screenHeight = window.innerHeight;

        let height = screenHeight - offset - this.bottomOffset;

        height = (height > this.minHeight) ? height : this.minHeight;

        this.el.nativeElement.style.height = height + 'px';
    }


}

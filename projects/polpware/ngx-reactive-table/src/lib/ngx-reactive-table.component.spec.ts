import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { NgxReactiveTableComponent } from './ngx-reactive-table.component';

describe('NgxReactiveTableComponent', () => {
  let component: NgxReactiveTableComponent;
  let fixture: ComponentFixture<NgxReactiveTableComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ NgxReactiveTableComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(NgxReactiveTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

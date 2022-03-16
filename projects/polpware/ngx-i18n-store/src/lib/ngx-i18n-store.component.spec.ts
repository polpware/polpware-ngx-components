import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { NgxI18nStoreComponent } from './ngx-i18n-store.component';

describe('NgxI18nStoreComponent', () => {
  let component: NgxI18nStoreComponent;
  let fixture: ComponentFixture<NgxI18nStoreComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ NgxI18nStoreComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(NgxI18nStoreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

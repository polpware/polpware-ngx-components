import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RespondentDataTableComponent } from './respondent-data-table.component';

describe('RespondentDataTableComponent', () => {
  let component: RespondentDataTableComponent;
  let fixture: ComponentFixture<RespondentDataTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RespondentDataTableComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RespondentDataTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { TestBed } from '@angular/core/testing';

import { NgxReactiveTableService } from './ngx-reactive-table.service';

describe('NgxReactiveTableService', () => {
  let service: NgxReactiveTableService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NgxReactiveTableService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

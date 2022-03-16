import { TestBed } from '@angular/core/testing';

import { NgxI18nStoreService } from './ngx-i18n-store.service';

describe('NgxI18nStoreService', () => {
  let service: NgxI18nStoreService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NgxI18nStoreService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

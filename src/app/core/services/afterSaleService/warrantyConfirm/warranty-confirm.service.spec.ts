import { TestBed } from '@angular/core/testing';

import { WarrantyConfirmService } from './warranty-confirm.service';

describe('WarrantyConfirmService', () => {
  let service: WarrantyConfirmService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WarrantyConfirmService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

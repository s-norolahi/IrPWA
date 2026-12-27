import { TestBed } from '@angular/core/testing';

import { PartOrderService } from './part-order.service';

describe('PartOrderService', () => {
  let service: PartOrderService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PartOrderService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

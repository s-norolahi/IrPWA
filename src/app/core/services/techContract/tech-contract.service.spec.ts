import { TestBed } from '@angular/core/testing';

import { TechContractService } from './tech-contract.service';

describe('TechContractService', () => {
  let service: TechContractService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TechContractService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

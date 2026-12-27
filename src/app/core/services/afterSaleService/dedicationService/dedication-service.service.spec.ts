import { TestBed } from '@angular/core/testing';

import { DedicationServiceService } from './dedication-service.service';

describe('DedicationServiceService', () => {
  let service: DedicationServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DedicationServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

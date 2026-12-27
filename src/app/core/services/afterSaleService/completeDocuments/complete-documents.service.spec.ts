import { TestBed } from '@angular/core/testing';

import { CompleteDocumentsService } from './complete-documents.service';

describe('CompleteDocumentsService', () => {
  let service: CompleteDocumentsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CompleteDocumentsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

import { TestBed } from '@angular/core/testing';

import { AgentLetterTypeService } from './agent-letter-type.service';

describe('AgentLetterTypeService', () => {
  let service: AgentLetterTypeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AgentLetterTypeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

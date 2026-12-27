import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgentLetterTypeComponent } from './agent-letter-type.component';

describe('AgentLetterTypeComponent', () => {
  let component: AgentLetterTypeComponent;
  let fixture: ComponentFixture<AgentLetterTypeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgentLetterTypeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgentLetterTypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

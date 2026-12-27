import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubmitContractComponent } from './submit-contract.component';

describe('SubmitContractComponent', () => {
  let component: SubmitContractComponent;
  let fixture: ComponentFixture<SubmitContractComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubmitContractComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubmitContractComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

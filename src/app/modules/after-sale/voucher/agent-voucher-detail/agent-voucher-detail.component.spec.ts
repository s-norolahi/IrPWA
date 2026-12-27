import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgentVoucherDetailComponent } from './agent-voucher-detail.component';

describe('AgentVoucherDetailComponent', () => {
  let component: AgentVoucherDetailComponent;
  let fixture: ComponentFixture<AgentVoucherDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgentVoucherDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgentVoucherDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

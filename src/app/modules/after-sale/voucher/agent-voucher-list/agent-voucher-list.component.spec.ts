import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgentVoucherListComponent } from './agent-voucher-list.component';

describe('AgentVoucherListComponent', () => {
  let component: AgentVoucherListComponent;
  let fixture: ComponentFixture<AgentVoucherListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgentVoucherListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgentVoucherListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContractExtentionComponent } from './contract-extention.component';

describe('ContractExtentionComponent', () => {
  let component: ContractExtentionComponent;
  let fixture: ComponentFixture<ContractExtentionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContractExtentionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContractExtentionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

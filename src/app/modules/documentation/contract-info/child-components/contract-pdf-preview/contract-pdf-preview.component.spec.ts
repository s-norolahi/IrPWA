import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContractPdfPreviewComponent } from './contract-pdf-preview.component';

describe('ContractPdfPreviewComponent', () => {
  let component: ContractPdfPreviewComponent;
  let fixture: ComponentFixture<ContractPdfPreviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContractPdfPreviewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContractPdfPreviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

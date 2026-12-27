import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WarrantyConfirmComponent } from './warranty-confirm.component';

describe('WarrantyConfirmComponent', () => {
  let component: WarrantyConfirmComponent;
  let fixture: ComponentFixture<WarrantyConfirmComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WarrantyConfirmComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WarrantyConfirmComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PDatePickerComponent } from './p-date-picker.component';

describe('PDatePickerComponent', () => {
  let component: PDatePickerComponent;
  let fixture: ComponentFixture<PDatePickerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PDatePickerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PDatePickerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

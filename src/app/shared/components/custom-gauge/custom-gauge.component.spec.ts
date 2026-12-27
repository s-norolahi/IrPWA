import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomGaugeComponent } from './custom-gauge.component';

describe('CustomGaugeComponent', () => {
  let component: CustomGaugeComponent;
  let fixture: ComponentFixture<CustomGaugeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomGaugeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CustomGaugeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

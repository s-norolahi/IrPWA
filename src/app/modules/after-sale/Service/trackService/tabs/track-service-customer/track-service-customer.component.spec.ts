import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrackServiceCustomerComponent } from './track-service-customer.component';

describe('TrackServiceCustomerComponent', () => {
  let component: TrackServiceCustomerComponent;
  let fixture: ComponentFixture<TrackServiceCustomerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrackServiceCustomerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrackServiceCustomerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

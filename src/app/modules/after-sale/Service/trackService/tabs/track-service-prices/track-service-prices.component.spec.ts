import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrackServicePricesComponent } from './track-service-prices.component';

describe('TrackServicePricesComponent', () => {
  let component: TrackServicePricesComponent;
  let fixture: ComponentFixture<TrackServicePricesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrackServicePricesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrackServicePricesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrackServiceSdrComponent } from './track-service-sdr.component';

describe('TrackServiceSdrComponent', () => {
  let component: TrackServiceSdrComponent;
  let fixture: ComponentFixture<TrackServiceSdrComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrackServiceSdrComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrackServiceSdrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
